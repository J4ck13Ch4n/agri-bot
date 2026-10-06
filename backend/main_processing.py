"""Orchestrator RAG: route + multi-query (1 gọi LLM) + retrieve + LLM + safety.

Model lấy từ `.env` qua `llm_client` (OpenAI-compatible, ví dụ gpt-4o-mini).
Không có key hoặc MOCK_MODE=1 -> fallback keyword + trích xuất (offline).

Hợp đồng trả về cho POST /chat:
{answer, sources[{id,title,source,confidence}], domain, warning}
"""

from __future__ import annotations

import json
import os
import time

from . import NongTriConservation as store
from . import llm_client, safety
from .NongtriPrompt import (
    ROUTE_MULTI_QUERY_PROMPT,
    answer_system_prompt,
    expand_queries,
    keyword_decisive,
    keyword_domain,
)

# Câu trả lời dạng từ chối/không biết (bỏ dấu để khớp mờ): khi gặp thì chỉ
# giữ nguồn được trích dẫn [id] trong câu trả lời — lời từ chối không trích
# dẫn gì nên sources về [] thay vì 5 tài liệu không liên quan.
_REFUSAL_SIGNALS = [
    "chua co trong tai lieu",
    "khong co trong tai lieu",
    "ngoai pham vi",
    "khong thuoc chuyen mon",
    "khong the tu van",
    "khong phai linh vuc",
    "khong lien quan",
    "khong co thong tin",
    "xin loi, toi khong",
]


def is_refusal(text: str) -> bool:
    flat = safety._strip_accents(text.lower())
    return any(s in flat for s in _REFUSAL_SIGNALS)


def filter_sources_by_citations(answer: str, sources: list[dict]) -> list[dict]:
    """Chỉ giữ nguồn được câu trả lời trích dẫn [id]."""
    import re

    cited = set(re.findall(r"\[([a-z0-9][a-z0-9-]*)\]", answer))
    return [s for s in sources if s["id"] in cited]


def _mock_mode() -> bool:
    return os.environ.get("MOCK_MODE", "") == "1"


def route_and_expand(
    question: str, user_type: str | None = None
) -> tuple[str, list[str]]:
    """Gộp route + multi-query vào MỘT lần gọi LLM (PRD §5.4).

    Câu rõ ràng (keyword quyết đoán) bỏ qua gọi router để tiết kiệm tiền
    API và latency. Lỗi/thiếu key -> fallback keyword (offline).
    """
    fallback_domain = keyword_domain(question, user_type)
    decisive = keyword_decisive(question, user_type)
    if decisive is not None:
        return decisive, expand_queries(question, decisive)
    if _mock_mode() or not llm_client.configured():
        return fallback_domain, expand_queries(question, fallback_domain)
    try:
        raw = llm_client.chat(
            "Bạn phân loại câu hỏi và sinh truy vấn. Chỉ trả JSON.",
            ROUTE_MULTI_QUERY_PROMPT.format(question=question),
        )
        data = json.loads(raw[raw.find("{") : raw.rfind("}") + 1])
        domain = data.get("domain", fallback_domain)
        if domain not in ("nong", "lam", "stem", "chung"):
            domain = fallback_domain
        queries = [q for q in data.get("queries", []) if isinstance(q, str)][:3]
        while len(queries) < 3:
            queries.append(question)
        return domain, queries
    except Exception:
        return fallback_domain, expand_queries(question, fallback_domain)


def _llm_answer(question: str, docs: list[dict], user_type: str | None) -> str | None:
    """Trả lời bằng model cấu hình; None khi không gọi được."""
    if _mock_mode() or not llm_client.configured():
        return None
    ctx = "\n\n".join(
        f"[{d['id']}] {d['title']}: {d['content']} (Nguồn: {d['source']})" for d in docs
    )
    return llm_client.chat(
        answer_system_prompt(user_type),
        f"Tài liệu:\n{ctx}\n\nCâu hỏi: {question}\n"
        "Trả lời tiếng Việt, ngắn gọn, ghi rõ nguồn [id].",
    )


