# PRD — Hệ thống AI Chatbot Nông - Lâm nghiệp & Hệ sinh thái học tập STEM (Dựa trên template Nông Trí AI)

**Phiên bản:** 2.0
**Ngày tạo:** 2026
**Thời gian build mục tiêu:** 2 giờ (MVP)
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
| F-02 | Chat giọng nói | Nhận diện giọng nói tiếng Việt → text → phản hồi | P0 | ❌ Cần thêm (Web Speech API) |
| F-03 | CSDL nông-lâm nghiệp | Kho tri thức cây trồng, vật nuôi, lâm nghiệp | P0 | ✅ Có sẵn (cần thay data) |
| F-04 | CSDL STEM | Bài học, thí nghiệm, dự án STEM gắn nông nghiệp | P0 | ❌ Cần thêm |
| F-05 | Phân loại ngữ cảnh | Tự nhận diện người dùng để trả lời phù hợp | P0 | ⚠️ Có routing prompt, cần mở rộng |
| F-06 | Cảnh báo an toàn | Đính kèm khuyến nghị tham vấn chuyên gia | P0 | ❌ Cần thêm |
| F-07 | Giao diện tối giản | UI đơn giản, dễ dùng trên điện thoại | P0 | ✅ Có sẵn (demo web) |

### 3.2. Tính năng mở rộng (Phase 2 — sau 2 giờ)

| ID | Tính năng | Mô tả | Ưu tiên |
|---|---|---|---|
| F-08 | Lịch thời vụ thông minh | Nhắc nhở theo mùa vụ, thời tiết | P1 |
| F-09 | Nhận diện hình ảnh bệnh cây | Upload ảnh → chẩn đoán sơ bộ | P1 |
| F-10 | Dashboard giáo viên | Quản lý lớp, giao bài, theo dõi | P1 |
| F-11 | API cho đối tác | Tích hợp app bên thứ ba | P2 |
| F-12 | Đa ngôn ngữ | Tiếng Anh cho học sinh STEM | P2 |

### 3.3. Tính năng quản trị

| ID | Tính năng | Mô tả |
|---|---|---|
| A-01 | Quản lý nội dung | Thêm/sửa/xóa tri thức nông-lâm, bài học STEM |
| A-02 | Kiểm duyệt nguồn | Gắn nhãn nguồn gốc, độ tin cậy |
| A-03 | Thống kê | Số lượt hỏi, chủ đề phổ biến |
| A-04 | Log & audit | Lưu lịch sử hội thoại (ẩn danh) |

---

## 4. Yêu cầu phi chức năng

| Loại | Yêu cầu |
|---|---|
| **Hiệu năng** | Phản hồi < 3 giây; chịu tải 1.000 người dùng đồng thời |
| **Khả dụng** | Uptime ≥ 99%; hoạt động trên 3G/4G/WiFi |
| **Bảo mật** | Mã hóa dữ liệu; không lưu thông tin cá nhân nhạy cảm |
| **Khả năng mở rộng** | Kiến trúc modular, dễ thêm module mới |
| **Ngôn ngữ** | Tiếng Việt là chính; hỗ trợ phương ngữ miền Trung |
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
| **Frontend** | HTML/CSS/JS hoặc React | Có thể dùng demo web có sẵn |
| **Voice** | Web Speech API | Thêm vào frontend |

### 5.3. Điểm tối ưu kế thừa từ Nông Trí AI

1. **Embedding Tiếng Việt**: Sử dụng mô hình chuẩn cho tiếng Việt (`VietnameseEmbedding.py`)
2. **Route Prompt**: Phân loại câu hỏi tự động để truy vấn CSDL phù hợp (`NongtriPrompt.py`)
3. **RAG Chain Linh Hoạt**: Pipeline từ truy vấn đến tổng hợp nội dung (`test_gemini.py`, `NongTriConservation.py`)
4. **Multi-queries**: Sinh 3 phiên bản câu hỏi, trích xuất 15 kết quả gần nhất với k=5
5. **Structured LLMs Response**: Quy định nghiêm ngặt về nguồn trích dẫn và ngôn ngữ trả lời

