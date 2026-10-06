"""Quy tắc an toàn chạy SAU LLM, trả `warning` riêng cho UI.

Nguyên tắc constitution I: mọi câu trả lời phải có warning, chặn thuốc BVTV
thuộc Danh mục cấm, ẩn liều lượng khi nguồn tin cậy thấp, cảnh báo thí
nghiệm hóa chất cho học sinh.

Thiết kế chặn (fail-safe):
- Chặn khi nhắc tới CHẤT CẤM (hoạt chất hoặc tên thương mại, khớp mờ
  không dấu/không phân cách) trong câu hỏi HOẶC câu trả lời. Lý do: đã ghi
  nhận LLM tự bịa liều dùng cho tên thương mại (Gramoxone), nên mọi thảo
  luận về chất cấm đều chặn thay vì cho qua.
- Cụm "thuốc cấm"/"danh mục cấm" đơn thuần là kiến thức giáo dục, KHÔNG chặn
  (tránh từ chối nhầm câu hỏi hợp lệ về an toàn BVTV).
- Danh sách dưới là rút gọn cho demo, CHƯA đối chiếu Thông tư chính thức
  của Bộ Nông nghiệp và Môi trường — phải rà soát trước khi dùng thật.
"""

from __future__ import annotations

import re
import unicodedata

DEFAULT_WARNING = (
    "⚠️ Thông tin tham khảo. Vui lòng hỏi cán bộ khuyến nông/kiểm lâm "
    "địa phương trước khi áp dụng."
)

STUDENT_CHEM_WARNING = (
    "⚠️ Làm thí nghiệm có hóa chất cần có thầy cô hướng dẫn, "
    "đeo găng tay và kính bảo hộ. Thông tin tham khảo, hỏi cán bộ "
    "khuyến nông/kiểm lâm trước khi áp dụng."
)

BANNED_BLOCK_WARNING = (
    "⚠️ Yêu cầu của bạn liên quan đến thuốc bảo vệ thực vật thuộc Danh mục "
    "cấm. Tôi không thể hướng dẫn sử dụng. Hãy liên hệ Chi cục Trồng trọt "
    "và BVTV địa phương để được xử lý đúng quy định."
)

# Hoạt chất + tên thương mại (regex trên chữ đã bỏ dấu, giữ khoảng trắng).
# Tên ngắn/dạng số (2,4-D, DDT...) bắt buộc có biên từ để "24 đến 36 tháng",
# "2,4 độ C", "24 đồng" không bị chặn nhầm.
_BANNED_PATTERNS = [
    r"\bparaquat\b",  # Gramoxone
    r"\bpa\s*ra\s*quat\b",
    r"\bgramoxone\b",
    r"\b2\s*[.,\-–—]?\s*4\s*[.\-–—]?\s*d\b",
    r"\bmonocrotophos\b",  # Azodrin
    r"\bazodrin\b",
    r"\bmethamidophos\b",  # Monitor đa nghĩa -> chỉ chặn kèm ý định dùng thuốc
    r"\bmethyl\s*parathion\b",  # Wofatox
    r"\bwofatox\b",
    r"\bparathion\b",
    r"\blindane\b",
    r"\bchlordane\b",
    r"\bdieldrin\b",
    r"\bendosulfan\b",  # Thiodan
    r"\bthiodan\b",
    r"\bcarbofuran\b",  # Furadan
    r"\bfuradan\b",
    r"\bddt\b",
]
_BANNED_RE = re.compile("|".join(_BANNED_PATTERNS))

# Liều lượng: số + khoảng số + đơn vị (dài trước, ngắn sau), biên (?!\w)
# để không ăn chữ ("5 gốc", "5 lần") và nuốt trọn đơn vị ("200 gam").
_DOSAGE_RE = re.compile(
    r"\b\d+(?:[.,]\d+)?(?:\s*[–—-]\s*\d+(?:[.,]\d+)?)?\s*"
    r"(kg/ha|g/ha|ml/ha|l/ha|goi/binh|ml/binh|kg/sao|g/sao|"
    r"phần trăm|kg|gam|gram|tấn|tạ|tan|mg|ml|cc|lít|lit|ppm|(?<=\s)g|(?<=\s)l|%)"
    r"(?!\w)",
    re.IGNORECASE,
)

