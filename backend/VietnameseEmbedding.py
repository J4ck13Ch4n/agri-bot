"""Embedding: ưu tiên model cấu hình trong `.env`, fallback offline.

Thứ tự backend:
1. `custom` — EMBEDDING_MODEL qua CUSTOM_BASE_URL (/embeddings)
2. `phobert` — dangvantuan/vietnamese-embedding khi có torch
3. `hash` — fallback xác định cho test/demo nhẹ (Render free)

Quyết định trước deploy (PRD §5.2): PhoBERT cần >512MB RAM nên server
free dùng embedding API hoặc build index ở máy local.
"""

from __future__ import annotations

import hashlib
import math
import os


def _hash_embed(text: str, dim: int = 256) -> list[float]:
    vec = [0.0] * dim
    for tok in text.lower().split():
        h = int(hashlib.md5(tok.encode()).hexdigest(), 16)
        vec[h % dim] += 1.0
    norm = math.sqrt(sum(v * v for v in vec)) or 1.0
    return [v / norm for v in vec]


class VietnameseEmbedding:
    """Facade embedding: custom API -> phobert -> hash (fallback)."""

    def __init__(self) -> None:
        self.backend = "hash"
        self._model = None
        self._tokenizer = None
        if self._custom_available():
            self.backend = "custom"
        else:
            self._init_phobert()

    @staticmethod
    def _custom_available() -> bool:
        from . import llm_client

        return llm_client.configured() and bool(os.environ.get("EMBEDDING_MODEL", ""))

    def _init_phobert(self) -> None:
        if os.environ.get("NONGlam_NO_TORCH") == "1":
            return
        try:
            import torch  # type: ignore
            from transformers import AutoModel, AutoTokenizer  # type: ignore

            name = "dangvantuan/vietnamese-embedding"
            cache = os.environ.get("HF_MODEL_DIR", "")
            kw = {"cache_dir": cache} if cache else {}
            self._tokenizer = AutoTokenizer.from_pretrained(name, **kw)
            self._model = AutoModel.from_pretrained(name, **kw)
            self._device = "cuda" if torch.cuda.is_available() else "cpu"
            self._model = self._model.to(self._device)
            self._model.eval()
            self.backend = "phobert"
        except Exception:
            self.backend = "hash"

    def embed_query(self, text: str) -> list[float]:
        return self.embed_documents([text])[0]

    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        if self.backend == "custom":
            try:
                from . import llm_client

                return llm_client.embed(texts)
            except Exception:
                self.backend = "phobert" if self._model is not None else "hash"
        if self.backend == "phobert":
            try:
                return self._phobert_embed(texts)
            except Exception:
                self.backend = "hash"
        return [_hash_embed(t) for t in texts]

    def _phobert_embed(self, texts: list[str]) -> list[list[float]]:
        import torch  # type: ignore

        assert self._model is not None and self._tokenizer is not None
        out: list[list[float]] = []
        with torch.no_grad():
            for text in texts:
                inputs = self._tokenizer(
                    text,
                    return_tensors="pt",
                    padding=True,
                    truncation=True,
                    max_length=256,
                ).to(self._device)
                hidden = self._model(**inputs).last_hidden_state
                mask = (
                    inputs["attention_mask"].unsqueeze(-1).expand(hidden.size()).float()
                )
                emb = (hidden * mask).sum(1) / mask.sum(1).clamp(min=1e-9)
                out.append(emb.squeeze().cpu().tolist())
        return out


embedding_model = VietnameseEmbedding()
