"""Test giọng đọc /tts và llm_client.speech — chạy offline, không gọi API thật."""

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from fastapi.testclient import TestClient

from backend import FastApiDev as api
from backend import llm_client

AUDIO = b"ID3" + b"\x00" * 2000  # đủ dài để qua kiểm tra "là âm thanh"


@pytest.fixture(autouse=True)
def tts_env(monkeypatch, tmp_path):
    monkeypatch.delenv("MOCK_MODE", raising=False)
    monkeypatch.setattr(llm_client, "configured", lambda: True)
    monkeypatch.setattr(api, "LOG_FILE", tmp_path / "chat.jsonl")
    monkeypatch.setattr(api, "_RATE_HITS", {})
    monkeypatch.setattr(api, "_TTS_CACHE", api.OrderedDict())
    monkeypatch.setattr(api, "TTS_RATE_LIMIT_PER_MIN", 10)


@pytest.fixture
def client():
    return TestClient(api.app)


@pytest.fixture
def upstream(monkeypatch):
    """Giả llm_client.speech và đếm số lần gọi."""
    calls: list[str] = []

    def fake(text: str, timeout: int = 60) -> bytes:
        calls.append(text)
        return AUDIO

    monkeypatch.setattr(llm_client, "speech", fake)
    return calls


def test_returns_mp3(client, upstream):
    r = client.post(
        "/tts", json={"text": "Bà con ơi, vụ lúa Hè Thu gieo sạ cuối tháng tư."}
    )
    assert r.status_code == 200
    assert r.headers["content-type"] == "audio/mpeg"
    assert r.content == AUDIO
    assert len(upstream) == 1


def test_same_text_is_cached_and_not_rate_limited(client, upstream, monkeypatch):
    monkeypatch.setattr(api, "TTS_RATE_LIMIT_PER_MIN", 1)
    for _ in range(5):
        assert (
            client.post("/tts", json={"text": "Một câu đọc lại nhiều lần."}).status_code
            == 200
        )
    assert len(upstream) == 1


@pytest.mark.parametrize(
    "body",
    [{"text": ""}, {"text": "   "}, {"text": "a" * 1201}, {}, {"text": 123}],
)
def test_rejects_bad_text(client, upstream, body):
    assert client.post("/tts", json=body).status_code == 422
    assert upstream == []


def test_accepts_max_length(client, upstream):
    assert client.post("/tts", json={"text": "a" * 1200}).status_code == 200


def test_rate_limit_per_ip_and_separate_from_chat(client, upstream, monkeypatch):
    monkeypatch.setattr(api, "TTS_RATE_LIMIT_PER_MIN", 2)
    codes = [
        client.post("/tts", json={"text": f"câu số {i}"}).status_code for i in range(4)
    ]
    assert codes == [200, 200, 429, 429]
    # Hạn mức chat không bị ảnh hưởng bởi việc bấm Nghe nhiều.
    assert api._rate_limited("1.2.3.4") is False


def test_quota_maps_to_503(client, monkeypatch):
    def boom(text: str, timeout: int = 60) -> bytes:
        raise llm_client.QuotaExceeded("hết quota")

    monkeypatch.setattr(llm_client, "speech", boom)
    r = client.post("/tts", json={"text": "xin chào"})
    assert r.status_code == 503
    assert "quá tải" in r.json()["detail"]


def test_upstream_failure_maps_to_502_and_is_not_cached(client, monkeypatch):
    def boom(text: str, timeout: int = 60) -> bytes:
        raise RuntimeError("TTS HTTP 500")

    monkeypatch.setattr(llm_client, "speech", boom)
    r = client.post("/tts", json={"text": "xin chào"})
    assert r.status_code == 502
    assert api._TTS_CACHE == {}
    # Lần sau upstream hồi phục thì phải gọi lại được, không dính cache lỗi.
    monkeypatch.setattr(llm_client, "speech", lambda text, timeout=60: AUDIO)
    assert client.post("/tts", json={"text": "xin chào"}).status_code == 200


