# Nông Lâm AI Quảng Trị — MVP (PRD v2.1)

Chatbot nông-lâm nghiệp & STEM: FastAPI + TF-IDF retrieval + LLM cấu hình
trong `.env` (mặc định `gpt-4o-mini` qua endpoint OpenAI-compatible) +
UI Deep Chat 1 file (`frontend/index.html`).

## Chạy nhanh

```bash
pip install -r requirements.txt
python -m backend.build_index
pytest backend/tests -q
python -m backend.eval.run_eval
uvicorn backend.FastApiDev:app --host 127.0.0.1 --port 8000
# Mở frontend: frontend/index.html?api=http://127.0.0.1:8000
```

Không có key trong `.env` (hoặc `MOCK_MODE=1`) thì server tự trả lời
trích xuất từ seed (`mock_mode: true` ở `/health`), UI vẫn demo được.

## API

- `POST /chat` nhận `{question, session_id, user_type}` trả
  `{answer, sources[{id,title,source,confidence}], domain, user_type,
  warning, session_id, latency_ms}`. Hết quota LLM → `503` tiếng Việt.
- `GET /health`, `GET /stats`.

## Cấu trúc

```
backend/
  FastApiDev.py          # FastAPI app (CORS, /health, /stats, /chat)
  main_processing.py     # route + multi-query + retrieve + LLM + safety
  NongtriPrompt.py       # router keyword, expand query, style vai trò
  NongTriConservation.py # retriever TF-IDF
  VietnameseEmbedding.py # PhoBERT khi có torch, fallback hash
  formatdocs.py          # format context
  safety.py              # lớp an toàn (BLOCKING test)
  build_index.py         # rebuild index từ data/*.json
  data/                  # 30 seed: 12 nông + 10 lâm + 8 STEM
  tests/safety/          # pytest BLOCKING
  eval/questions.json    # bộ 20 câu hỏi
frontend/index.html      # Deep Chat: chọn vai trò, gợi ý, voice, nguồn, TTS
```

## Deploy Vercel

Chuẩn bị sẵn: `vercel.json` (API `/chat|/health|/stats` -> `api/index.py`,
`/` -> `frontend/index.html`), entry `api/index.py` (tự bóc prefix
`/api/index` nếu Vercel chuyển path đã rewrite), log về `/tmp` khi
`VERCEL=1`, frontend tự trỏ cùng origin khi deploy.

```bash
git push origin main   # repo này đã git init + commit sẵn
# vercel.com -> Add New Project -> chọn repo
```

Biến môi trường trên dashboard (Production): `CUSTOM_BASE_URL`,
`CUSTOM_API_KEY`, `LLM_MODEL`, `EMBEDDING_MODEL`, `MOCK_MODE=0`,
`RATE_LIMIT_PER_MIN=30`, `TRUST_PROXY=1`, `TRUST_PROXY_DEPTH=1`
(Vercel là đúng 1 proxy; thêm CDN thì depth 2). Python 3.12.
Không commit `.env` (đã gitignore + vercelignore).

Lưu ý serverless: index TF-IDF tự build từ `backend/data/` lúc cold start
(không cần file `backend/index/`); `/stats` reset khi lạnh instance;
`maxDuration: 60` — hạ xuống nếu gói của bạn giới hạn thấp hơn.

## Ghi chú deploy (Render/VPS)

- MVP chạy 100% qua API (LLM + embedding trong `.env`), không tải model
  local. Retrieval TF-IDF thuần Python nên server free vẫn đủ RAM.
- Sau khi clone/deploy phải chạy `python -m backend.build_index`
  (`backend/index/` bị gitignore); `/health` báo `degraded` khi quên build.
- Render free ngủ khi rảnh: ping `/health` trước demo.

## Rủi ro dữ liệu seed (ghi nhận sau audit 2026-10-06)

- 30 tài liệu trong `backend/data/` do nhóm soạn nhanh cho MVP, gắn tên
  cơ quan thật (Khuyến nông, Kiểm lâm...) nhưng **chưa được các cơ quan đó
  thẩm định**. UI đã ghi rõ "bản demo chờ thẩm định chuyên môn".
- Trước khi cho người dùng thật dùng: thay seed bằng tài liệu chuẩn bị
  từ trước theo PRD §6.0 (có `source` + `confidence` kiểm chứng được),
  đối chiếu Danh mục thuốc BVTV cấm với Thông tư chính thức.
- Mọi câu trả lời đều kèm cảnh báo tham vấn chuyên gia (constitution I).
