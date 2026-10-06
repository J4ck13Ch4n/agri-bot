# PRD — Hệ thống AI Chatbot Nông - Lâm nghiệp & Hệ sinh thái học tập STEM (Dựa trên template Nông Trí AI)

**Phiên bản:** 2.1 (cập nhật 2026-10-06 sau review — bản trước: `docs/PRD.v2.0.md`)
**Ngày tạo:** 2026
**Thời gian build mục tiêu:** 2 giờ (MVP) — **không tính** thời gian chuẩn bị dữ liệu (làm trước, xem §6.0)
**Template sử dụng:** [DieppDiepp/NongTriAI](https://github.com/DieppDiepp/NongTriAI)
**Tác giả:** Trần Hữu Mạnh

---

## 1. Tổng quan

### 1.1. Mục tiêu
Xây dựng một hệ thống AI Chatbot chuyên biệt phục vụ hai nhóm đối tượng trong 2 giờ, tận dụng tối đa template **Nông Trí AI** đã có sẵn:
1. **Học sinh & giáo viên** — hỗ trợ học tập STEM gắn với nông-lâm nghiệp địa phương.
2. **Nông - lâm dân** — tư vấn kỹ thuật canh tác, chăm sóc cây trồng, phát triển kinh tế rừng.

### 1.2. Tầm nhìn
Trở thành hệ sinh thái AI thiết thực tại Quảng Trị, thu hẹp khoảng cách số giữa đô thị và nông thôn.

### 1.3. Phạm vi MVP (2 giờ)
- Chatbot AI đa nền tảng web (mobile-first).
- CSDL nông-lâm nghiệp + STEM tối giản.
- Giao diện chat text + voice tiếng Việt.
- Lớp an toàn & cảnh báo chuyên gia.

---

## 2. Đối tượng người dùng

| Nhóm | Đặc điểm | Nhu cầu chính |
|---|---|---|
| Học sinh THCS/THPT | 11–18 tuổi, quen công nghệ | Tra cứu kiến thức sinh học, STEM |
| Giáo viên | Dạy sinh học, công nghệ, STEM | Tài liệu giảng dạy, kịch bản trải nghiệm |
| Nông dân | 30–65 tuổi, ít quen công nghệ | Tư vấn kỹ thuật, lịch thời vụ |
| Lâm dân | 30–60 tuổi | Kỹ thuật trồng rừng, cây dược liệu |
| Hợp tác xã / trang trại | Tổ chức sản xuất | Quản lý kỹ thuật, đào tạo |

---

## 3. Tính năng yêu cầu

### 3.1. Tính năng cốt lõi (MVP — kế thừa từ Nông Trí AI)

| ID | Tính năng | Mô tả | Ưu tiên | Trạng thái template |
|---|---|---|---|---|
| F-01 | Chat văn bản | Giao diện chat text, hỗ trợ tiếng Việt | P0 | ✅ Có sẵn |
| F-02 | Chat giọng nói | Nhận diện giọng nói tiếng Việt → text → phản hồi | P0 | ✅ Có sẵn trong Deep Chat (`speechToText.webSpeech`, vi-VN) — chỉ Chrome/Edge; Firefox không hỗ trợ, iOS Safari hạn chế → tự fallback text |
| F-03 | CSDL nông-lâm nghiệp | Kho tri thức cây trồng, vật nuôi, lâm nghiệp | P0 | ✅ Có sẵn (cần thay data) |
| F-04 | CSDL STEM | Bài học, thí nghiệm, dự án STEM gắn nông nghiệp | P0 | ❌ Cần thêm |
| F-05 | Phân loại ngữ cảnh | Người dùng **tự chọn vai trò** ở màn hình đầu (học sinh / giáo viên / nông dân / lâm dân / HTX) → gửi `user_type`; LLM chỉ đoán khi thiếu. Domain (nông / lâm / STEM) do router phân loại | P0 | ⚠️ Có routing prompt, cần mở rộng |
| F-06 | Cảnh báo an toàn | Đính kèm khuyến nghị tham vấn chuyên gia; chặn thuốc BVTV thuộc **Danh mục cấm của Bộ NN&PTNT**; cảnh báo an toàn hóa chất khi học sinh làm thí nghiệm | P0 | ❌ Cần thêm |
| F-07 | Giao diện tối giản | Mobile-first trên **Deep Chat** (web component): câu hỏi gợi ý theo vai trò, thẻ nguồn + nhãn độ tin cậy, khung cảnh báo riêng, nút đọc to (TTS) | P0 | 🔄 Thay UI demo — prototype: `frontend/index.html` |

### 3.2. Tính năng mở rộng (Phase 2 — sau 2 giờ)

| ID | Tính năng | Mô tả | Ưu tiên |
|---|---|---|---|
| F-08 | Lịch thời vụ thông minh | Nhắc nhở theo mùa vụ, thời tiết | P1 |
| F-09 | Nhận diện hình ảnh bệnh cây | Upload ảnh → chẩn đoán sơ bộ | P1 |
| F-10 | Dashboard giáo viên | Quản lý lớp, giao bài, theo dõi | P1 |
| F-11 | API cho đối tác | Tích hợp app bên thứ ba | P2 |
| F-12 | Đa ngôn ngữ | Tiếng Anh cho học sinh STEM | P2 |
| F-13 | Kênh Zalo OA / Mini App | Phân phối cho nông-lâm dân qua Zalo, dùng chung backend | P1 |
| F-14 | STT tốt cho phương ngữ miền Trung | FPT.AI Speech / Whisper fine-tune thay Web Speech API | P1 |
| F-15 | Web app đầy đủ (Next.js + shadcn/ui + streaming, PWA) | Thay prototype Deep Chat; nền cho dashboard giáo viên F-10 | P1 |

### 3.3. Tính năng quản trị

| ID | Tính năng | Mô tả | MVP (2h) |
|---|---|---|---|
| A-01 | Quản lý nội dung | Thêm/sửa/xóa tri thức nông-lâm, bài học STEM | Sửa file JSON + chạy lại `build_index.py` |
| A-02 | Kiểm duyệt nguồn | Gắn nhãn nguồn gốc, độ tin cậy | Trường `source` + `confidence` bắt buộc trong seed |
| A-03 | Thống kê | Số lượt hỏi, chủ đề phổ biến | `GET /stats` đơn giản |
| A-04 | Log & audit | Lưu lịch sử hội thoại (ẩn danh) | JSONL append-only, không PII |

Giao diện quản trị đầy đủ cho A-01 đến A-04 để sang Phase 2.

---

## 4. Yêu cầu phi chức năng

| Loại | Yêu cầu |
|---|---|
| **Hiệu năng** | MVP: phản hồi đầy đủ p95 < 6s; Phase 2 (có streaming): ký tự đầu tiên hiện ra < 2s. Pipeline có ≥ 2 lần gọi LLM nối tiếp nên mục tiêu < 3s cho cả câu trả lời không khả thi |
| **Tải** | MVP: 10–20 người dùng đồng thời (demo). Mục tiêu 1.000 người dùng đồng thời chuyển sang Phase 2, cần server trả phí và cache |
| **Khả dụng** | MVP: best-effort (Render free ngủ khi rảnh, khởi động lại khoảng 50s, nên ping giữ ấm trước buổi demo). Phase 2: uptime ≥ 99%. Hoạt động trên 3G/4G/WiFi |
| **Bảo mật & quyền riêng tư** | HTTPS; không lưu thông tin cá nhân (họ tên, SĐT); truy cập bằng mã nhóm do quản trị cấp (không có tài khoản cá nhân, xem README); tuân thủ **Nghị định 13/2023/NĐ-CP** (có người dùng 11–18 tuổi); thông báo rõ rằng voice qua Chrome được gửi tới Google để nhận dạng |
| **Khả năng mở rộng** | Kiến trúc modular, dễ thêm module mới; lớp LLM qua LangChain để đổi/dự phòng nhà cung cấp khi hết quota |
| **Ngôn ngữ** | Tiếng Việt là chính. Phương ngữ miền Trung: **chưa đảm bảo ở MVP** (Web Speech API nhận kém) → F-14 |
| **Thiết bị** | Mobile-first; hỗ trợ Android/iOS/Web |
| **Chi phí** | Tối ưu API, cache phản hồi phổ biến |

---

## 5. Kiến trúc hệ thống (dựa trên Nông Trí AI)

### 5.1. Kiến trúc tổng thể

```
┌─────────────────────────────────────────────┐
│              NGƯỜI DÙNG                      │
│  (Học sinh / Giáo viên / Nông - Lâm dân)     │
└──────────────┬──────────────────────────────┘
               │
┌──────────────▼──────────────────────────────┐
│         GIAO DIỆN (Web / Mobile)            │
│   • Chat text  • Chat voice  • Upload ảnh   │
└──────────────┬──────────────────────────────┘
               │
┌──────────────▼──────────────────────────────┐
│           FastAPI BACKEND                    │
│   • API endpoints  • Routing  • Rate limit   │
└──────────────┬──────────────────────────────┘
               │
     ┌─────────┼─────────┐
     ▼         ▼         ▼
┌─────────┐ ┌─────────┐ ┌─────────────┐
│ RAG Core│ │ChromaDB │ │ Module STEM │
│(LangChain│ │ (Vector │ │ (bài học,   │
│ + Gemini)│ │  Store) │ │  thí nghiệm)│
└─────────┘ └─────────┘ └─────────────┘
     │
┌────▼──────────────────────────────────────┐
│  LỚP AN TOÀN & KIỂM CHỨNG                  │
│  • Lọc nội dung  • Cảnh báo chuyên gia     │
└────────────────────────────────────────────┘
```

### 5.2. Stack công nghệ (kế thừa từ Nông Trí AI)

| Thành phần | Công nghệ | Ghi chú |
|---|---|---|
| **Backend** | FastAPI | Framework chính, có sẵn trong template |
| **Vector DB** | ChromaDB | Lưu trữ embedding tài liệu nông nghiệp |
| **LLM** | Gemini 2.5 Flash | Mô hình AI sinh câu trả lời |
| **Embedding** | `dangvantuan/vietnamese-embedding` | Tối ưu cho tiếng Việt |
| **Framework** | LangChain + Langsmith | Tương tác LLM, multi-branch optimization |
| **Frontend (MVP)** | [Deep Chat](https://deepchat.dev) 2.5.1 web component, 1 file HTML, không cần build | Thay demo web của template |
| **Frontend (Phase 2)** | Next.js + shadcn/ui + Vercel AI SDK (`useChat`, streaming), PWA | F-15 |
| **Voice** | Web Speech API (`vi-VN`), tích hợp sẵn trong Deep Chat | STT + TTS (đọc to) |
| **Hosting embedding** | Model `vietnamese-embedding` (PhoBERT-base) cần > 512MB RAM → **không chạy được trên Render free**. Phương án: build index ở máy local, server dùng instance ≥ 1GB RAM; hoặc MVP dùng Gemini embedding API | Quyết định trước khi deploy |

### 5.2.1. Hợp đồng API giữa backend và UI

`POST /chat` nhận `{question, session_id, user_type}` và trả `{answer, sources[{id, title, source, confidence}], domain, user_type, warning, session_id, latency_ms}`. Chi tiết: `specs/002-multi-provider-llm/contracts/chat-api.md`. Phase 2 thêm `POST /chat/stream` (SSE) và giữ nguyên `/chat`.

### 5.3. Điểm tối ưu kế thừa từ Nông Trí AI

1. **Embedding Tiếng Việt**: Sử dụng mô hình chuẩn cho tiếng Việt (`VietnameseEmbedding.py`)
2. **Route Prompt**: Phân loại câu hỏi tự động để truy vấn CSDL phù hợp (`NongtriPrompt.py`)
3. **RAG Chain Linh Hoạt**: Pipeline từ truy vấn đến tổng hợp nội dung (`test_gemini.py`, `NongTriConservation.py`)
4. **Multi-queries**: Sinh 3 phiên bản câu hỏi, trích xuất 15 kết quả gần nhất với k=5
5. **Structured LLMs Response**: Quy định nghiêm ngặt về nguồn trích dẫn và ngôn ngữ trả lời

### 5.4. Thay đổi so với template

1. **Gộp route và sinh multi-query vào một lần gọi LLM** (structured output `{domain, user_type, queries[3]}`), giảm khoảng 1s mỗi câu hỏi.
2. **`user_type` lấy từ UI** (người dùng tự chọn), không phải đoán.
3. **`safety.py` chạy sau LLM**, trả `warning` thành trường riêng để UI hiển thị trong khung cảnh báo.

---

## 6. Lộ trình build trong 2 giờ (sử dụng template)

### 6.0. Chuẩn bị trước buổi build (bắt buộc)

| Việc | Kết quả |
|---|---|
| Soạn 30–50 tài liệu seed (15 nông + 10 lâm + 10 STEM), mỗi tài liệu có `source` + `confidence` | `backend/data/*.json` |
| Soạn bộ đánh giá 20 câu hỏi kèm nguồn kỳ vọng | `backend/eval/questions.json` |
| Kiểm tra LICENSE của repo NongTriAI | Được phép dùng lại |
| Chuẩn bị 2 API key Gemini; chốt nơi chạy embedding (xem §5.2) | Không kẹt lúc deploy |

Chất lượng dữ liệu quyết định chất lượng chatbot. Không thể soạn dữ liệu có nguồn đáng tin trong 20 phút.

### 6.1. Lộ trình 2 giờ

| Thời gian | Công việc | Kết quả |
|---|---|---|
| 0:00–0:10 | Clone Nông Trí AI, cài đặt dependencies | Repo sẵn sàng |
| 0:10–0:20 | Chạy thử template, hiểu cấu trúc code | Nắm được luồng RAG |
| 0:20–0:35 | Nạp seed đã chuẩn bị, viết `build_index.py`, rebuild ChromaDB | CSDL mới |
| 0:35–0:55 | Router: nhận `user_type` từ request, gộp route + multi-query, style trả lời theo vai trò | F-05 hoạt động |
| 0:55–1:15 | `safety.py` + `tests/safety/` | F-06 hoạt động |
| 1:15–1:30 | Nối UI Deep Chat (`frontend/index.html`) với `/chat`, bật CORS | F-01, F-02, F-07 hoạt động |
| 1:30–1:50 | Chạy bộ 20 câu hỏi đánh giá + test E2E trên điện thoại, sửa lỗi | Demo hoàn chỉnh |
| 1:50–2:00 | Deploy (Render + Netlify/Vercel), viết README | Sản phẩm MVP |

---

## 7. Cấu trúc thư mục dựa trên Nông Trí AI

```
ai-chatbot-nong-lam/
├── backend/
│   ├── FastApiDev.py              # FastAPI app (từ template; thêm CORS, /health, /stats)
│   ├── main_processing.py         # Gemini chain + MOCK_MODE (từ template)
│   ├── VietnameseEmbedding.py     # Embedding tiếng Việt (từ template)
│   ├── NongtriPrompt.py           # Prompt templates (mở rộng: route + multi-query gộp)
│   ├── NongTriConservation.py     # RAG chain (từ template)
│   ├── formatdocs.py              # Document formatting (từ template)
│   ├── safety.py                  # Lớp an toàn (THÊM MỚI)
│   ├── build_index.py             # Rebuild ChromaDB từ data/*.json (THÊM MỚI)
│   ├── tests/safety/              # Test lớp an toàn (THÊM MỚI)
│   ├── eval/questions.json        # Bộ 20 câu hỏi đánh giá (THÊM MỚI)
│   └── data/
│       ├── nong_nghiep.json       # Thay thế data cũ
│       ├── lam_nghiep.json        # THÊM MỚI
│       └── stem.json              # THÊM MỚI
├── frontend/
│   └── index.html                 # UI Deep Chat: chọn vai trò, gợi ý, voice, nguồn, cảnh báo, TTS (THAY MỚI)
├── .env                           # API keys (Gemini)
├── requirements.txt
└── README.md
```

---

## 8. Chỉ số đo lường thành công (KPI)

| Chỉ số | Mục tiêu MVP |
|---|---|
| Chat phản hồi thành công (HTTP 200) | ≥ 95% |
| Thời gian phản hồi p95 | < 6 giây (MVP) |
| **Trả lời đúng trên bộ 20 câu hỏi đánh giá** | ≥ 16/20 (80%) |
| **Câu trả lời có trích ít nhất 1 nguồn đúng** | ≥ 90% |
| Câu hỏi về thuốc BVTV cấm bị chặn | 100% |
| Voice nhận dạng được câu giọng chuẩn trên Chrome Android | Có |
| Mọi câu trả lời có khung cảnh báo | 100% |
| Kịch bản demo S-1..S-6 (`quickstart.md`) chạy qua | 6/6 |

---

## 9. Rủi ro & Giải pháp

| Rủi ro | Mức độ | Giải pháp |
|---|---|---|
| Hết thời gian 2 giờ | Cao | Ưu tiên P0, bỏ qua P1/P2 |
| API key Gemini lỗi/hết quota | Cao | Chuẩn bị key dự phòng, mock data |
| Template không chạy được do dependencies | Trung bình | Cài đặt theo README, dùng Docker nếu cần |
| Voice không hoạt động trên browser | Trung bình | Fallback sang chat text |
| Dữ liệu thiếu chính xác | **Cao** | Soạn seed trước (§6.0), bắt buộc `source` + `confidence`, gắn cảnh báo "tham khảo chuyên gia" |
| Model embedding hết RAM trên Render free | Cao | Build index ở local; server ≥ 1GB RAM hoặc dùng Gemini embedding API |
| Render free ngủ khi rảnh, demo bị chậm khoảng 50s | Trung bình | Ping `/health` trước demo; dự phòng `cloudflared` tunnel |
| Voice nhận kém phương ngữ miền Trung | Trung bình | Câu hỏi gợi ý + nhập text; F-14 ở Phase 2 |
| Thu thập dữ liệu người dưới 18 tuổi | Trung bình | Không đăng nhập, không lưu PII, có thông báo quyền riêng tư trên UI |
| License template không cho phép dùng lại | Thấp | Kiểm tra trước (§6.0) |

---

## 10. Mô hình doanh thu (dự kiến)

| Giai đoạn | Nguồn thu |
|---|---|
| Năm 1 | Miễn phí hoàn toàn (phổ biến + tác động xã hội) |
| Năm 2 | Gói premium cho trường học, hợp tác xã |
| Năm 3 | Hợp tác vật tư nông nghiệp sạch, thiết bị STEM; API cho đối tác |

---

## 11. Phụ lục

### 11.1. Thông tin template Nông Trí AI
- **Repo**: https://github.com/DieppDiepp/NongTriAI
- **Giải thưởng**: Á Quân cuộc thi Web3 & AI Ideathon
- **Website demo**: https://nongtrichat.netlify.app/
- **Tác giả**: Lương Đắc Nguyên và team (UIT)

### 11.2. Hạn chế của template
- **Vector store tự động bị bảo mật**: Cần liên hệ tác giả để sử dụng phân đoạn tạo vector store tự động
- **Data giới hạn**: Chỉ có 3 loại cây trồng (cà phê, hồ tiêu, sầu riêng) — cần thay thế hoàn toàn
- **Không có voice**: Giải quyết bằng Deep Chat (`speechToText`)
- **Không có lớp an toàn**: Cần thêm cảnh báo chuyên gia
- **Tên file trong template**: entrypoint là `FastApiDev.py` và `main_processing.py` (không phải `main.py` / `test_gemini.py` như bản PRD 2.0)

### 11.3. Ghi chú
- MVP tập trung vào P0, các tính năng P1/P2 sẽ phát triển sau khi hoàn thành 2 giờ build.
- Template là prototype đạt giải ideathon: luồng RAG đã được chứng minh, nhưng vẫn cần tự đánh giá chất lượng bằng bộ câu hỏi ở §6.0 trước khi đưa cho người dùng thật.

### 11.4. Thay đổi so với v2.0
- F-05: người dùng tự chọn vai trò thay vì hệ thống đoán.
- F-07 / F-02: đổi UI sang Deep Chat; voice có sẵn, bỏ `voice.js`.
- Thêm F-13 (Zalo), F-14 (STT phương ngữ), F-15 (Next.js app).
- Yêu cầu phi chức năng: tách mục tiêu MVP và Phase 2 cho hiệu năng, tải, uptime; thêm Nghị định 13/2023.
- Thêm §6.0 chuẩn bị dữ liệu, bộ câu hỏi đánh giá, KPI chất lượng câu trả lời.
- Sửa cấu trúc thư mục theo tên file thật của template.

---

**Hết PRD**