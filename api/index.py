"""Entry serverless cho Vercel: /chat /health /stats /tts /auth/* về đây.

Giao diện (Vite + React) được build ra `public/`; Vercel phục vụ thư mục này làm
file tĩnh. Nếu vì lý do nào đó request `/` vẫn tới đây thì hàm bên dưới phục vụ
`public/index.html` và `/assets/*` để trang không bao giờ trắng.

Vercel rewrite chuyển request bằng destination path nên FastAPI chỉ thấy
`/api/index` (+ query `endpoint=`); middleware dựng lại path gốc từ đó.
"""

import sys
from pathlib import Path
from urllib.parse import parse_qsl

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from backend.FastApiDev import app

PREFIX = "/api/index"
ENDPOINTS = {
    "chat": "/chat",
    "health": "/health",
    "stats": "/stats",
    "tts": "/tts",
    "auth_login": "/auth/login",
    "auth_me": "/auth/me",
}
PUBLIC = ROOT / "public"


@app.middleware("http")
async def restore_rewritten_path(request, call_next):
    path = request.scope.get("path", "")
    if path == PREFIX or path.startswith(PREFIX + "/"):
        qs = dict(parse_qsl(request.scope.get("query_string", b"").decode()))
        endpoint = qs.get("endpoint", "")
        if endpoint in ENDPOINTS:
            request.scope["path"] = ENDPOINTS[endpoint]
        else:
            request.scope["path"] = path[len(PREFIX) :] or "/"
    return await call_next(request)


if (PUBLIC / "index.html").exists():
    if (PUBLIC / "assets").is_dir():
        app.mount("/assets", StaticFiles(directory=PUBLIC / "assets"), name="assets")

    @app.get("/{full_path:path}", include_in_schema=False)
    def serve_frontend(full_path: str = ""):
        return FileResponse(PUBLIC / "index.html", media_type="text/html")