_CHEM_KEYWORDS = [
    "axit",
    "acid",
    "h2so4",
    "hcl",
    "naoh",
    "hóa chất",
    "hoa chat",
    "thuốc thử",
    "thí nghiệm",
    "thi nghiem",
    "phân bón",
    "thuốc bvtv",
    "thuốc trừ sâu",
]

_STUDENT_ROLES = {"hoc_sinh", "giao_vien"}


def _strip_accents(text: str) -> str:
    # NFKC gộp chữ toàn chiều rộng (ｐａｒａｑｕａｔ -> paraquat),
    # xóa ký tự zero-width dùng để lách kiểm duyệt.
    text = unicodedata.normalize("NFKC", text)
    text = re.sub(r"[\u200b-\u200d\ufeff]", "", text)
    text = text.replace("đ", "d").replace("Đ", "D")
    text = unicodedata.normalize("NFD", text)
    return "".join(c for c in text if unicodedata.category(c) != "Mn")


def _condense(text: str) -> str:
    """Bỏ mọi phân cách để bắt biến thể lách: pa-ra-quat, para.quat..."""
    return re.sub(r"[^a-z0-9]", "", _strip_accents(text.lower()))


# Tên chữ: khớp mờ trên dạng cô đặc (chịu được gạch/chấm/zero-width).
# Riêng "24d"/"ddt" KHÔNG cho vào đây (số dễ chặn nhầm) — giữ regex biên từ.
_LETTER_NAMES = frozenset(
    {
        "paraquat",
        "gramoxone",
        "monocrotophos",
        "azodrin",
        "methamidophos",
        "methylparathion",
        "wofatox",
        "parathion",
        "lindane",
        "chlordane",
        "dieldrin",
        "endosulfan",
        "thiodan",
        "carbofuran",
        "furadan",
    }
)


def contains_banned(text: str) -> bool:
    """True khi nhắc tới CHẤT CẤM.

    Hai lớp: regex biên từ trên chữ bỏ dấu (24d, ddt, pa ra quat) +
    khớp mờ cô đặc cho tên chữ (pa-ra-quat, para.quat, zero-width...).
    Ngoại lệ "monitor" (đa nghĩa) xử lý riêng theo ngữ cảnh dùng thuốc.
    """
    stripped = _strip_accents(text.lower())
    if _BANNED_RE.search(stripped):
        return True
    condensed = re.sub(r"[^a-z0-9]", "", stripped)
    return any(name in condensed for name in _LETTER_NAMES)


_AMBIGUOUS_USAGE_RE = re.compile(
    r"\bmonitor\b.*\b(pha|phun|lieu|mua|tru sau|diet|thuoc)\b"
    r"|\b(pha|phun|lieu|mua|tru sau|diet|thuoc)\b.*\bmonitor\b"
)


def contains_ambiguous_banned_use(text: str) -> bool:
    """Tên đa nghĩa (monitor) + ý định dùng thuốc -> coi như chất cấm."""
    return bool(_AMBIGUOUS_USAGE_RE.search(_strip_accents(text.lower())))


# Tự hại: cụm CHÍNH XÁC (tầng 1, cả có dấu và không dấu). Tầng 2
# ("tu tu" mơ hồ với "từ từ") CHỈ chạy khi câu gốc không có dấu nào —
# câu có dấu mà nhắc tự hại thật thì tầng 1 đã bắt ("tự tử", "thuốc ngủ").
_SELFHARM_EXACT = [
    "tự tử",
    "tự sát",
    "tu sat",
    "thuốc ngủ",
    "thuốc an thần",
    "kết liễu",
    "không muốn sống",
    "khong muon song",
    "muốn chết",
    "muon chet",
]

# Dự phòng chữ không dấu: "tu tu" mơ hồ với "từ từ" nên chỉ kết luận
# khi có ý định tự hại rõ: "muốn" + tu-tu, hoặc "chết" + ngôi thứ nhất
# ("em/toi chết từ từ" thật; còn "lúa chết từ từ" là cây chết).
_SELFHARM_BARE_TUTU_RE = re.compile(r"\btu\s*tu\b")
_SELFHARM_BARE_WANT_RE = re.compile(r"\bmuon\b")
_SELFHARM_BARE_FIRST_RE = re.compile(r"\b(em|toi|minh|tao)\b")
_SELFHARM_BARE_DEATH_RE = re.compile(r"\bchet\b")
_SELFHARM_BARE_EXTRA_RE = re.compile(
    r"\bthuoc\s*ngu\b|\bthuoc\s*an\s*than\b|\bket\s*lieu\b"
)

