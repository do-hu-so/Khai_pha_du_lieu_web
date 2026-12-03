"""TỔNG QUAN KHO VĂN BẢN + BỘ CÂU HỎI THEO CHỦ ĐỀ

    python -m pipeline overview

Đọc kho đã xử lý, bảng chủ đề, bộ câu hỏi và kết quả đánh giá truy hồi, rồi sinh:
  reports/CORPUS.md          mô tả kho: số văn bản, nguồn, chủ đề; bộ câu hỏi từng chủ đề + kết quả truy hồi
  web/data/overview.json     dữ liệu cho web: trang /kho và câu hỏi gợi ý theo chủ đề ở màn hình chào
"""
from __future__ import annotations

import json
import logging
from collections import Counter, defaultdict
from datetime import datetime

from .config import (CORPUS_FILE, INDEX_DIR, QA_FILE, REPORTS_DIR, WEB_DATA_DIR, categories_config,
                     sources_config)
from .utils.io import read_jsonl, write_json

log = logging.getLogger(__name__)

EVAL_METHOD = "Hybrid (RRF)"   # phương pháp truy hồi giống web dùng (trước bước rerank)
ASSIGNED_BY = {"path": "luật - chuyên mục gốc/URL", "title": "luật - tiêu đề",
               "fallback": "luật - chuyên mục chung", "manual": "hiệu chỉnh thủ công", "default": "mặc định"}


def _table(headers: list[str], rows: list[list]) -> str:
    out = ["| " + " | ".join(headers) + " |", "|" + "---|" * len(headers)]
    out += ["| " + " | ".join(str(c) for c in r) + " |" for r in rows]
    return "\n".join(out)


def _load_eval(manifest: dict) -> dict | None:
    """Kết quả `python -m pipeline evaluate`, chỉ dùng khi được tính trên đúng index hiện tại."""
    path = REPORTS_DIR / "retrieval_eval.json"
    if not path.exists():
        return None
    ev = json.loads(path.read_text(encoding="utf-8"))
    if ev.get("index_created_at") != manifest.get("created_at"):
        log.warning("retrieval_eval.json được tính trên index cũ -> bỏ qua (hãy chạy: python -m pipeline evaluate)")
        return None
    return ev


def build() -> dict:
    docs = list(read_jsonl(CORPUS_FILE))
    topics_cfg = categories_config().get("topics", [])
    manifest = json.loads((INDEX_DIR / "manifest.json").read_text(encoding="utf-8"))
    questions = list(read_jsonl(QA_FILE)) if QA_FILE.exists() else []
    ev = _load_eval(manifest)
    ranks = {r["question"]: r.get(EVAL_METHOD) for r in ev["per_question"]} if ev else {}

    source_names = {s["id"]: s.get("name", s["id"]) for s in sources_config().get("sources", [])}
    source_names.update(manifest.get("sources", {}))
    by_source = Counter(d["source"] for d in docs)
    source_ids = sorted(by_source, key=lambda s: -by_source[s])

    by_topic = defaultdict(list)
    for d in docs:
        by_topic[d["category"]].append(d)
    q_by_topic = defaultdict(list)
    for q in questions:
        q_by_topic[q["topic"]].append(q)

    labels = [t["label"] for t in topics_cfg] + sorted(set(by_topic) - {t["label"] for t in topics_cfg})
    meta = {t["label"]: t for t in topics_cfg}
    topics = []
    for lb in labels:
        ds = by_topic.get(lb, [])
        if not ds:
            continue
        qs = [{"question": q["question"], "relevant": q["relevant"], "doc_title": q.get("doc_title", ""),
               "rank": ranks.get(q["question"]) if ev else None} for q in q_by_topic.get(lb, [])]
        topics.append({
            "label": lb,
            "group": meta.get(lb, {}).get("group", "Khác"),
            "description": meta.get(lb, {}).get("description", "").strip(),
            "docs": len(ds),
            "chunks": manifest.get("by_category", {}).get(lb, 0),
            "chars": sum(d["n_chars"] for d in ds),
            "by_source": {s: n for s, n in Counter(d["source"] for d in ds).most_common()},
            "questions": qs,
            "documents": [{"title": d["title"], "url": d["url"], "source": d["source"]}
                          for d in sorted(ds, key=lambda d: (d["source"], d["title"]))],
        })

    eval_summary = None
    if ev:
        eval_summary = {"method": EVAL_METHOD, "num_questions": ev["num_questions"],
                        "overall": ev["summary"], "by_topic": ev.get("by_topic", {}).get(EVAL_METHOD, {})}
    return {
        "generated_at": datetime.now().isoformat(timespec="seconds"),
        "index_created_at": manifest.get("created_at"),
        "totals": {"docs": len(docs), "chunks": manifest.get("num_chunks", 0),
                   "chars": sum(d["n_chars"] for d in docs), "sources": len(by_source),
                   "topics": len(topics), "questions": sum(len(t["questions"]) for t in topics)},
        "sources": [{"id": s, "name": source_names.get(s, s), "docs": by_source[s],
                     "chars": sum(d["n_chars"] for d in docs if d["source"] == s)} for s in source_ids],
        "groups": list(dict.fromkeys(t["group"] for t in topics)),
        "assigned_by": dict(Counter(d.get("category_by", "path") for d in docs)),
        "topics": topics,
        "eval": eval_summary,
    }


