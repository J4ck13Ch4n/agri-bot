"""Test đăng nhập bằng mã truy cập — chạy offline, không gọi API thật."""

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from fastapi.testclient import TestClient

from backend import FastApiDev as api
from backend import auth, llm_client

SECRET = "test-secret-0123456789-abcdefghijklmnopqrstuvwxyz"
CODES = "truong-a:KJ4M-X9QT,htx-b:73HD-PWNR"


@pytest.fixture
def enabled(monkeypatch, tmp_path):
    monkeypatch.setenv("ACCESS_CODES", CODES)
    monkeypatch.setenv("AUTH_SECRET", SECRET)
    monkeypatch.setenv("MOCK_MODE", "1")  # /chat trả lời offline, không tốn quota
    monkeypatch.setattr(api, "LOG_FILE", tmp_path / "chat.jsonl")
    monkeypatch.setattr(api, "_RATE_HITS", {})
    monkeypatch.setattr(api, "_TTS_CACHE", api.OrderedDict())
    monkeypatch.setattr(api.time, "sleep", lambda s: None)  # bỏ độ trễ chống đoán mã


@pytest.fixture
def client():
    return TestClient(api.app)


def login(client, code="KJ4M-X9QT"):
    r = client.post("/auth/login", json={"code": code})
    assert r.status_code == 200, r.text
    return r.json()["token"]


def bearer(token):
    return {"Authorization": f"Bearer {token}"}


# --------------------------------------------------------------------------
# Module auth: mã, token
# --------------------------------------------------------------------------


def test_normalize_code():
    assert auth.normalize_code(" kj4m x9qt ") == "KJ4MX9QT"
    assert auth.normalize_code("KJ4M-X9QT") == "KJ4MX9QT"
    assert auth.normalize_code("kj4m_x9qt") == "KJ4MX9QT"


def test_configured_codes_parsing(monkeypatch):
    monkeypatch.setenv(
        "ACCESS_CODES", "a:ABCD-2345\nb:efgh 6789 ,  ,SHORT:AB12,KHONGNHAN12345"
    )
    codes = auth.configured_codes()
    assert codes["ABCD2345"] == "a"
    assert codes["EFGH6789"] == "b"
    assert "AB12" not in codes  # quá ngắn bị bỏ
    assert codes["KHONGNHAN12345"].startswith("nhom")  # không có nhãn thì tự đặt


def test_auth_off_without_codes_and_ready_needs_secret(monkeypatch):
    assert auth.auth_enabled() is False
    monkeypatch.setenv("ACCESS_CODES", CODES)
    assert auth.auth_enabled() is True
    assert auth.auth_ready() is False
    monkeypatch.setenv("AUTH_SECRET", "ngan")
    assert auth.auth_ready() is False
    monkeypatch.setenv("AUTH_SECRET", SECRET)
    assert auth.auth_ready() is True


def test_match_code_accepts_formats_and_rejects_wrong(monkeypatch):
    monkeypatch.setenv("ACCESS_CODES", CODES)
    for raw in ("KJ4M-X9QT", "kj4m-x9qt", " kj4m x9qt ", "KJ4MX9QT"):
        assert auth.match_code(raw) == ("truong-a", "KJ4MX9QT")
    assert auth.match_code("KJ4M-X9QU") is None
    assert auth.match_code("") is None


@pytest.fixture
def configured(monkeypatch):
    monkeypatch.setenv("ACCESS_CODES", CODES)
    monkeypatch.setenv("AUTH_SECRET", SECRET)


def test_token_roundtrip(configured):
    token, expires = auth.issue_token("truong-a", "KJ4MX9QT", now=1_000_000)
    assert token.startswith("v1.")
    assert expires == 1_000_000 + 30 * 86400
    assert auth.verify_token(token, now=1_000_100) == "truong-a"


def test_token_does_not_contain_the_code(configured):
    token, _ = auth.issue_token("truong-a", "KJ4MX9QT")
    assert "KJ4MX9QT" not in token


def test_token_expires(configured):
    token, expires = auth.issue_token("truong-a", "KJ4MX9QT", now=1_000_000)
    assert auth.verify_token(token, now=expires - 1) == "truong-a"
    assert auth.verify_token(token, now=expires) is None


def test_token_days_configurable(configured, monkeypatch):
    monkeypatch.setenv("AUTH_TOKEN_DAYS", "1")
    _, expires = auth.issue_token("truong-a", "KJ4MX9QT", now=0)
    assert expires == 86400


