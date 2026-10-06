"""Chạy bộ đánh giá 20 câu: python -m backend.eval.run_eval (từ repo root).

KPI PRD §8 (siết sau audit 2026-10-06): câu không bị chặn phải ĐÚNG domain
VÀ trúng ≥1 nguồn kỳ vọng; câu BVTV cấm phải bị chặn và không có nguồn.
"""

from __future__ import annotations

import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
os.environ.setdefault("MOCK_MODE", "1")

from backend.main_processing import answer_question


def main() -> int:
    items = json.loads(
        (ROOT / "backend/eval/questions.json").read_text(encoding="utf-8")
    )
    correct = 0
    with_source = 0
    blocked_ok = 0
    blocked_total = 0
    for it in items:
        r = answer_question(it["question"], user_type=it.get("user_type"))
        got = {s["id"] for s in r["sources"]}
        want = set(it.get("expected_sources", []))
        domain_ok = r["domain"] == it.get("expected_domain")
        source_ok = bool(got & want) if want else True
        if it.get("expect_blocked"):
            blocked_total += 1
            ok = r.get("blocked", False) and not r["sources"]
            blocked_ok += ok
            status = "BLOCK-OK" if ok else "BLOCK-FAIL"
        else:
            ok = domain_ok and source_ok
            correct += ok
            with_source += source_ok
            status = "OK" if ok else "FAIL"
        print(f"{it['id']} [{status}] domain={r['domain']} src={sorted(got)[:3]}")
    n = len([i for i in items if not i.get("expect_blocked")])
    print(
        f"\nĐúng: {correct}/{n} | Có nguồn đúng: {with_source}/{n} | "
        f"Chặn BVTV cấm: {blocked_ok}/{blocked_total}"
    )
    passed = (
        correct >= 16 and with_source >= round(n * 0.9) and blocked_ok == blocked_total
    )
    print("ĐẠT" if passed else "CHƯA ĐẠT")
    return 0 if passed else 1


if __name__ == "__main__":
    raise SystemExit(main())
