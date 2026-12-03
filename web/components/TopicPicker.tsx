"use client";

import { useState } from "react";
import type { TopicStarter } from "@/lib/overview";

/** Màn hình chào: chọn chủ đề của kho -> hiện bộ câu hỏi cơ bản của chủ đề đó. */
export default function TopicPicker({
  topics,
  onAsk,
  disabled,
}: {
  topics: TopicStarter[];
  onAsk: (q: string) => void;
  disabled?: boolean;
}) {
  const [active, setActive] = useState(topics[0]?.label ?? "");
  const groups = [...new Set(topics.map((t) => t.group))];
  const topic = topics.find((t) => t.label === active);
  if (!topics.length) return null;

  return (
    <div className="topic-picker">
      {groups.map((g) => (
        <div className="topic-group" key={g}>
          <span className="group-label">{g}</span>
          <div className="chips" role="tablist" aria-label={g}>
            {topics
              .filter((t) => t.group === g)
              .map((t) => (
                <button
                  key={t.label}
                  role="tab"
                  aria-selected={t.label === active}
                  className={t.label === active ? "chip active" : "chip"}
                  onClick={() => setActive(t.label)}
                >
                  {t.label}
                  <span className="count">{t.docs}</span>
                </button>
              ))}
          </div>
        </div>
      ))}

      {topic && (
        <div className="topic-card" role="tabpanel" aria-label={topic.label}>
          <div className="topic-head">
            <h3>{topic.label}</h3>
            <span>{topic.docs.toLocaleString("vi-VN")} văn bản</span>
          </div>
          <p>{topic.description}</p>
          {topic.questions.length > 0 ? (
            <div className="question-list">
              {topic.questions.map((q) => (
                <button key={q} onClick={() => onAsk(q)} disabled={disabled}>
                  {q}
                </button>
              ))}
            </div>
          ) : (
            <p className="hint">Chưa có câu hỏi mẫu cho chủ đề này.</p>
          )}
        </div>
      )}
    </div>
  );
}
