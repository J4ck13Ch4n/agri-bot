# Thiết Kế Chi Tiết: Nâng Cấp Giao Diện Cổng Thông Tin Nông Nghiệp AI Quảng Trị Theo Mẫu Readdy.ai

- **Ngày tạo:** 2026-10-08
- **Trạng thái:** Chờ phê duyệt (Pending Approval)
- **Mục tiêu:** Chuyển đổi giao diện hiện tại của dự án thành Cổng thông tin & Trợ lý Nông nghiệp AI Quảng Trị toàn diện dựa trên bản thiết kế Readdy.ai (`https://readdy.cc/preview/13613d35-a589-462b-875f-6faaaa1ba0d0/14613862/`).

---

## 1. Kiến Trúc & Công Nghệ (Tech Stack)

1. **Frontend:**
   - **Framework:** React 19 + TypeScript + Vite.
   - **Styling:** Cài đặt `@tailwindcss/vite` (Tailwind CSS v4) kết hợp hệ thống màu semantic của Readdy:
     - `primary`: tông xanh nông nghiệp (`#2f6b3a`, `primary-50` đến `primary-950`).
     - `secondary`: xanh ngọc / lá mạ.
     - `background` & `foreground`: tông kem sáng tự nhiên.
     - Phông chữ: `Be Vietnam Pro`, `Lexend`.
   - **Icon:** RemixIcon (`remixicon/4.5.0`) qua CDN và FontAwesome để tương thích hoàn toàn icon Readdy.
   - **Điều hướng (Routing):** Hash router phía client (`#/`, `#/tro-ly-ai`, `#/cay-trong`, `#/sau-benh`, `#/thoi-tiet`, `#/kien-thuc`, `#/nhan-dien-anh`, `#/dang-nhap`), bảo đảm tương thích 100% môi trường triển khai tĩnh Vercel (`public/`) và không đè các route API backend.

2. **Backend Tương Thích (FastAPI & Serverless):**
   - Giữ nguyên toàn bộ logic backend FastAPI:
     - `/chat`: Retrieval TF-IDF từ 30 tài liệu nông lâm Quảng Trị, LLM `gpt-4o-mini`, an toàn BVTV và 4 phong cách vai trò (Nông dân, Khuyến nông, Học sinh STEM, Lâm nghiệp).
     - `/tts`: Tạo giọng đọc tiếng Việt cho nút Nghe.
     - `/auth/login`, `/auth/me`: Xác thực theo mã truy cập nhóm (`ACCESS_CODES`).
     - `/health`, `/stats`: Kiểm tra trạng thái và thống kê.

---

## 2. Cấu Trúc Thư Mục & Phân Hệ Frontend

```
frontend/src/
  ├── components/
  │   ├── Layout.tsx             # Navbar sticky + Footer đồng bộ Readdy
  │   ├── Navbar.tsx             # Menu chính, logo Quảng Trị, mobile drawer, nút đăng nhập
  │   ├── Footer.tsx             # Thông tin liên hệ, khu vực phục vụ Quảng Trị, disclaimer
  │   ├── Chat.tsx               # Khung chat trợ lý AI (tích hợp hiện tại)
  │   ├── AnswerCard.tsx         # Thẻ hiển thị câu trả lời AI + nguồn + nghe TTS
  │   ├── Composer.tsx           # Thanh nhập câu hỏi + nút Nói (Speech-to-Text)
  │   ├── RolePicker.tsx         # Bộ chọn 4 vai trò
  │   ├── LoginModal.tsx         # Modal nhập mã truy cập nhóm
  │   └── ImageUploader.tsx      # Bộ tải/chụp ảnh lá cây cho Nhận diện ảnh
  ├── pages/
  │   ├── HomePage.tsx           # Trang chủ với 8 khối giao diện chuẩn Readdy
  │   ├── AIAssistantPage.tsx    # Trang Trợ lý AI (tích hợp toàn bộ Chatbot)
  │   ├── CropsPage.tsx          # Thư viện cây trồng Quảng Trị + bộ lọc & popup
  │   ├── PestsPage.tsx          # Tra cứu sâu bệnh theo cây trồng & triệu chứng
  │   ├── WeatherPage.tsx        # Thời tiết Quảng Trị 5 ngày & việc cần làm
  │   ├── KnowledgePage.tsx      # Kho kiến thức canh tác 6 nhóm chuyên đề
  │   └── ImageRecognitionPage.tsx # Phân tích ảnh lá cây & gợi ý xử lý
  ├── data/
  │   ├── cropsData.ts           # Dữ liệu cây trồng Quảng Trị (Lúa, Tiêu, Cà phê, Cao su, Sắn...)
  │   ├── pestsData.ts           # Dữ liệu sâu bệnh & biện pháp phòng trừ an toàn
  │   ├── weatherData.ts         # Dữ liệu thời tiết Đông Hà & huyện thị Quảng Trị
  │   └── knowledgeData.ts       # Bài viết 6 nhóm kỹ thuật canh tác
  ├── api.ts                     # API client gọi FastAPI (/chat, /tts, /auth)
  ├── storage.ts                 # Lưu token auth & vai trò
  ├── roles.ts                   # Dữ liệu 4 vai trò & câu hỏi gợi ý
  ├── App.tsx                    # Điều hướng Router & quản trị trạng thái toàn cục
  └── main.tsx                   # Entry point React
```

---

