"""Mọi test mặc định chạy khi CHƯA bật đăng nhập, dù .env trên máy có ACCESS_CODES.

Test cần đăng nhập tự đặt biến môi trường (xem test_auth.py).
"""

import pytest


@pytest.fixture(autouse=True)
def _auth_off_by_default(monkeypatch):
    monkeypatch.delenv("ACCESS_CODES", raising=False)
    monkeypatch.delenv("AUTH_SECRET", raising=False)
