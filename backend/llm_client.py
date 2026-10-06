"""Client cho model cấu hình trong `.env` (OpenAI-compatible).

Đọc:
  LLM_PROVIDER   — "custom" (mặc định khi có CUSTOM_API_KEY)
  LLM_MODEL      — ví dụ gpt-4o-mini
  CUSTOM_BASE_URL, CUSTOM_API_KEY
  EMBEDDING_MODEL — ví dụ text-embedding-3-small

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


def embed(texts: list[str], timeout: int = 60) -> list[list[float]]:
    """Gọi /embeddings, trả list vector."""
    c = _cfg()
    data = _post("/embeddings", {"model": c["emb"], "input": texts}, timeout=timeout)
    return [item["embedding"] for item in data["data"]]