def test_disabled_without_key_or_in_mock_mode(client, upstream, monkeypatch):
    monkeypatch.setenv("MOCK_MODE", "1")
    assert client.post("/tts", json={"text": "xin chào"}).status_code == 503
    monkeypatch.delenv("MOCK_MODE")
    monkeypatch.setattr(llm_client, "configured", lambda: False)
    assert client.post("/tts", json={"text": "xin chào"}).status_code == 503
    assert upstream == []


def test_cache_evicts_oldest(client, upstream, monkeypatch):
    monkeypatch.setattr(api, "_TTS_CACHE_MAX", 2)
    for text in ("một", "hai", "ba"):
        client.post("/tts", json={"text": text})
    assert len(upstream) == 3
    client.post("/tts", json={"text": "một"})  # đã bị đẩy khỏi cache -> gọi lại
    assert len(upstream) == 4
    client.post("/tts", json={"text": "ba"})  # còn trong cache
    assert len(upstream) == 4


# --------------------------------------------------------------------------
# llm_client.speech: nội dung gửi đi và cách xử lý lỗi
# --------------------------------------------------------------------------


class FakeResponse:
    def __init__(self, body: bytes, content_type: str = "audio/mpeg"):
        self._body = body
        self.headers = {"content-type": content_type}

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        return False

    def read(self) -> bytes:
        return self._body


@pytest.fixture
def captured(monkeypatch):
    sent: dict = {}

    def fake_urlopen(req, timeout=0):
        import json

        sent["url"] = req.full_url
        sent["payload"] = json.loads(req.data.decode())
        return FakeResponse(AUDIO)

    monkeypatch.setattr(llm_client.urllib.request, "urlopen", fake_urlopen)
    monkeypatch.setenv("CUSTOM_BASE_URL", "https://gw.example/v1")
    monkeypatch.setenv("CUSTOM_API_KEY", "k")
    return sent


def test_speech_sends_vietnamese_instructions_for_gpt4o(captured, monkeypatch):
    monkeypatch.setenv("TTS_MODEL", "gpt-4o-mini-tts")
    assert llm_client.speech("xin chào") == AUDIO
    assert captured["url"] == "https://gw.example/v1/audio/speech"
    assert captured["payload"]["model"] == "gpt-4o-mini-tts"
    assert captured["payload"]["response_format"] == "mp3"
    assert "tiếng Việt" in captured["payload"]["instructions"]


def test_speech_omits_instructions_for_tts1(captured, monkeypatch):
    monkeypatch.setenv("TTS_MODEL", "tts-1")
    llm_client.speech("xin chào")
    assert "instructions" not in captured["payload"]


def test_speech_rejects_non_audio_response(monkeypatch):
    monkeypatch.setattr(
        llm_client.urllib.request,
        "urlopen",
        lambda req, timeout=0: FakeResponse(b'{"error":"x"}' * 200, "application/json"),
    )
    monkeypatch.setenv("CUSTOM_BASE_URL", "https://gw.example/v1")
    monkeypatch.setenv("CUSTOM_API_KEY", "k")
    with pytest.raises(RuntimeError):
        llm_client.speech("xin chào")


def test_speech_429_is_quota(monkeypatch):
    import io
    import urllib.error

    def raise_429(req, timeout=0):
        raise urllib.error.HTTPError(
            req.full_url, 429, "Too Many", {}, io.BytesIO(b"{}")
        )

    monkeypatch.setattr(llm_client.urllib.request, "urlopen", raise_429)
    monkeypatch.setenv("CUSTOM_BASE_URL", "https://gw.example/v1")
    monkeypatch.setenv("CUSTOM_API_KEY", "k")
    with pytest.raises(llm_client.QuotaExceeded):
        llm_client.speech("xin chào")