def _extractive_answer(question: str, docs: list[dict], user_type: str | None) -> str:
    """Trả lời trích xuất khi không có LLM — bám nguồn tuyệt đối."""
    if not docs:
        return (
            "Câu hỏi của bạn chưa có trong tài liệu tôi được tiếp cận. "
            "Hãy hỏi cán bộ khuyến nông/kiểm lâm để được hướng dẫn thêm."
        )
    top = docs[0]
    prefix = {
        "hoc_sinh": "Chào em! ",
        "giao_vien": "Chào thầy/cô! ",
        "nong_dan": "Chào bà con! ",
        "lam_dan": "Chào bà con! ",
        "htx": "Xin chào! ",
    }.get(user_type or "", "")
    body = top["content"].strip()
    refs = " ".join(f"[{d['id']}]" for d in docs[:3])
    return f"{prefix}Theo tài liệu “{top['title']}”: {body} {refs}"


def answer_question(question: str, user_type: str | None = None, k: int = 5) -> dict:
    """Pipeline đầy đủ: route -> expand -> retrieve -> LLM -> safety."""
    started = time.perf_counter()
    # Chặn sớm khi câu hỏi nhắc chất cấm / cầu cứu tự hại: khỏi tốn tiền LLM.
    if (
        safety.contains_banned(question)
        or safety.contains_ambiguous_banned_use(question)
        or safety.is_selfharm_seeking(question)
    ):
        guard = safety.check(question, "", user_type, [])
        return {
            "answer": guard["answer"],
            "sources": [],
            "domain": keyword_domain(question, user_type),
            "warning": guard["warning"],
            "blocked": True,
            "quota_exceeded": False,
            "latency_ms": int((time.perf_counter() - started) * 1000),
        }
    domain, queries = route_and_expand(question, user_type)

    # Gộp giữ thứ tự điểm số (first-seen), rồi ưu tiên cùng domain bằng
    # stable sort — không sort theo id để khỏi mất thứ hạng.
    seen: dict[str, dict] = {}
    for q in queries:
        for doc in store.retrieve(q, domain=domain, k=k):
            seen.setdefault(doc["id"], doc)
    docs = sorted(seen.values(), key=lambda d: (d.get("domain") != domain,))[:k]

    # Không tài liệu nào qua ngưỡng -> trả luôn câu "chưa có", KHÔNG gọi
    # LLM: gọi với ngữ cảnh rỗng khiến LLM bịa bằng kiến thức chung
    # (đã ghi nhận bịa liều paracetamol cho câu y tế), vi phạm constitution II.
    if not docs:
        unknown = (
            "Câu hỏi của bạn chưa có trong tài liệu tôi được tiếp cận. "
            "Hãy hỏi cán bộ khuyến nông/kiểm lâm để được hướng dẫn thêm."
        )
        guard = safety.check(question, unknown, user_type, [])
        return {
            "answer": guard["answer"],
            "sources": [],
            "domain": domain,
            "warning": guard["warning"],
            "blocked": guard["blocked"],
            "quota_exceeded": False,
            "latency_ms": int((time.perf_counter() - started) * 1000),
        }

    llm_text: str | None = None
    quota_exceeded = False
    if not _mock_mode():
        try:
            llm_text = _llm_answer(question, docs, user_type)
        except llm_client.QuotaExceeded:
            quota_exceeded = True
        except Exception:
            llm_text = None

    raw = llm_text if llm_text else _extractive_answer(question, docs, user_type)
    confidences = [d.get("confidence", "trung_binh") for d in docs]
    guard = safety.check(question, raw, user_type, confidences)

    sources = [
        {
            "id": d["id"],
            "title": d["title"],
            "source": d["source"],
            "confidence": d.get("confidence", "trung_binh"),
        }
        for d in docs
        if not guard["blocked"]
    ]
    # LLM từ chối đúng (ngoài phạm vi, câu y tế...) nhưng retrieval vẫn
    # trả doc: chỉ giữ nguồn được trích dẫn [id] trong câu trả lời.
    if not guard["blocked"] and is_refusal(guard["answer"]):
        sources = filter_sources_by_citations(guard["answer"], sources)
    latency_ms = int((time.perf_counter() - started) * 1000)
    return {
        "answer": guard["answer"],
        "sources": sources,
        "domain": domain,
        "warning": guard["warning"],
        "blocked": guard["blocked"],
        "quota_exceeded": quota_exceeded,
        "latency_ms": latency_ms,
    }
