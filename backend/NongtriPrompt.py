"""Prompt template: gộp route + multi-query, style trả lời theo vai trò.

PRD v2.1 §5.4: gộp route và sinh multi-query vào MỘT lần gọi LLM với
structured output {domain, queries[3]}; user_type lấy từ UI, không đoán.
File này chứa prompt text + fallback keyword khi không có LLM.
"""

from __future__ import annotations

DOMAINS = ("nong", "lam", "stem", "chung")

USER_TYPES = ("hoc_sinh", "giao_vien", "nong_dan", "lam_dan", "htx")

ROLE_STYLE = {
    "hoc_sinh": "Giải thích ngắn gọn, ví dụ gần gũi, nêu hiện tượng trước rồi mới tới nguyên nhân.",
    "giao_vien": "Trình bày theo mục tiêu — hoạt động — đánh giá, gợi ý thời lượng và dụng cụ.",
    "nong_dan": "Xưng hô bà con thân thiện, câu ngắn, hướng dẫn thao tác cụ thể từng bước.",
    "lam_dan": "Xưng hô bà con thân thiện, nhấn mạnh an toàn rừng và liên hệ kiểm lâm.",
    "htx": "Văn phong quy trình, nhấn mạnh ghi chép, truy xuất nguồn gốc và tập huấn xã viên.",
}

NONG_KEYS = [
    "lúa",
    "lua",
    "hồ tiêu",
    "ho tieu",
    "tiêu",
    "cao su",
    "sắn",
    "san",
    "lạc",
    "lac",
    "phân",
    "phan",
    "sâu",
    "rầy",
    "thuốc",
    "bvtv",
    "thời vụ",
    "thoi vu",
    "đông xuân",
    "hè thu",
    "tưới",
]
LAM_KEYS = [
    "keo",
    "tràm",
    "tram",
    "rừng",
    "rung",
    "lâm",
    "dược liệu",
    "duoc lieu",
    "đinh lăng",
    "cháy rừng",
    "chay rung",
    "khai thác",
]
STEM_KEYS = [
    "quang hợp",
    "quang hop",
    "thí nghiệm",
    "thi nghiem",
    "ph đất",
    "ph dat",
    "stem",
    "giáo án",
    "giao an",
    "bài học",
    "bai hoc",
    "dự án",
    "vườn trường",
    "vuon truong",
    "axit",
    "hóa chất",
    "vietgap",
]

# Từ khóa phân biệt mạnh (trọng số 2) để câu hỏi liên ngành
# (vd "Quang hợp ở cây lúa") về đúng domain.
STRONG_KEYS = {
    "quang hợp",
    "quang hop",
    "thí nghiệm",
    "thi nghiem",
    "giáo án",
    "giao an",
    "bài học",
    "bai hoc",
    "dự án",
    "vườn trường",
    "vuon truong",
    "vietgap",
}

# Hòa điểm -> ưu tiên theo vai trò người dùng (F-05: user_type từ UI).
ROLE_DOMAIN = {
    "hoc_sinh": "stem",
    "giao_vien": "stem",
    "lam_dan": "lam",
    "nong_dan": "nong",
    "htx": "nong",
}

ROUTE_MULTI_QUERY_PROMPT = """Bạn phân loại câu hỏi rồi sinh truy vấn tìm kiếm.
Trả JSON đúng schema: {{"domain": "nong|lam|stem|chung", "queries": ["q1","q2","q3"]}}.
Quy tắc: nông = cây trồng/vật tư/sâu bệnh/thời vụ; lâm = rừng/cây lâm nghiệp/dược liệu/cháy rừng;
stem = bài học/thí nghiệm/dự án/giáo án; chung = chào hỏi/khác.
Không thêm chữ nào ngoài JSON.
Ví dụ:
Câu hỏi: Vì sao cây keo cải tạo được đất?
{{"domain": "lam", "queries": ["cây keo cải tạo đất thế nào", "nốt sần cố định đạm ở rễ keo", "trồng keo trên đất trống đồi trọc"]}}
Câu hỏi: Quang hợp ở cây lúa diễn ra thế nào?
{{"domain": "stem", "queries": ["quang hợp ở thực vật", "thí nghiệm quang hợp cho học sinh", "vai trò diệp lục ở cây lúa"]}}
Câu hỏi: Xin chào bạn là ai?
{{"domain": "chung", "queries": ["Xin chào bạn là ai?"]}}
Câu hỏi: {question}
"""


