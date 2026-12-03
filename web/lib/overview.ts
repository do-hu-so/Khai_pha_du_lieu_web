/**
 * Tổng quan kho văn bản (số văn bản, nguồn, chủ đề, bộ câu hỏi theo chủ đề).
 * File data/overview.json do pipeline Python sinh ra: python -m pipeline overview (tự chạy sau embed / evaluate).
 * Chỉ dùng ở server component; client chỉ nhận phần rút gọn (TopicStarter).
 */
import data from "@/data/overview.json";

export interface OverviewQuestion {
  question: string;
  relevant: string[];
  doc_title: string;
  /** thứ hạng văn bản chứa câu trả lời khi truy hồi lai (null = ngoài top 10 / chưa đánh giá) */
  rank: number | null;
}

export interface OverviewTopic {
  label: string;
  group: string;
  description: string;
  docs: number;
  chunks: number;
  chars: number;
  by_source: Record<string, number>;
  questions: OverviewQuestion[];
  documents: Array<{ title: string; url: string; source: string }>;
}

export interface EvalMetrics {
  n?: number;
  "hit@1": number;
  "hit@3": number;
  "hit@5": number;
  "mrr@10": number;
}

export interface Overview {
  generated_at: string;
  index_created_at: string;
  totals: { docs: number; chunks: number; chars: number; sources: number; topics: number; questions: number };
  sources: Array<{ id: string; name: string; docs: number; chars: number }>;
  groups: string[];
  assigned_by: Record<string, number>;
  topics: OverviewTopic[];
  eval: {
    method: string;
    num_questions: number;
    overall: Record<string, EvalMetrics>;
    by_topic: Record<string, EvalMetrics>;
  } | null;
}

/** Phần gửi xuống client cho màn hình chào: chủ đề + câu hỏi gợi ý. */
export interface TopicStarter {
  label: string;
  group: string;
  description: string;
  docs: number;
  questions: string[];
}

export const OVERVIEW = data as unknown as Overview;

export function topicStarters(ov: Overview = OVERVIEW): TopicStarter[] {
  return ov.topics.map((t) => ({
    label: t.label,
    group: t.group,
    description: t.description,
    docs: t.docs,
    questions: t.questions.map((q) => q.question),
  }));
}