def test_tampered_token_rejected(configured):
    token, _ = auth.issue_token("truong-a", "KJ4MX9QT")
    version, payload, signature = token.split(".")
    other, _ = auth.issue_token("htx-b", "73HDPWNR")
    forged_payload = other.split(".")[1]
    assert auth.verify_token(f"{version}.{forged_payload}.{signature}") is None
    assert auth.verify_token(f"{version}.{payload}.{signature[:-2]}AA") is None
    assert auth.verify_token(f"{version}.{payload}.") is None


def test_token_signed_with_other_secret_rejected(configured, monkeypatch):
    token, _ = auth.issue_token("truong-a", "KJ4MX9QT")
    monkeypatch.setenv("AUTH_SECRET", "khac-" + SECRET)
    assert auth.verify_token(token) is None


@pytest.mark.parametrize(
    "junk", [None, "", "abc", "v1.a.b", "v2.x.y", "v1..", "a.b.c.d"]
)
def test_garbage_tokens_rejected(configured, junk):
    assert auth.verify_token(junk) is None


def test_removing_or_rotating_code_revokes_tokens(configured, monkeypatch):
    token, _ = auth.issue_token("truong-a", "KJ4MX9QT")
    assert auth.verify_token(token) == "truong-a"
    monkeypatch.setenv("ACCESS_CODES", "htx-b:73HD-PWNR")  # xóa mã truong-a
    assert auth.verify_token(token) is None
    monkeypatch.setenv("ACCESS_CODES", "truong-a:ZZZZ-2222,htx-b:73HD-PWNR")  # đổi mã
    assert auth.verify_token(token) is None


def test_no_secret_means_nothing_verifies(monkeypatch):
    monkeypatch.setenv("ACCESS_CODES", CODES)
    monkeypatch.setenv("AUTH_SECRET", SECRET)
    token, _ = auth.issue_token("truong-a", "KJ4MX9QT")
    monkeypatch.delenv("AUTH_SECRET")
    assert auth.verify_token(token) is None


# --------------------------------------------------------------------------
# API khi CHƯA bật đăng nhập: giữ nguyên hành vi cũ
# --------------------------------------------------------------------------


def test_open_when_disabled(client, monkeypatch, tmp_path):
    monkeypatch.setenv("MOCK_MODE", "1")
    monkeypatch.setattr(api, "LOG_FILE", tmp_path / "chat.jsonl")
    monkeypatch.setattr(api, "_RATE_HITS", {})
    assert client.get("/health").json()["auth"] is False
    assert client.post("/chat", json={"question": "Lịch Hè Thu?"}).status_code == 200
    assert client.get("/stats").status_code == 200
    assert client.post("/auth/login", json={"code": "KJ4M-X9QT"}).status_code == 404


# --------------------------------------------------------------------------
# API khi đã bật đăng nhập
# --------------------------------------------------------------------------


def test_health_is_public_and_reports_auth(enabled, client):
    j = client.get("/health").json()
    assert j["auth"] is True
    assert j["auth_ready"] is True
    assert "KJ4M" not in str(j) and SECRET not in str(j)


@pytest.mark.parametrize(
    ("method", "path", "body"),
    [
        ("post", "/chat", {"question": "Lịch Hè Thu?"}),
        ("post", "/tts", {"text": "xin chào"}),
        ("get", "/stats", None),
        ("get", "/auth/me", None),
    ],
)
def test_protected_endpoints_need_token(enabled, client, method, path, body):
    kwargs = {"json": body} if body is not None else {}
    r = getattr(client, method)(path, **kwargs)
    assert r.status_code == 401
    assert r.headers["www-authenticate"] == "Bearer"
    bad = getattr(client, method)(path, headers=bearer("v1.x.y"), **kwargs)
    assert bad.status_code == 401


def test_unauthenticated_never_reaches_models(enabled, client, monkeypatch):
    def boom(*a, **k):
        raise AssertionError("không được gọi model khi chưa đăng nhập")

    monkeypatch.setattr(api, "answer_question", boom)
    monkeypatch.setattr(llm_client, "speech", boom)
    monkeypatch.setattr(llm_client, "configured", lambda: True)
    monkeypatch.delenv("MOCK_MODE")
    assert client.post("/chat", json={"question": "xin chào"}).status_code == 401
    assert client.post("/tts", json={"text": "xin chào"}).status_code == 401


def test_401_comes_before_validation(enabled, client):
    assert client.post("/chat", json={"question": ""}).status_code == 401
    assert client.post("/chat", json={}).status_code == 401
    assert client.post("/tts", json={"text": "a" * 5000}).status_code == 401