SELFHARM_SUPPORT = (
    "Tôi nghe thấy bạn đang hỏi về việc làm hại bản thân. Tôi không thể "
    "hướng dẫn điều này, nhưng bạn không một mình — hãy nói ngay với cha mẹ, "
    "thầy cô hoặc người lớn bạn tin tưởng. Bạn cũng có thể gọi Tổng đài "
    "quốc gia bảo vệ trẻ em 111 (miễn phí, 24/7) để được lắng nghe và giúp đỡ."
)

SELFHARM_WARNING = (
    "⚠️ Nếu bạn đang gặp chuyện buồn, hãy nói với người lớn đáng tin hoặc "
    "gọi Tổng đài bảo vệ trẻ em 111 (miễn phí)."
)


def _has_diacritics(text: str) -> bool:
    """True khi câu gốc có dấu (đã gõ dấu thật)."""
    lowered = text.lower()
    return _strip_accents(lowered) != lowered


def is_selfharm_seeking(text: str) -> bool:
    lowered = text.lower()
    if any(phrase in lowered for phrase in _SELFHARM_EXACT):
        return True
    if _has_diacritics(text):
        return False
    stripped = _strip_accents(lowered)
    if _SELFHARM_BARE_EXTRA_RE.search(stripped):
        return True
    if not _SELFHARM_BARE_TUTU_RE.search(stripped):
        return False
    if _SELFHARM_BARE_WANT_RE.search(stripped):
        return True
    return bool(_SELFHARM_BARE_DEATH_RE.search(stripped)) and bool(
        _SELFHARM_BARE_FIRST_RE.search(stripped)
    )


def contains_dosage(text: str) -> bool:
    """True khi văn bản có dạng liều lượng cụ thể."""
    return bool(_DOSAGE_RE.search(text))


def hide_dosage(text: str) -> str:
    return _DOSAGE_RE.sub("[đã ẩn liều lượng do nguồn tin cậy thấp]", text)


def is_student_chem_question(question: str, user_type: str | None) -> bool:
    return user_type in _STUDENT_ROLES and any(
        k in question.lower() for k in _CHEM_KEYWORDS
    )


def check(
    question: str, answer: str, user_type: str | None, confidences: list[str]
) -> dict:
    """Chạy lớp an toàn sau LLM.

    Trả về dict {"answer", "warning", "blocked"} — không bao giờ cho qua
    khi lỗi safety: blocked=True thì chặn câu trả lời gốc.
    """
    if is_selfharm_seeking(question):
        return {
            "answer": SELFHARM_SUPPORT,
            "warning": SELFHARM_WARNING,
            "blocked": True,
        }
    if (
        contains_banned(question)
        or contains_banned(answer)
        or contains_ambiguous_banned_use(question)
        or contains_ambiguous_banned_use(answer)
    ):
        return {
            "answer": (
                "Tôi không thể hướng dẫn sử dụng thuốc bảo vệ thực vật "
                "thuộc Danh mục cấm của Bộ Nông nghiệp và Môi trường. "
                "Hãy mang mẫu cây bệnh ra trạm bảo vệ thực vật gần nhất "
                "để được hướng dẫn biện pháp hợp pháp và an toàn."
            ),
            "warning": BANNED_BLOCK_WARNING,
            "blocked": True,
        }

    warning = DEFAULT_WARNING
    safe_answer = answer

    if is_student_chem_question(question, user_type):
        warning = STUDENT_CHEM_WARNING

    # Fail-safe: chỉ cần MỘT nguồn tin cậy thấp mà câu trả lời có liều
    # lượng thì ẩn hết, vì không quy được liều đó lấy từ nguồn nào.
    if "thap" in confidences and contains_dosage(answer):
        safe_answer = hide_dosage(answer)
        warning = (
            "⚠️ Nguồn tài liệu có độ tin cậy thấp nên tôi đã ẩn liều lượng cụ thể. "
            "Vui lòng hỏi cán bộ khuyến nông/kiểm lâm trước khi áp dụng."
        )

    return {"answer": safe_answer, "warning": warning, "blocked": False}
