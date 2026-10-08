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

## Đăng nhập bằng mã truy cập

Để người lạ không gọi hết quota, backend đòi **mã truy cập theo nhóm** (trường, HTX, lớp).
Đăng nhập chỉ bật khi biến `ACCESS_CODES` có ít nhất một mã hợp lệ; để trống thì API mở như cũ.
Khi đã bật, `/chat`, `/tts`, `/stats` yêu cầu `Authorization: Bearer <token>` và chạy trước khi
chạm tới bất kỳ model nào; `/health` vẫn công khai (báo cờ `auth` cho giao diện).

1. Sinh khóa ký token (một lần) và mã cho từng nhóm (lệnh chỉ in ra màn hình của bạn):

   ```bash
   python -m backend.auth secret          # giá trị cho AUTH_SECRET
   python -m backend.auth code truong-a   # ví dụ: truong-a:KJ4M-X9QT
   ```

2. Đặt biến môi trường (Vercel: Settings, Environment Variables, Production, rồi **Redeploy**
   vì Vercel chỉ áp dụng biến mới cho bản deploy mới):
   - `AUTH_SECRET`: khóa ký, tối thiểu 32 ký tự, giữ bí mật. Thiếu khóa thì không ai đăng nhập được.
   - `ACCESS_CODES`: `truong-a:KJ4M-X9QT,htx-b:73HD-PWNR` (phân cách bằng dấu phẩy hoặc xuống dòng).
     Phần trước dấu `:` là nhãn nhóm, mã tối thiểu 8 ký tự, không phân biệt hoa thường và bỏ qua
     dấu cách/gạch khi nhập.
   - Tùy chọn: `AUTH_TOKEN_DAYS` (30), `LOGIN_ATTEMPTS_PER_MIN` (8), `LABEL_CHAT_LIMIT_PER_MIN`
     (120), `LABEL_TTS_LIMIT_PER_MIN` (40).

3. Phát mã cho từng nhóm. **Thu hồi**: xóa hoặc đổi mã trong `ACCESS_CODES` rồi deploy, mọi token
   cấp từ mã đó mất hiệu lực ngay.

Bảo vệ: so khớp mã không phụ thuộc thời gian, giới hạn số lần thử mỗi IP, mỗi lần sai chậm 0,4 giây,
token ký HMAC chỉ chứa nhãn nhóm và dấu vân tay (không chứa mã), hạn mức chat/nghe theo từng mã.

Giới hạn cần biết: bộ đếm tần suất nằm trong bộ nhớ từng instance nên trên serverless chỉ là lớp
bảo vệ phụ. **Hãy đặt hạn mức chi tiêu ngay tại nhà cung cấp API** làm lớp chắc chắn. Mã bị chia sẻ
vẫn dùng được cho đến khi bạn đổi mã; token lưu trong localStorage của trình duyệt.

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
