"""Đăng nhập bằng mã truy cập theo nhóm, không cần database.

Cấu hình bằng biến môi trường (đọc lúc xử lý request nên đổi được khi chạy test):
  ACCESS_CODES — danh sách `nhãn:MÃ` phân cách bằng dấu phẩy hoặc xuống dòng, ví dụ
                 `truong-a:KJ4M-X9QT,htx-b:73HD-PWNR`. Nhãn cho biết mã thuộc nhóm nào
                 (dùng để giới hạn lượt dùng); để trống thì KHÔNG bật đăng nhập.
  AUTH_SECRET  — khóa bí mật để ký token (bắt buộc khi bật đăng nhập; tối thiểu 32 ký tự).
  AUTH_TOKEN_DAYS — hạn dùng của token, mặc định 30 ngày.

Token là `v1.<payload>.<chữ ký HMAC-SHA256>`. Payload mang nhãn nhóm, dấu vân tay của mã
(không phải mã) và hạn dùng. Xóa/đổi mã khỏi ACCESS_CODES thì mọi token cấp từ mã đó mất
hiệu lực ngay, không cần danh sách thu hồi.

Sinh khóa/mã:  python -m backend.auth secret   |   python -m backend.auth code <nhãn>
"""

from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import re
import secrets
import sys
import time

MIN_CODE_LEN = 8
MIN_SECRET_LEN = 32
# Bảng chữ không có 0/O/1/I/L để người dùng không nhập nhầm trên điện thoại.
_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"


def normalize_code(raw: str) -> str:
    """Bỏ khoảng trắng, dấu gạch, viết hoa: 'kj4m x9qt' và 'KJ4M-X9QT' là một."""
    return re.sub(r"[\s\-_]", "", raw).upper()


def configured_codes() -> dict[str, str]:
    """Trả về {mã đã chuẩn hóa: nhãn}. Bỏ qua mục sai định dạng hoặc mã quá ngắn."""
    result: dict[str, str] = {}
    for index, entry in enumerate(
        re.split(r"[,\n]", os.environ.get("ACCESS_CODES", ""))
    ):
        entry = entry.strip()
        if not entry:
            continue
        label, sep, code = entry.partition(":")
        if not sep:
            label, code = f"nhom{index + 1}", entry
        code = normalize_code(code)
        label = label.strip() or f"nhom{index + 1}"
        if len(code) >= MIN_CODE_LEN:
            result[code] = label
    return result


def auth_enabled() -> bool:
    """Bật đăng nhập khi có ít nhất một mã hợp lệ."""
    return bool(configured_codes())


def _secret() -> bytes | None:
    value = os.environ.get("AUTH_SECRET", "")
    return value.encode() if len(value) >= MIN_SECRET_LEN else None


def auth_ready() -> bool:
    """Đủ cấu hình để đăng nhập chạy được (có mã và có khóa ký đủ mạnh)."""
    return auth_enabled() and _secret() is not None


def _token_days() -> int:
    try:
        return max(1, int(os.environ.get("AUTH_TOKEN_DAYS", "30")))
    except ValueError:
        return 30


def _b64(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def _unb64(text: str) -> bytes:
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))


def _sign(secret: bytes, payload: str) -> str:
    return _b64(hmac.new(secret, payload.encode(), hashlib.sha256).digest())


def _fingerprint(secret: bytes, code: str) -> str:
    return hmac.new(secret, b"code:" + code.encode(), hashlib.sha256).hexdigest()[:16]


def match_code(raw: str) -> tuple[str, str] | None:
    """So khớp mã người dùng nhập với mọi mã đã cấu hình, thời gian không phụ thuộc kết quả.

    Trả về (nhãn, mã chuẩn hóa) hoặc None.
    """
    candidate = normalize_code(raw).encode()
    found: tuple[str, str] | None = None
    for code, label in configured_codes().items():
        if hmac.compare_digest(candidate, code.encode()):
            found = (label, code)
    return found


def issue_token(label: str, code: str, now: float | None = None) -> tuple[str, int]:
    """Cấp token cho mã đã được xác minh. Trả về (token, thời điểm hết hạn)."""
    secret = _secret()
    if secret is None:
        raise RuntimeError("AUTH_SECRET chưa được cấu hình hoặc quá ngắn")
    issued = int(now if now is not None else time.time())
    expires = issued + _token_days() * 86400
    payload = _b64(
        json.dumps(
            {"l": label, "f": _fingerprint(secret, code), "e": expires},
            separators=(",", ":"),
            ensure_ascii=False,
        ).encode()
    )
    return f"v1.{payload}.{_sign(secret, payload)}", expires


def verify_token(token: str | None, now: float | None = None) -> str | None:
    """Trả về nhãn nhóm nếu token hợp lệ, còn hạn và mã gốc còn trong danh sách."""
    secret = _secret()
    if not token or secret is None:
        return None
    parts = token.split(".")
    if len(parts) != 3 or parts[0] != "v1":
        return None
    _, payload, signature = parts
    if not hmac.compare_digest(signature, _sign(secret, payload)):
        return None
    try:
        data = json.loads(_unb64(payload))
        label, fingerprint, expires = data["l"], data["f"], int(data["e"])
    except (ValueError, KeyError, TypeError):
        return None
    if expires <= (now if now is not None else time.time()):
        return None
    for code in configured_codes():
        if hmac.compare_digest(fingerprint, _fingerprint(secret, code)):
            return str(label)
    return None  # mã gốc đã bị xóa/đổi: token bị thu hồi


def _generate_code() -> str:
    raw = "".join(secrets.choice(_ALPHABET) for _ in range(8))
    return f"{raw[:4]}-{raw[4:]}"


if __name__ == "__main__":
    command = sys.argv[1] if len(sys.argv) > 1 else ""
    if command == "secret":
        print(secrets.token_urlsafe(48))
    elif command == "code":
        label = sys.argv[2] if len(sys.argv) > 2 else "nhom1"
        print(f"{label}:{_generate_code()}")
    else:
        print(
            "Dùng: python -m backend.auth secret   |   python -m backend.auth code <nhãn>"
        )
        sys.exit(2)
