"""RAG retrieval: TF-IDF thuần Python, không dependency, 100% API-free.

`build_index.py` ghi `backend/index/docs.json` + `tfidf.pkl`.
`retrieve(query, domain, k)` trả top-k dict, ưu tiên cùng domain.
Không tải bất kỳ model local nào — embedding/LLM đều qua API (.env).
"""

from __future__ import annotations

import json
import math
import pickle
import re
import unicodedata
from collections import Counter
from itertools import pairwise
from pathlib import Path

_BACKEND_DIR = Path(__file__).resolve().parent
INDEX_DIR = _BACKEND_DIR / "index"
DOCS_JSON = INDEX_DIR / "docs.json"
TFIDF_PKL = INDEX_DIR / "tfidf.pkl"

# Điểm cosine tối thiểu: dưới ngưỡng là ngoài phạm vi -> không nguồn
# (constitution II: không bịa, không gán nguồn bừa).
# Đo 2026-10-06: câu ngoài phạm vi ≤0.086, câu eval ≥0.306.
MIN_SCORE = 0.15

_docs: list[dict] = []
_vocab: dict[str, float] = {}
_doc_vecs: list[dict[str, float]] = []


def _norm_text(text: str) -> str:
    """Hạ chữ + bỏ dấu để gõ không dấu vẫn truy xuất đúng."""
    text = text.lower().replace("đ", "d")
    text = unicodedata.normalize("NFD", text)
    return "".join(c for c in text if unicodedata.category(c) != "Mn")


_TOKEN_RE = re.compile(r"[0-9a-z_]+")


def tokenize(text: str) -> list[str]:
    toks = _TOKEN_RE.findall(_norm_text(text))
    bigrams = [f"{a}_{b}" for a, b in pairwise(toks)]
    return toks + bigrams


def build_vectors(docs: list[dict]) -> tuple[dict[str, float], list[dict[str, float]]]:
    """Tính idf + vector tf-idf chuẩn L2 cho từng doc (deterministic)."""
    df: Counter[str] = Counter()
    doc_tfs: list[Counter[str]] = []
    for d in docs:
        tf: Counter[str] = Counter(tokenize(f"{d['title']} {d['content']}"))
        doc_tfs.append(tf)
        df.update(tf.keys())
    n = len(docs)
    vocab = {t: math.log((n + 1) / (c + 1)) + 1.0 for t, c in df.items()}
    vecs = []
    for tf in doc_tfs:
        vec = {t: (1.0 + math.log(c)) * vocab[t] for t, c in tf.items()}
        norm = math.sqrt(sum(w * w for w in vec.values())) or 1.0
        vecs.append({t: w / norm for t, w in vec.items()})
    return vocab, vecs


def _load() -> None:
    global _docs, _vocab, _doc_vecs
    if _docs:
        return
    if DOCS_JSON.exists():
        _docs = json.loads(DOCS_JSON.read_text(encoding="utf-8"))
    if TFIDF_PKL.exists():
        with open(TFIDF_PKL, "rb") as f:
            payload = pickle.load(f)
        ids = payload.get("ids", [])
        by_id = {d["id"]: d for d in _docs}
        _docs = [by_id[i] for i in ids if i in by_id]
        _vocab = payload.get("vocab", {})
        _doc_vecs = payload.get("vecs", [])
    if not _docs:
        # Không có file index (serverless/gitignore): build thẳng từ seed.
        try:
            from .build_index import load_seed

            _docs = load_seed()
        except (OSError, ValueError):
            _docs = []
    if _docs and not _doc_vecs:
        _vocab, _doc_vecs = build_vectors(_docs)


def all_docs() -> list[dict]:
    _load()
    return list(_docs)


def doc_count() -> int:
    _load()
    return len(_docs)


def _query_vec(query: str) -> dict[str, float]:
    tf: Counter[str] = Counter(tokenize(query))
    vec = {t: (1.0 + math.log(c)) * _vocab[t] for t, c in tf.items() if t in _vocab}
    norm = math.sqrt(sum(w * w for w in vec.values())) or 1.0
    return {t: w / norm for t, w in vec.items()}


def retrieve(query: str, domain: str = "chung", k: int = 5) -> list[dict]:
    """Truy xuất top-k cosine, cộng điểm domain để xếp hạng.

    Ngưỡng MIN_SCORE áp lên điểm THÔ (chưa bonus) để câu ngoài phạm vi
    có từ khóa nông nghiệp ("Phân tích cổ phiếu Vinamilk") không lọt nhờ
    điểm cộng domain — vi phạm constitution II.
    """
    _load()
    if not _docs or not _doc_vecs:
        return []
    qv = _query_vec(query)
    scored = []
    for doc, dv in zip(_docs, _doc_vecs):
        sim = sum(qv.get(t, 0.0) * w for t, w in dv.items())
        bonus = 0.15 if domain != "chung" and doc.get("domain") == domain else 0.0
        scored.append((sim, sim + bonus, doc))
    scored.sort(key=lambda x: x[1], reverse=True)
    raw_best = max((s for s, _, _ in scored), default=0.0)
    if raw_best <= MIN_SCORE:
        return []
    return [d for _, s, d in scored[:k] if s > 0.02]


def index_path() -> str:
    return str(INDEX_DIR)