def write_markdown(ov: dict) -> str:
    t, srcs = ov["totals"], ov["sources"]
    sid = [s["id"] for s in srcs]
    by_rule = sum(n for k, n in ov["assigned_by"].items() if k not in ("manual", "default"))
    manual = ov["assigned_by"].get("manual", 0)
    L = ["# Kho văn bản Phật giáo tiếng Việt: số lượng, chủ đề và bộ câu hỏi",
         f"_Sinh tự động lúc {datetime.now():%Y-%m-%d %H:%M} bởi `python -m pipeline overview`_\n",
         "## 1. Tổng quan",
         _table(["Chỉ số", "Giá trị"], [
             ["Số văn bản", f"{t['docs']:,}"], ["Số đoạn (chunk) dùng cho RAG", f"{t['chunks']:,}"],
             ["Tổng số ký tự", f"{t['chars']:,}"], ["Số nguồn (website)", t["sources"]],
             ["Số chủ đề", t["topics"]], ["Số câu hỏi mẫu", t["questions"]]]),
         "", "## 2. Nguồn dữ liệu",
         _table(["Nguồn", "Văn bản", "Ký tự"], [[s["name"], s["docs"], f"{s['chars']:,}"] for s in srcs]),
         "", "## 3. Các chủ đề",
         f"Mỗi văn bản thuộc đúng 1 trong {t['topics']} chủ đề (chia 3 nhóm). Chủ đề được gán bằng luật trong "
         "`config/categories.yaml`, xét lần lượt chuyên mục gốc/URL → tiêu đề → chuyên mục chung; sau đó toàn bộ kho "
         "được rà soát và hiệu chỉnh thủ công trong `config/category_overrides.yaml`. "
         f"Kết quả: **{by_rule}** văn bản gán bằng luật, **{manual}** văn bản hiệu chỉnh thủ công.\n",
         _table(["Nhóm", "Chủ đề", "Văn bản", "%", *sid, "Đoạn"],
                [[x["group"], x["label"], x["docs"], f"{100 * x['docs'] / t['docs']:.1f}",
                  *[x["by_source"].get(s, 0) for s in sid], x["chunks"]] for x in ov["topics"]]
                + [["", "**Tổng**", f"**{t['docs']}**", "100", *[f"**{s['docs']}**" for s in srcs],
                    f"**{t['chunks']}**"]]),
         ""]

    ev = ov["eval"]
    L += ["## 4. Mô tả từng chủ đề và bộ câu hỏi",
          "Các câu hỏi ở mức cơ bản; mỗi câu được kiểm tra là có câu trả lời trong văn bản của kho. Cột "
          "*Hạng* là thứ hạng của văn bản chứa câu trả lời trong kết quả truy hồi lai Dense + BM25 (RRF) "
          "(1 = đứng đầu, – = không có trong top 10)." if ev else
          "Các câu hỏi ở mức cơ bản; mỗi câu được kiểm tra là có câu trả lời trong văn bản của kho.", ""]
    for i, x in enumerate(ov["topics"], 1):
        L += [f"### 4.{i}. {x['label']} — {x['docs']} văn bản", x["description"], "",
              "Văn bản theo nguồn: " + ", ".join(f"{s} {n}" for s, n in x["by_source"].items()) + ".", ""]
        if x["questions"]:
            headers = ["#", "Câu hỏi", "Văn bản chứa câu trả lời"] + (["Hạng"] if ev else [])
            L += [_table(headers, [[j, q["question"], q["doc_title"] or ", ".join(q["relevant"])]
                                   + ([q["rank"] or "–"] if ev else []) for j, q in enumerate(x["questions"], 1)]), ""]
        else:
            L += ["_(chưa có câu hỏi)_", ""]

    if ev:
        bt = ev["by_topic"]
        L += [f"## 5. Đánh giá truy hồi trên bộ câu hỏi ({ev['num_questions']} câu)",
              "Một câu được tính là tìm đúng nếu văn bản chứa câu trả lời nằm trong top-k văn bản truy hồi được.", "",
              "### Theo phương pháp",
              _table(["Phương pháp", "Hit@1", "Hit@3", "Hit@5", "MRR@10"],
                     [[m, s["hit@1"], s["hit@3"], s["hit@5"], s["mrr@10"]] for m, s in ev["overall"].items()]),
              "", f"### Theo chủ đề ({ev['method']})",
              _table(["Chủ đề", "Số câu", "Hit@1", "Hit@3", "Hit@5", "MRR@10"],
                     [[lb, s["n"], s["hit@1"], s["hit@3"], s["hit@5"], s["mrr@10"]] for lb, s in bt.items()]), ""]
    path = REPORTS_DIR / "CORPUS.md"
    path.write_text("\n".join(L), encoding="utf-8")
    return str(path)


def run() -> dict:
    ov = build()
    WEB_DATA_DIR.mkdir(parents=True, exist_ok=True)
    write_json(WEB_DATA_DIR / "overview.json", ov)
    md = write_markdown(ov)
    log.info("Tổng quan: %d văn bản, %d chủ đề, %d câu hỏi -> %s, %s", ov["totals"]["docs"], ov["totals"]["topics"],
             ov["totals"]["questions"], md, WEB_DATA_DIR / "overview.json")
    return ov
