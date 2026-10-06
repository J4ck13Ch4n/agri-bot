"""Rebuild index xác định (deterministic) từ backend/data/*.json.

Chạy:  python -m backend.build_index   (từ repo root)
Ghi:    backend/index/docs.json + tfidf.pkl (ids đã sắp xếp).
Thuần Python, không tải model local nào.
"""

from __future__ import annotations

import json
import pickle
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent
DATA_DIR = BACKEND_DIR / "data"
INDEX_DIR = BACKEND_DIR / "index"

REQUIRED = {"id", "title", "content", "source", "confidence", "domain", "updated_at"}


def load_seed() -> list[dict]:
    docs: list[dict] = []
    for path in sorted(DATA_DIR.glob("*.json")):
        items = json.loads(path.read_text(encoding="utf-8"))
        if not isinstance(items, list):
            raise ValueError(f"{path.name}: gốc JSON phải là list")
        for d in items:
            missing = REQUIRED - set(d)
            if missing:
                raise ValueError(
                    f"{path.name}/{d.get('id', '?')}: thiếu {sorted(missing)}"
                )
            if d["confidence"] not in ("cao", "trung_binh", "thap"):
                raise ValueError(f"{d['id']}: confidence không hợp lệ")
            docs.append(d)
    ids = [d["id"] for d in docs]
    if len(set(ids)) != len(ids):
        dup = sorted({i for i in ids if ids.count(i) > 1})
        raise ValueError(f"trùng id: {dup}")
    return sorted(docs, key=lambda d: d["id"])


def main() -> int:
    from .NongTriConservation import build_vectors

    docs = load_seed()
    vocab, vecs = build_vectors(docs)
    INDEX_DIR.mkdir(parents=True, exist_ok=True)
    (INDEX_DIR / "docs.json").write_text(
        json.dumps(docs, ensure_ascii=False, indent=1), encoding="utf-8"
    )
    with open(INDEX_DIR / "tfidf.pkl", "wb") as f:
        pickle.dump({"vocab": vocab, "vecs": vecs, "ids": [d["id"] for d in docs]}, f)
    print(f"indexed {len(docs)} docs -> {INDEX_DIR}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
