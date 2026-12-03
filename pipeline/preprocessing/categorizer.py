"""Gán nhãn chủ đề thống nhất cho văn bản.

  1. Luật trong config/categories.yaml, xét 3 lượt: chuyên mục gốc + URL -> tiêu đề -> chuyên mục chung.
  2. Hiệu chỉnh thủ công trong config/category_overrides.yaml (theo URL) cho các văn bản luật xếp chưa đúng.
"""
from __future__ import annotations

import re

from ..nlp.normalize import strip_accents

PASSES = ("path", "title", "fallback")


def _norm(s: str) -> str:
    # bỏ dấu, chữ thường, '_' và khoảng trắng -> '-' để URL và chữ thường so khớp như nhau
    return re.sub(r"[\s_]+", "-", strip_accents(s).lower())


def _compile(keywords: list[str]) -> re.Pattern:
    # so khớp trọn token: "tho" không khớp trong "thong-bach"
    pattern = "|".join(re.escape(_norm(k)) for k in keywords)
    return re.compile(rf"(?<![a-z0-9])(?:{pattern})(?![a-z0-9])")


class RuleCategorizer:
    def __init__(self, cfg: dict, overrides: dict | None = None):
        self.default = cfg.get("default", "Khác")
        self.labels = [t["label"] for t in cfg.get("topics", [])]
        self.rules: dict[str, list[tuple[str, re.Pattern]]] = {p: [] for p in PASSES}
        for r in cfg["rules"]:
            if self.labels and r["label"] not in self.labels:
                raise ValueError(f"Luật dùng nhãn '{r['label']}' không có trong danh sách topics")
            for p in PASSES:
                if r.get(p):
                    self.rules[p].append((r["label"], _compile(r[p])))
        self.overrides: dict[str, str] = {}
        for o in (overrides or {}).get("overrides", []) or []:
            if self.labels and o["label"] not in self.labels:
                raise ValueError(f"Hiệu chỉnh '{o.get('title', o['url'])}' dùng nhãn lạ '{o['label']}'")
            self.overrides[o["url"]] = o["label"]

    def categorize(self, url: str, category_raw: str, title: str) -> tuple[str, str]:
        """Trả về (nhãn, cách gán): cách gán là 'manual' hoặc tên lượt luật đã khớp ('path'/'title'/'fallback')."""
        if url in self.overrides:
            return self.overrides[url], "manual"
        haystacks = {"path": _norm(f"{category_raw} {url}"), "title": _norm(title)}
        haystacks["fallback"] = haystacks["path"]
        for p in PASSES:
            for label, rx in self.rules[p]:
                if rx.search(haystacks[p]):
                    return label, p
        return self.default, "default"
