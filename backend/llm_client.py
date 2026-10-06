"""Client cho model cấu hình trong `.env` (OpenAI-compatible).

Đọc:
  LLM_PROVIDER   — "custom" (mặc định khi có CUSTOM_API_KEY)
  LLM_MODEL      — ví dụ gpt-4o-mini
  CUSTOM_BASE_URL, CUSTOM_API_KEY
  EMBEDDING_MODEL — ví dụ text-embedding-3-small
  TTS_MODEL, TTS_VOICE — giọng đọc (mặc định gpt-4o-mini-tts, alloy)

Hết quota / 429 -> raise QuotaExceeded (caller trả HTTP 503 tiếng Việt).
"""

from __future__ import annotations

import json
import os
import urllib.error
import urllib.request

try:
    from dotenv import load_dotenv

    load_dotenv()
except ImportError:
    pass


class QuotaExceeded(RuntimeError):
    pass


def _cfg() -> dict:
    return {
        "base": os.environ.get("CUSTOM_BASE_URL", "").rstrip("/"),
        "key": os.environ.get("CUSTOM_API_KEY", ""),
        "llm": os.environ.get("LLM_MODEL", "gpt-4o-mini"),
        "emb": os.environ.get("EMBEDDING_MODEL", "text-embedding-3-small"),
        "tts_model": os.environ.get("TTS_MODEL", "gpt-4o-mini-tts"),
        "tts_voice": os.environ.get("TTS_VOICE", "alloy"),
    }


def configured() -> bool:
    c = _cfg()
    return bool(c["base"] and c["key"])


def _post(path: str, payload: dict, timeout: int = 30) -> dict:
    c = _cfg()
    req = urllib.request.Request(
        f"{c['base']}{path}",
        data=json.dumps(payload).encode(),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {c['key']}",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as res:
            return json.loads(res.read().decode())
    except urllib.error.HTTPError as exc:
        if exc.code == 429:
            raise QuotaExceeded("hết quota LLM") from exc
        body = exc.read().decode()[:300]
        raise RuntimeError(f"LLM HTTP {exc.code}: {body}") from exc


def chat(system: str, user: str, timeout: int = 30) -> str:
    """Gọi /chat/completions, trả text (không stream)."""
    c = _cfg()
    data = _post(
        "/chat/completions",
        {
            "model": c["llm"],
            "messages": [
                {"role": "system", "content": system},
                {"role": "user", "content": user},
            ],
            "temperature": 0.3,
        },
        timeout=timeout,
    )
    return data["choices"][0]["message"]["content"].strip()


TTS_INSTRUCTIONS = (
    "Đọc bằng tiếng Việt chuẩn, giọng ấm áp, rõ ràng, tốc độ vừa phải, "
    "ngắt nghỉ tự nhiên ở dấu câu."
)


def speech(text: str, timeout: int = 60) -> bytes:
    """Gọi /audio/speech, trả về dữ liệu mp3 đọc `text` bằng tiếng Việt."""
    c = _cfg()
    payload: dict = {
        "model": c["tts_model"],
        "input": text,
        "voice": c["tts_voice"],
        "response_format": "mp3",
    }
    if c["tts_model"].startswith("gpt-4o"):
        # Chỉ họ gpt-4o-*-tts nhận `instructions`; tts-1 sẽ báo lỗi nếu có trường này.
        payload["instructions"] = TTS_INSTRUCTIONS
    req = urllib.request.Request(
        f"{c['base']}/audio/speech",
        data=json.dumps(payload).encode(),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {c['key']}",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as res:
            content_type = res.headers.get("content-type", "")
            audio = res.read()
    except urllib.error.HTTPError as exc:
        if exc.code == 429:
            raise QuotaExceeded("hết quota giọng đọc") from exc
        body = exc.read().decode(errors="replace")[:300]
        raise RuntimeError(f"TTS HTTP {exc.code}: {body}") from exc
    if not content_type.startswith("audio/") or len(audio) < 1000:
        raise RuntimeError(f"TTS trả dữ liệu không phải âm thanh ({content_type!r})")
    return audio


def embed(texts: list[str], timeout: int = 60) -> list[list[float]]:
    """Gọi /embeddings, trả list vector."""
    c = _cfg()
    data = _post("/embeddings", {"model": c["emb"], "input": texts}, timeout=timeout)
    return [item["embedding"] for item in data["data"]]
