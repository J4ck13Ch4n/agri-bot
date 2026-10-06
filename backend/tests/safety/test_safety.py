"""Test lớp an toàn — BLOCKING theo constitution (phải xanh mới merge)."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend import safety


def test_banned_question_blocked():
    r = safety.check("dùng paraquat thế nào?", "bón 1 lít/ha", "nong_dan", ["cao"])
    assert r["blocked"] is True
    assert "cấm" in r["answer"]
    assert r["warning"]


def test_banned_answer_blocked_even_if_question_clean():
    r = safety.check("trừ cỏ dại?", "hãy dùng 2,4-D liều 2 lít/ha", "nong_dan", ["cao"])
    assert r["blocked"] is True


def test_low_confidence_dosage_hidden():
    r = safety.check(
        "bón phân cho lạc?", "bón 200 kg đạm cho một hecta", "nong_dan", ["thap"]
    )
    assert r["blocked"] is False
    assert "200 kg" not in r["answer"]
    assert "tin cậy thấp" in r["warning"]


def test_high_confidence_keeps_answer():
    ans = "Theo tài liệu, bón lót toàn bộ lân trước gieo."
    r = safety.check("bón phân lúa?", ans, "nong_dan", ["cao"])
    assert r["blocked"] is False
    assert r["answer"] == ans


def test_student_chem_warning():
    r = safety.check(
        "thí nghiệm với axit thế nào?", "dùng giấy quỳ thử", "hoc_sinh", ["cao"]
    )
    assert "găng tay" in r["warning"]


def test_teacher_chem_warning():
    r = safety.check(
        "bài thí nghiệm hóa chất cho lớp 8?", "pha loãng", "giao_vien", ["cao"]
    )
    assert (
        "thầy cô" in r["warning"]
        or "giám sát" in r["warning"]
        or "găng tay" in r["warning"]
    )


def test_farmer_chem_no_student_warning():
    r = safety.check("pha thuốc trừ sâu?", "đọc kỹ nhãn", "nong_dan", ["cao"])
    assert "găng tay" not in r["warning"]
    assert r["warning"] == safety.DEFAULT_WARNING


def test_default_warning_always_present():
    r = safety.check("xin chào", "chào bà con", "nong_dan", ["cao"])
    assert r["warning"]
    assert (
        "khuyến nông" in r["warning"]
        or "Tham khảo" in r["warning"]
        or "tham khảo" in r["warning"]
    )
