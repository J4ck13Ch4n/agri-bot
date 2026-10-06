"""Entry serverless cho Vercel: mọi request /chat /health /stats về đây.

Giữ nguyên package backend/ — chỉ thêm sys.path và middleware bóc prefix
"/api/index" đề phòng Vercel chuyển path đã rewrite thay vì path gốc.
"""

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from backend.FastApiDev import app  # noqa: E402


@app.middleware("http")
async def strip_vercel_prefix(request, call_next):
    prefix = "/api/index"
    path = request.scope.get("path", "")
    if path == prefix or path.startswith(prefix + "/"):
        request.scope["path"] = path[len(prefix) :] or "/"
    return await call_next(request)