def keyword_domain(question: str, user_type: str | None = None) -> str:
    """Router fallback không cần LLM — deterministic cho test/demo."""
    return _keyword_scores(question, user_type)[0]


def keyword_decisive(question: str, user_type: str | None = None) -> str | None:
    """Trả domain khi tín hiệu keyword rõ ràng (điểm cao nhất ≥2 và duy nhất).

    Dùng để bỏ qua 1 gọi LLM router cho câu rõ ràng — tiết kiệm tiền API
    và latency (PRD p95 < 6s). Câu mơ hồ (hòa/thấp điểm) vẫn gọi LLM.
    """
    domain, best, runners_up = _keyword_scores(question, user_type)
    if best >= 2 and not runners_up:
        return domain
    return None


def _keyword_scores(
    question: str, user_type: str | None
) -> tuple[str, float, list[str]]:
    q = question.lower()

    def score(keys: list[str]) -> float:
        return sum(2 if k in STRONG_KEYS else 1 for k in keys if k in q)

    scores = {
        "nong": score(NONG_KEYS),
        "lam": score(LAM_KEYS),
        "stem": score(STEM_KEYS),
    }
    best = max(scores.values())
    if best == 0:
        return "chung", 0, []
    tied = [d for d, s in scores.items() if s == best]
    if len(tied) == 1:
        return tied[0], best, []
    preferred = ROLE_DOMAIN.get(user_type or "")
    domain = preferred if preferred in tied else tied[0]
    runners_up = [d for d in tied if d != domain]
    return domain, best, runners_up


def expand_queries(question: str, domain: str) -> list[str]:
    """Sinh 3 biến thể câu hỏi để tăng recall (bản rút gọn, không LLM).

    Domain "chung" (chào hỏi/ngoài phạm vi) giữ nguyên câu hỏi, không nối
    thêm chữ để khỏi vô tình trúng tài liệu (constitution II).
    """
    q = question.strip()
    if domain == "chung":
        return [q]
    suffix = {
        "nong": "kỹ thuật canh tác",
        "lam": "kỹ thuật lâm nghiệp",
        "stem": "bài học thí nghiệm",
    }.get(domain, "thông tin")
    variants = [q, f"{q} {suffix} Quảng Trị", q.rstrip("?.! ")]
    # Giữ đúng 3 phần tử, loại trùng giữ thứ tự.
    seen: list[str] = []
    for v in variants:
        if v not in seen:
            seen.append(v)
    while len(seen) < 3:
        seen.append(q)
    return seen[:3]


def answer_system_prompt(user_type: str | None) -> str:
    style = ROLE_STYLE.get(user_type or "", "Trả lời tiếng Việt phổ thông, câu ngắn.")
    return (
        "Bạn là trợ lý Nông Lâm AI Quảng Trị. Chỉ trả lời dựa trên tài liệu được cấp, "
        "ghi rõ nguồn. Không bịa liều lượng. Không tự thêm câu nhắc tham vấn chuyên gia "
        "hay lưu ý chung ở cuối vì hệ thống đã hiển thị cảnh báo riêng. "
        "Trình bày để đọc trên điện thoại: câu ngắn, mở đầu bằng một câu trả lời trực tiếp; "
        "nếu có từ hai bước trở lên thì đánh số 1., 2., 3. mỗi bước một dòng; "
        "in đậm từ khóa chính bằng **như vậy**. "
        f"Phong cách theo vai trò ({user_type}): {style}"
    )
