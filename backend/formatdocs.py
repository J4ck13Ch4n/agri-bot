"""Định dạng Document cho prompt — giữ tương thích template cũ."""

from __future__ import annotations

from collections.abc import Iterable
from typing import Any


def get_unique_union(documents: Iterable[Any]) -> list[Any]:
    seen: set[str] = set()
    unique: list[Any] = []
    for doc in documents:
        key = getattr(doc, "page_content", str(doc))
        if key not in seen:
            seen.add(key)
            unique.append(doc)
    return unique


def format_docs(docs: list[Any]) -> str:
    parts = []
    for doc in docs:
        if isinstance(doc, dict):
            parts.append(
                "Tài liệu: {content}\nThông tin: {title} — {source} "
                "(tin cậy: {confidence})".format(
                    content=doc.get("content", ""),
                    title=doc.get("title", doc.get("id", "")),
                    source=doc.get("source", "unknown"),
                    confidence=doc.get("confidence", "trung_binh"),
                )
            )
        else:
            parts.append(str(getattr(doc, "page_content", doc)))
    return "\n\n".join(parts)


def split_queries(output: str) -> list[str]:
    return [line.strip() for line in output.split("\n") if line.strip()][:3]