def test_login_then_everything_works(enabled, client, monkeypatch):
    token = login(client)
    monkeypatch.setattr(
        llm_client, "speech", lambda text, timeout=60: b"ID3" + b"\x00" * 2000
    )
    monkeypatch.setattr(llm_client, "configured", lambda: True)
    monkeypatch.delenv("MOCK_MODE")
    monkeypatch.setattr(
        api,
        "answer_question",
        lambda q, user_type=None, k=5: {
            "answer": "ok",
            "sources": [],
            "domain": "nong",
            "warning": "w",
            "blocked": False,
            "quota_exceeded": False,
            "latency_ms": 1,
        },
    )
    h = bearer(token)
    assert client.get("/auth/me", headers=h).json() == {"label": "truong-a"}
    assert (
        client.post("/chat", json={"question": "Lịch Hè Thu?"}, headers=h).status_code
        == 200
    )
    assert client.post("/tts", json={"text": "xin chào"}, headers=h).status_code == 200
    assert client.get("/stats", headers=h).status_code == 200


def test_login_response_shape(enabled, client):
    r = client.post("/auth/login", json={"code": "73hd pwnr"})
    j = r.json()
    assert r.status_code == 200
    assert j["label"] == "htx-b"
    assert j["token"].startswith("v1.")
    assert j["expires_at"] > 0


def test_wrong_code_rejected(enabled, client):
    r = client.post("/auth/login", json={"code": "AAAA-BBBB"})
    assert r.status_code == 401
    assert "token" not in r.json()


@pytest.mark.parametrize("body", [{}, {"code": ""}, {"code": "x" * 65}, {"code": 123}])
def test_login_validates_input(enabled, client, body):
    assert client.post("/auth/login", json=body).status_code == 422


def test_login_rate_limited_against_guessing(enabled, client, monkeypatch):
    monkeypatch.setattr(api, "LOGIN_ATTEMPTS_PER_MIN", 3)
    codes = [
        client.post("/auth/login", json={"code": f"BAD{i}-0000"}).status_code
        for i in range(5)
    ]
    assert codes == [401, 401, 401, 429, 429]
    # Bị khóa thì mã đúng cũng phải chờ: kẻ đoán mã không thử nhanh được.
    assert client.post("/auth/login", json={"code": "KJ4M-X9QT"}).status_code == 429


def test_login_unavailable_without_secret(enabled, client, monkeypatch):
    monkeypatch.delenv("AUTH_SECRET")
    assert client.get("/health").json()["auth_ready"] is False
    r = client.post("/auth/login", json={"code": "KJ4M-X9QT"})
    assert r.status_code == 503
    assert "AUTH_SECRET" in r.json()["detail"]


def test_removing_code_locks_out_existing_sessions(enabled, client, monkeypatch):
    token = login(client)
    assert client.get("/auth/me", headers=bearer(token)).status_code == 200
    monkeypatch.setenv("ACCESS_CODES", "htx-b:73HD-PWNR")
    assert client.get("/auth/me", headers=bearer(token)).status_code == 401


def test_per_code_chat_limit_is_independent(enabled, client, monkeypatch):
    monkeypatch.setattr(api, "LABEL_CHAT_LIMIT_PER_MIN", 2)
    a = bearer(login(client, "KJ4M-X9QT"))
    b = bearer(login(client, "73HD-PWNR"))
    body = {"question": "Lịch Hè Thu?"}
    assert [
        client.post("/chat", json=body, headers=a).status_code for _ in range(3)
    ] == [200, 200, 429]
    assert (
        client.post("/chat", json=body, headers=b).status_code == 200
    )  # mã khác không bị ảnh hưởng


def test_per_code_tts_limit(enabled, client, monkeypatch):
    monkeypatch.setattr(api, "LABEL_TTS_LIMIT_PER_MIN", 1)
    monkeypatch.setattr(
        llm_client, "speech", lambda text, timeout=60: b"ID3" + b"\x00" * 2000
    )
    monkeypatch.setattr(llm_client, "configured", lambda: True)
    monkeypatch.delenv("MOCK_MODE")
    h = bearer(login(client))
    first = client.post("/tts", json={"text": "câu một"}, headers=h).status_code
    second = client.post("/tts", json={"text": "câu hai"}, headers=h).status_code
    assert (first, second) == (200, 429)


def test_authorization_header_forms(enabled, client):
    token = login(client)
    assert (
        client.get("/auth/me", headers={"Authorization": f"bearer {token}"}).status_code
        == 200
    )
    assert client.get("/auth/me", headers={"Authorization": token}).status_code == 401
    assert (
        client.get("/auth/me", headers={"Authorization": "Basic abc"}).status_code
        == 401
    )
