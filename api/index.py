"""Entry serverless cho Vercel: /chat /health /stats / về đây.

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

from backend.FastApiDev import app

PREFIX = "/api/index"
ENDPOINTS = {"chat": "/chat", "health": "/health", "stats": "/stats", "root": "/"}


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


@app.get("/")
def serve_frontend():
    return FileResponse(ROOT / "frontend" / "index.html", media_type="text/html")
