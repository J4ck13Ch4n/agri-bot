# Nông Lâm AI Constitution

> Hệ thống AI Chatbot Nông - Lâm nghiệp & học tập STEM Quảng Trị.
> Nguồn chân lý sản phẩm: `docs/PRD.md` v2.1. Template gốc: DieppDiepp/NongTriAI.

## Core Principles

### I. An toàn người dùng trước tiên (NON-NEGOTIABLE)
Mọi câu trả lời đi qua `safety.py` trước khi trả về UI. Câu trả lời luôn có trường
`warning` khuyến nghị tham vấn cán bộ khuyến nông / kiểm lâm. Không bao giờ hướng dẫn
dùng thuốc BVTV thuộc Danh mục cấm của Bộ NN&PTNT. Không đưa liều lượng cụ thể khi
nguồn có `confidence = thap`. Với học sinh, thí nghiệm có hóa chất phải kèm cảnh báo an toàn.

### II. Bám nguồn, không bịa (NON-NEGOTIABLE)
Câu trả lời chỉ dựa trên tài liệu truy xuất được từ CSDL và phải trả `sources[]`.
Không tìm thấy tài liệu phù hợp → nói rõ "chưa có thông tin" và hướng dẫn hỏi chuyên gia,
không để LLM tự trả lời bằng kiến thức chung. Mọi tài liệu seed bắt buộc có `source`,
`confidence`, `updated_at`.

### III. Output của LLM là dữ liệu
Output LLM được parse theo schema (structured output) và escape trước khi render HTML.
Nội dung người dùng nhập không được thay đổi system prompt, vai trò hay quy tắc an toàn.

### IV. Quyền riêng tư theo mặc định
Không tài khoản cá nhân: không thu thập họ tên, SĐT, email, vị trí chính xác. Truy cập được bảo vệ
bằng mã nhóm do quản trị cấp (trường, HTX, lớp) để chặn lạm dụng quota; mã không gắn với một người.
`session_id` là UUID ngẫu nhiên.
Log hội thoại ẩn danh, append-only. Tuân thủ Nghị định 13/2023/NĐ-CP, đặc biệt vì có người
dùng 11–18 tuổi. UI phải thông báo rằng voice qua trình duyệt được gửi tới bên thứ ba để nhận dạng.

### V. Dễ dùng cho người ít quen công nghệ
Mobile-first, chữ ≥ 17px, vùng chạm ≥ 48px, có câu hỏi gợi ý, voice vào và đọc to ra.
Lời văn phổ thông, câu ngắn. Mọi tính năng phụ (voice, TTS) lỗi thì tự fallback về text,
không chặn luồng chat.

### VI. Fail-safe và có thể demo
Hết quota LLM → `MOCK_MODE` hoặc nhà cung cấp dự phòng, trả 503 có thông điệp tiếng Việt.
Lỗi safety → chặn câu trả lời thay vì cho qua. Pin phiên bản dependencies;
`build_index.py` rebuild CSDL deterministic từ `backend/data/*.json`.

## Quality Gates

- `ruff format && ruff check backend`
- `pytest backend/tests` — trong đó `pytest backend/tests/safety` là **BLOCKING**
- Bộ câu hỏi đánh giá `backend/eval/questions.json`: ≥ 80% trả lời đúng, ≥ 90% có nguồn đúng
- Thay đổi prompt hoặc `safety.py` ⇒ phải thêm/cập nhật test trong `backend/tests/safety/`
  và chạy lại bộ đánh giá

## Governance

- Không commit secret (`.env` nằm trong `.gitignore`, key đặt trên dashboard hosting).
- Thay đổi dữ liệu seed phải giữ nguyên nhãn nguồn và độ tin cậy; tài liệu không rõ nguồn không được nạp.
- Spec-Kit: mỗi feature có thư mục `specs/<NNN-tên>/` gồm spec, plan, tasks; constitution là cổng kiểm tra cho plan.
- Sửa constitution phải tăng phiên bản theo SemVer (MAJOR: bỏ/sửa nguyên tắc không tương thích;
  MINOR: thêm nguyên tắc mới; PATCH: diễn đạt lại) và ghi lý do. Bản nhầm dự án cũ lưu tại
  `.specify/memory/constitution.sentinel.bak.md` chỉ để đối chiếu, không có hiệu lực.

**Version**: 1.1.0 | **Ratified**: 2026-10-06 | **Last Amended**: 2026-10-07

### Lịch sử sửa
- 1.1.0 (2026-10-07), MINOR: nguyên tắc IV từ "Không đăng nhập" thành "Không tài khoản cá nhân",
  cho phép đăng nhập bằng mã nhóm. Lý do: API công khai bị rủi ro bị gọi hết quota; mã nhóm
  không thu thập thông tin cá nhân nên mục tiêu riêng tư của nguyên tắc IV giữ nguyên.
- 1.0.0 (2026-10-06): bản đầu.
