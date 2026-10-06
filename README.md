# Nông Lâm AI Quảng Trị — MVP (PRD v2.1)

Chatbot nông-lâm nghiệp & STEM: FastAPI + TF-IDF retrieval + LLM cấu hình
trong `.env` (mặc định `gpt-4o-mini` qua endpoint OpenAI-compatible) +
giao diện web React + Vite + TypeScript (`frontend/`), không dùng icon/emoji.

## Chạy nhanh

Backend (cần Python 3.10+):

```bash
pip install -r requirements.txt
python -m backend.build_index
pytest backend/tests -q
python -m backend.eval.run_eval
uvicorn backend.FastApiDev:app --host 127.0.0.1 --port 8000
```

Frontend (cần Node 20+), mở terminal khác:

```bash
cd frontend
npm install
npm run dev          # http://localhost:5173, tự proxy /chat /health /stats sang :8000
npm test             # unit test phần xử lý văn bản
npm run build        # typecheck + build ra public/ — NHỚ commit thư mục này sau khi sửa giao diện
```

Backend chạy cổng khác: `VITE_DEV_API=http://127.0.0.1:8001 npm run dev`.
Trỏ giao diện tới backend ở nơi khác: thêm `?api=https://...` vào URL, hoặc
đặt biến `VITE_API_URL` lúc build.

Không có key trong `.env` (hoặc `MOCK_MODE=1`) thì server tự trả lời
trích xuất từ seed (`mock_mode: true` ở `/health`).

## API

- `POST /chat` nhận `{question, session_id, user_type}` trả
  `{answer, sources[{id,title,source,confidence}], domain, user_type,
  warning, session_id, latency_ms}`. Hết quota LLM → `503` tiếng Việt.
- `POST /tts` nhận `{text}` (tối đa 1200 ký tự) trả `audio/mpeg`: giọng đọc tiếng
  Việt do model `TTS_MODEL` (mặc định `gpt-4o-mini-tts`, giọng `TTS_VOICE=alloy`)
  tạo qua cùng cổng API với chat. Tốn tiền theo từng lần đọc nên có hạn mức riêng
  `TTS_RATE_LIMIT_PER_MIN` (mặc định 10 lần/phút/IP) và bộ nhớ đệm trong tiến trình
  (đọc lại cùng nội dung không tốn thêm). Lỗi: `422` (rỗng/quá dài), `429`, `503`
  (quá tải hoặc chưa bật), `502`. Nút "Nghe" trên giao diện gọi endpoint này.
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
frontend/                # Vite + React + TS
  src/App.tsx            # khung ứng dụng, chọn/đổi vai trò
  src/roles.ts           # danh sách vai trò, lời chào, câu hỏi gợi ý
  src/api.ts             # gọi POST /chat, chuẩn hóa lỗi tiếng Việt
  src/text.ts            # lọc icon/mã nguồn thô, định dạng an toàn (có test)
  src/hooks/useSpeech.ts # nhận dạng giọng nói (nút Nói) + đọc to
  src/components/        # RolePicker, Chat, AnswerCard, Composer
  src/styles.css         # toàn bộ màu sắc/kích thước (biến CSS ở :root)
api/index.py             # entry serverless Vercel cho API
```

## Deploy Vercel

Giao diện được build sẵn vào `public/` và **commit cùng repo** (Vercel không
chạy bước build cho dự án Python, nên sửa giao diện xong phải chạy
`npm run build` trong `frontend/` rồi commit `public/`). Vercel phục vụ
`public/` ở `/`; `api/index.py` cũng có đường dự phòng phục vụ thư mục này.
API `/chat|/health|/stats` -> `api/index.py` (tự bóc prefix `/api/index`
nếu Vercel chuyển path đã rewrite), log về `/tmp` khi `VERCEL=1`, giao
diện tự gọi API cùng origin.

```bash
git push origin main   # repo này đã git init + commit sẵn
# vercel.com -> Add New Project -> chọn repo
```

Biến môi trường trên dashboard (Production): `CUSTOM_BASE_URL`,
`CUSTOM_API_KEY`, `LLM_MODEL`, `EMBEDDING_MODEL`, `MOCK_MODE=0`,
`RATE_LIMIT_PER_MIN=30`, (tùy chọn) `TTS_MODEL`, `TTS_VOICE`,
`TTS_RATE_LIMIT_PER_MIN`, `TRUST_PROXY=1`, `TRUST_PROXY_DEPTH=1`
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