## 3. Chi Tiết Các Màn Hình & Thành Phần

### 3.1. Trang Chủ (`HomePage.tsx`)
Bao gồm 8 khối tuần tự theo Readdy:
1. **Hero Section:** Tiêu đề "Nông Nghiệp AI Quảng Trị - Trợ lý AI nông nghiệp cho Quảng Trị", khẩu hiệu hành động, 2 nút CTA ("Hỏi trợ lý AI" chuyển sang `#/tro-ly-ai`, "Chụp ảnh lá, cây" chuyển sang `#/nhan-dien-anh`), 3 chỉ số nổi bật (Cây trồng chủ lực, Trợ lý AI sẵn sàng, Tiếng Việt dễ hiểu), ảnh đồng quê Quảng Trị.
2. **9 Chức năng chính:** Grid 9 thẻ tiện ích (Trợ lý AI, Nhận diện ảnh, Thư viện cây trồng, Thời tiết, Tra cứu sâu bệnh, Kho kiến thức, Tài khoản, Trang quản trị, Khám phá).
3. **Thư viện cây trồng:** Trưng bày các cây chủ lực tại Quảng Trị (Lúa hữu cơ, Hồ tiêu Vĩnh Linh, Cà phê Khe Sanh, Cao su Cam Lộ, Sắn nguyên liệu, Rau màu...), hỗ trợ bấm xem chi tiết.
4. **Trí tuệ nhân tạo:** Khối giới thiệu 2 phương thức tương tác (Hỏi đáp bằng lời & Gửi ảnh phân tích).
5. **Thời tiết Quảng Trị hôm nay:** Thẻ dự báo thời tiết Đông Hà, nhiệt độ, độ ẩm, gió, dự báo 5 ngày kèm 3 gợi ý công việc đồng áng cụ thể theo thời tiết.
6. **Tra cứu sâu bệnh:** Thanh lọc nhanh theo triệu chứng phổ biến (Lá vàng, Đốm nâu, Héo rũ, Thối rễ, Sâu ăn lá, Quả sần) và cây trồng, hiển thị biện pháp phòng trừ sinh học.
7. **Kho kiến thức:** 6 nhóm chuyên đề (Kỹ thuật trồng, Kỹ thuật chăm sóc, Thu hoạch, Bảo quản, Phòng trừ sâu bệnh, Canh tác bền vững).
8. **CTA Đồng hành:** Lời kêu gọi đăng nhập theo dõi mùa vụ, nút Đăng nhập và Khám phá.

### 3.2. Phân Hệ Trợ Lý AI (`AIAssistantPage.tsx`)
- Tích hợp trọn vẹn Chatbot hiện tại:
  - Chọn 4 vai trò: Nông dân thực tế, Cán bộ khuyến nông, Học sinh STEM, Quản lý lâm nghiệp.
  - Lịch sử câu hỏi - trả lời tương tác.
  - Hỗ trợ giọng nói: Nhận dạng giọng nói (Nói) và tổng hợp tiếng nói tiếng Việt từ server FastAPI qua `/tts` (Nghe).
  - Trích dẫn nguồn tài liệu hạt nhân với độ tin cậy.
  - Cảnh báo an toàn đối với hóa chất BVTV cấm theo chuẩn luật định.

### 3.3. Các Phân Hệ Dữ Liệu Tương Tác
- **Nhận diện ảnh (`ImageRecognitionPage.tsx`):** Cho phép kéo thả / tải ảnh hoặc chụp camera lá cây, phân tích các đặc trưng (đốm mắt cua, rầy nâu, thán thư...) và chuyển tiếp triệu chứng sang Trợ lý AI để giải đáp sâu hơn.
- **Thư viện cây trồng (`CropsPage.tsx`):** Danh mục tìm kiếm, lọc theo nhóm cây (lương thực, công nghiệp, ăn quả, rau màu), xem kỹ thuật làm đất, bón phân, tưới tiêu và thu hoạch.
- **Tra cứu sâu bệnh (`PestsPage.tsx`):** Tìm kiếm theo tên sâu bệnh hoặc triệu chứng thực địa, xem hình ảnh nhận dạng và biện pháp sinh học phòng ngừa.
- **Thông tin thời tiết (`WeatherPage.tsx`):** Bảng chi tiết nhiệt độ, độ ẩm, lượng mưa tại các địa bàn (Đông Hà, Vĩnh Linh, Hướng Hóa, Gio Linh...) cùng khuyến cáo mùa vụ nông nghiệp.
- **Kho kiến thức (`KnowledgePage.tsx`):** 6 nhóm chuyên đề canh tác với danh sách bài viết chi tiết, dễ đọc cho nông dân.

---

## 4. Quá Trình Kiểm Thử & Tự Đánh Giá (Verification)

1. **Build & Typecheck:**
   - `npm run typecheck` không có lỗi TypeScript.
   - `npm run build` tạo bundle sạch trong `public/`.
2. **Kiểm thử giao diện:**
   - Điều hướng hoạt động trơn tru giữa tất cả các trang (`/`, `/tro-ly-ai`, `/cay-trong`, v.v.).
   - Header, Footer hiển thị chuẩn responsive trên cả điện thoại (375px) và desktop.
   - Chatbot gửi nhận câu hỏi thành công tới FastAPI backend, nút TTS và nhận diện giọng nói hoạt động bình thường.
3. **Triển khai:**
   - Commit bundle trong `public/` để tương thích Vercel.