---

## 6. Lộ trình build trong 2 giờ (sử dụng template)

| Thời gian | Công việc | Kết quả |
|---|---|---|
| 0:00–0:10 | Clone Nông Trí AI, cài đặt dependencies | Repo sẵn sàng |
| 0:10–0:20 | Chạy thử template, hiểu cấu trúc code | Nắm được luồng RAG |
| 0:20–0:40 | Thay thế data cà phê/sầu riêng/hồ tiêu bằng data nông-lâm Quảng Trị + STEM | CSDL mới |
| 0:40–1:00 | Mở rộng routing prompt để phân loại người dùng (học sinh/nông dân) | F-05 hoạt động |
| 1:00–1:20 | Thêm lớp cảnh báo an toàn vào output pipeline | F-06 hoạt động |
| 1:20–1:35 | Thêm Web Speech API vào frontend cho voice | F-02 hoạt động |
| 1:35–1:50 | Test end-to-end, fix bug | Demo hoàn chỉnh |
| 1:50–2:00 | Deploy (Render/Vercel), viết README | Sản phẩm MVP |

---

## 7. Cấu trúc thư mục dựa trên Nông Trí AI

```
ai-chatbot-nong-lam/
├── backend/
│   ├── main.py                    # FastAPI app (từ template)
│   ├── VietnameseEmbedding.py     # Embedding tiếng Việt (từ template)
│   ├── NongtriPrompt.py           # Prompt templates (mở rộng)
│   ├── test_gemini.py             # RAG chain (từ template)
│   ├── NongTriConservation.py     # Conversation logic (từ template)
│   ├── formatdocs.py              # Document formatting (từ template)
│   ├── safety.py                  # Lớp an toàn (THÊM MỚI)
│   └── data/
│       ├── nong_nghiep.json       # Thay thế data cũ
│       ├── lam_nghiep.json        # THÊM MỚI
│       └── stem.json              # THÊM MỚI
├── frontend/
│   ├── index.html                 # Từ demo web
│   ├── style.css
│   ├── app.js                     # Chat logic
│   └── voice.js                   # Web Speech API (THÊM MỚI)
├── .env                           # API keys (Gemini)
├── requirements.txt
└── README.md
```

---

## 8. Chỉ số đo lường thành công (KPI)

| Chỉ số | Mục tiêu MVP |
|---|---|
| Chat phản hồi thành công | ≥ 95% |
| Thời gian phản hồi TB | < 3 giây |
| Voice recognition hoạt động | Có |
| Cảnh báo an toàn hiển thị | Có |
| Demo chạy không lỗi | 100% |

---

## 9. Rủi ro & Giải pháp

| Rủi ro | Mức độ | Giải pháp |
|---|---|---|
| Hết thời gian 2 giờ | Cao | Ưu tiên P0, bỏ qua P1/P2 |
| API key Gemini lỗi/hết quota | Cao | Chuẩn bị key dự phòng, mock data |
| Template không chạy được do dependencies | Trung bình | Cài đặt theo README, dùng Docker nếu cần |
| Voice không hoạt động trên browser | Trung bình | Fallback sang chat text |
| Dữ liệu thiếu chính xác | Trung bình | Gắn cảnh báo "tham khảo chuyên gia" |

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
- **Không có voice**: Cần thêm Web Speech API vào frontend
- **Không có lớp an toàn**: Cần thêm cảnh báo chuyên gia

### 11.3. Ghi chú
- MVP tập trung vào P0, các tính năng P1/P2 sẽ phát triển sau khi hoàn thành 2 giờ build.
- Template đã đạt giải thưởng cấp quốc gia, đảm bảo chất lượng kiến trúc và tính thực tiễn cao.

---

**Hết PRD**