"""FastAPI app — entrypoint template đổi tên giữ nguyên: FastApiDev.py.

Hợp đồng UI (PRD §5.2.1):
POST /chat {question, session_id, user_type}
 -> {answer, sources[{id,title,source,confidence}], domain, user_type,
     warning, session_id, latency_ms}
"""

from __future__ import annotations

import hashlib
import json
import os
import threading
import time
import uuid
from collections import Counter, OrderedDict
from datetime import datetime, timezone
from pathlib import Path

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, Header, HTTPException, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()

from . import auth, llm_client
from .main_processing import answer_question
from .NongTriConservation import doc_count

USER_TYPES = ("hoc_sinh", "giao_vien", "nong_dan", "lam_dan", "htx")

app = FastAPI(
    title="Nông Lâm AI Quảng Trị",
    version="2.1.0",
    description="Chatbot nông-lâm nghiệp & STEM (PRD v2.1)",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    # Không dùng cookie/session nên tắt credentials (audit: * + True nguy hiểm).
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

if os.environ.get("VERCEL") == "1":
    # Serverless: filesystem chỉ ghi được /tmp (mất khi lạnh, /stats reset).
    LOG_FILE = Path("/tmp/nonglam-chat.jsonl")
else:
    LOG_FILE = Path(__file__).resolve().parent / "logs" / "chat.jsonl"

# Giới hạn tần suất: mỗi câu hỏi tốn tiền API. Mặc định 30 req/phút/IP.
# Chỉ tin X-Forwarded-For khi TRUST_PROXY=1 (chạy sau proxy).
# TRUST_PROXY_DEPTH = số proxy đáng tin (Render trực tiếp: 1; thêm CDN: 2).
# Lấy IP ở vị trí -depth từ cuối: proxy thật nối IP khách vào CUỐI nên
# phần tử client tự bịa ở đầu vô dụng. Sai depth (thừa/thiếu proxy) sẽ
# sai bucket — ghi đúng topo khi deploy.
TRUST_PROXY = os.environ.get("TRUST_PROXY", "0") == "1"
try:
    TRUST_PROXY_DEPTH = max(1, int(os.environ.get("TRUST_PROXY_DEPTH", "1")))
except ValueError:
    TRUST_PROXY_DEPTH = 1
RATE_LIMIT_PER_MIN = int(os.environ.get("RATE_LIMIT_PER_MIN", "30"))
# Giọng đọc tốn tiền hơn chat nên có hạn mức riêng, thấp hơn.
TTS_RATE_LIMIT_PER_MIN = int(os.environ.get("TTS_RATE_LIMIT_PER_MIN", "10"))
TTS_MAX_CHARS = 1200
# Chống đoán mã: số lần thử đăng nhập mỗi phút trên mỗi IP (kể cả lần đúng).
LOGIN_ATTEMPTS_PER_MIN = int(os.environ.get("LOGIN_ATTEMPTS_PER_MIN", "8"))
# Hạn mức theo từng mã truy cập (cộng dồn mọi người dùng chung mã), tránh một mã
# bị lộ làm cạn quota. Bộ đếm nằm trong bộ nhớ từng instance nên chỉ là lớp bảo vệ
# bổ sung; lớp chắc chắn là hạn mức chi tiêu đặt ở nhà cung cấp API.
LABEL_CHAT_LIMIT_PER_MIN = int(os.environ.get("LABEL_CHAT_LIMIT_PER_MIN", "120"))
LABEL_TTS_LIMIT_PER_MIN = int(os.environ.get("LABEL_TTS_LIMIT_PER_MIN", "40"))
_RATE_HITS: dict[str, list[float]] = {}


def _client_ip(request: Request) -> str:
    if TRUST_PROXY:
        parts = [
            p.strip()
            for p in request.headers.get("x-forwarded-for", "").split(",")
            if p.strip()
        ]
        if len(parts) >= TRUST_PROXY_DEPTH:
            return parts[-TRUST_PROXY_DEPTH]
    return request.client.host if request.client else "?"


_LAST_PRUNE = 0.0


def _rate_limited(ip: str, limit: int | None = None) -> bool:
    global _LAST_PRUNE
    now = time.monotonic()
    # Dọn entry hết hạn tối đa 10 giây/lần để khỏi quét cả bảng mỗi request.
    if now - _LAST_PRUNE > 10:
        _LAST_PRUNE = now
        for key in [
            k for k, v in _RATE_HITS.items() if not any(t > now - 60 for t in v)
        ]:
            del _RATE_HITS[key]
    if len(_RATE_HITS) > 5000:
        # Trục xuất entry ÍT hit nhất trước: IP spam 1 request rớt trước,
        # IP đang bị chặn (nhiều hit) được giữ — flood không gỡ chặn.
        oldest = sorted(
            _RATE_HITS.items(), key=lambda kv: (len(kv[1]), kv[1][-1] if kv[1] else 0)
        )[:1000]
        for key, _ in oldest:
            del _RATE_HITS[key]
    hits = [t for t in _RATE_HITS.get(ip, []) if now - t < 60]
    hits.append(now)
    _RATE_HITS[ip] = hits
    return len(hits) > (RATE_LIMIT_PER_MIN if limit is None else limit)


def require_auth(authorization: str | None = Header(default=None)) -> str:
    """Yêu cầu token hợp lệ khi đã bật đăng nhập; trả về nhãn nhóm ('open' nếu tắt).

    Chạy trước phần xử lý nên người lạ không bao giờ chạm tới model (không tốn quota).
    """
    if not auth.auth_enabled():
        return "open"
    token = None
    if authorization and authorization.lower().startswith("bearer "):
        token = authorization[7:].strip()
    label = auth.verify_token(token)
    if label is None:
        raise HTTPException(
            status_code=401,
            detail="Cần đăng nhập bằng mã truy cập.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return label


class LoginRequest(BaseModel):
    code: str = Field(min_length=1, max_length=64)


class ChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=2000)
    session_id: str | None = None
    user_type: str | None = None


class TtsRequest(BaseModel):
    text: str = Field(min_length=1, max_length=TTS_MAX_CHARS)


class Source(BaseModel):
    id: str
    title: str
    source: str
    confidence: str


class ChatResponse(BaseModel):
    answer: str
    sources: list[Source]
    domain: str
    user_type: str | None
    warning: str
    session_id: str
    latency_ms: int


def _valid_session(sid: str | None) -> str:
    if sid:
        try:
            uuid.UUID(str(sid))
            return str(sid)
        except ValueError:
            pass
    return str(uuid.uuid4())


def _log(entry: dict) -> None:
    try:
        LOG_FILE.parent.mkdir(parents=True, exist_ok=True)
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(json.dumps(entry, ensure_ascii=False) + "\n")
    except OSError:
        pass


@app.get("/health")
def health() -> dict:
    n = doc_count()
    return {
        # degraded khi quên build_index (index bị gitignore) để deploy phát hiện.
        "status": "ok" if n > 0 else "degraded",
        "version": "2.1.0",
        "mock_mode": os.environ.get("MOCK_MODE", "") == "1"
        or not llm_client.configured(),
        "docs": n,
        # Giao diện đọc hai cờ này để biết có hiện trang nhập mã không.
        "auth": auth.auth_enabled(),
        "auth_ready": auth.auth_ready(),
    }


@app.post("/auth/login")
def login(req: LoginRequest, request: Request) -> dict:
    """Đổi mã truy cập lấy token."""
    if not auth.auth_enabled():
        raise HTTPException(status_code=404, detail="Chưa bật đăng nhập.")
    if not auth.auth_ready():
        raise HTTPException(
            status_code=503,
            detail="Máy chủ chưa cấu hình đăng nhập (thiếu AUTH_SECRET).",
        )
    if _rate_limited(f"login:{_client_ip(request)}", LOGIN_ATTEMPTS_PER_MIN):
        raise HTTPException(
            status_code=429,
            detail="Bạn nhập mã quá nhiều lần. Vui lòng chờ khoảng 1 phút rồi thử lại.",
        )
    matched = auth.match_code(req.code)
    if matched is None:
        # Chậm lại một chút để việc đoán mã tốn thời gian hơn nữa.
        time.sleep(0.4)
        raise HTTPException(
            status_code=401, detail="Mã không đúng. Vui lòng kiểm tra lại."
        )
    label, code = matched
    token, expires_at = auth.issue_token(label, code)
    return {"token": token, "label": label, "expires_at": expires_at}


@app.get("/auth/me")
def me(label: str = Depends(require_auth)) -> dict:
    """Kiểm tra token còn dùng được không (giao diện gọi khi mở lại trang)."""
    return {"label": label}


@app.get("/stats")
def stats(_label: str = Depends(require_auth)) -> dict:
    total = 0
    by_domain: Counter[str] = Counter()
    by_user: Counter[str] = Counter()
    if LOG_FILE.exists():
        for line in LOG_FILE.read_text(encoding="utf-8").splitlines():
            try:
                e = json.loads(line)
            except json.JSONDecodeError:
                continue
            total += 1
            by_domain[e.get("domain", "?")] += 1
            by_user[e.get("user_type", "?")] += 1
    return {
        "total_requests": total,
        "by_domain": dict(by_domain),
        "by_user_type": dict(by_user),
    }


@app.post("/chat", response_model=ChatResponse)
def chat(
    req: ChatRequest, request: Request, label: str = Depends(require_auth)
) -> dict:
    question = req.question.strip()
    if not question:
        raise HTTPException(status_code=422, detail="Câu hỏi không được để trống.")
    if label != "open" and _rate_limited(
        f"label:{label}:chat", LABEL_CHAT_LIMIT_PER_MIN
    ):
        raise HTTPException(
            status_code=429,
            detail="Mã truy cập này đang được dùng quá nhiều. Vui lòng thử lại sau ít phút.",
        )
    ip = _client_ip(request)
    if _rate_limited(ip):
        raise HTTPException(
            status_code=429,
            detail="Bạn hỏi quá nhanh. Vui lòng chờ khoảng 1 phút rồi thử lại.",
        )
    user_type = req.user_type if req.user_type in USER_TYPES else None
    session_id = _valid_session(req.session_id)

    result = answer_question(question, user_type=user_type)
    if result.get("quota_exceeded"):
        raise HTTPException(
            status_code=503,
            detail="Hệ thống AI đang quá tải/hết quota. Vui lòng thử lại sau ít phút.",
        )
    _log(
        {
            "ts": datetime.now(timezone.utc).isoformat(),
            "session_id": session_id,
            "domain": result["domain"],
            "user_type": user_type,
            "qlen": len(question),
            "latency_ms": result["latency_ms"],
            "blocked": result["blocked"],
        }
    )
    return {
        "answer": result["answer"],
        "sources": result["sources"],
        "domain": result["domain"],
        "user_type": user_type,
        "warning": result["warning"],
        "session_id": session_id,
        "latency_ms": result["latency_ms"],
    }


# Bộ nhớ đệm giọng đọc (trong tiến trình): nghe lại cùng một câu trả lời không
# tốn thêm tiền API và không bị tính vào hạn mức.
_TTS_CACHE: OrderedDict[str, bytes] = OrderedDict()
_TTS_CACHE_MAX = 32
_TTS_LOCK = threading.Lock()


def _tts_cache_get(key: str) -> bytes | None:
    with _TTS_LOCK:
        audio = _TTS_CACHE.get(key)
        if audio is not None:
            _TTS_CACHE.move_to_end(key)
        return audio


def _tts_cache_put(key: str, audio: bytes) -> None:
    with _TTS_LOCK:
        _TTS_CACHE[key] = audio
        _TTS_CACHE.move_to_end(key)
        while len(_TTS_CACHE) > _TTS_CACHE_MAX:
            _TTS_CACHE.popitem(last=False)


@app.post("/tts")
def tts(
    req: TtsRequest, request: Request, label: str = Depends(require_auth)
) -> Response:
    """Đọc to một đoạn văn tiếng Việt, trả về mp3."""
    text = req.text.strip()
    if not text:
        raise HTTPException(status_code=422, detail="Không có nội dung để đọc.")
    headers = {"Cache-Control": "private, max-age=3600"}
    key = hashlib.sha256(text.encode()).hexdigest()

    cached = _tts_cache_get(key)
    if cached is not None:
        return Response(content=cached, media_type="audio/mpeg", headers=headers)

    if os.environ.get("MOCK_MODE", "") == "1" or not llm_client.configured():
        raise HTTPException(status_code=503, detail="Máy chủ chưa bật giọng đọc.")
    if label != "open" and _rate_limited(f"label:{label}:tts", LABEL_TTS_LIMIT_PER_MIN):
        raise HTTPException(
            status_code=429,
            detail="Mã truy cập này đang được dùng quá nhiều. Vui lòng thử lại sau ít phút.",
        )
    if _rate_limited(f"tts:{_client_ip(request)}", TTS_RATE_LIMIT_PER_MIN):
        raise HTTPException(
            status_code=429,
            detail="Bạn bấm Nghe quá nhanh. Vui lòng chờ khoảng 1 phút rồi thử lại.",
        )
    try:
        audio = llm_client.speech(text)
    except llm_client.QuotaExceeded as exc:
        raise HTTPException(
            status_code=503,
            detail="Giọng đọc đang quá tải. Vui lòng thử lại sau ít phút.",
        ) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=502, detail="Không tạo được giọng đọc. Vui lòng thử lại."
        ) from exc
    _tts_cache_put(key, audio)
    return Response(content=audio, media_type="audio/mpeg", headers=headers)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("backend.FastApiDev:app", host="127.0.0.1", port=8000, reload=False)
