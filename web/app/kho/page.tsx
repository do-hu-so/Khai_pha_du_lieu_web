/**
 * Trang /kho - mô tả kho văn bản: số lượng, nguồn, chủ đề và bộ câu hỏi cơ bản của từng chủ đề.
 * Dữ liệu tĩnh từ data/overview.json (python -m pipeline overview), không gọi API.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { OVERVIEW } from "@/lib/overview";

export const metadata: Metadata = {
  title: "Kho văn bản · Hỏi đáp Phật học",
  description: "Số lượng văn bản, nguồn, chủ đề và bộ câu hỏi gợi ý của kho văn bản Phật giáo tiếng Việt",
};

const nf = (n: number) => n.toLocaleString("vi-VN");
const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

export default function CorpusPage() {
  const ov = OVERVIEW;
  const t = ov.totals;
  const srcIds = ov.sources.map((s) => s.id);
  const manual = ov.assigned_by.manual ?? 0;
  const byRule = t.docs - manual - (ov.assigned_by.default ?? 0);
  const ev = ov.eval;

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <span className="logo" aria-hidden>
            ☸
          </span>
          <div>
            <h1>Kho văn bản Phật giáo tiếng Việt</h1>
            <p>Số lượng văn bản, chủ đề và bộ câu hỏi gợi ý</p>
          </div>
        </div>
        <div className="actions">
          <Link className="ghost" href="/">
            ← Về trang hỏi đáp
          </Link>
        </div>
      </header>

      <main className="corpus">
        <section className="stats" aria-label="Số liệu tổng quan">
          <div className="stat">
            <strong>{nf(t.docs)}</strong>
            <span>văn bản</span>
          </div>
          <div className="stat">
            <strong>{t.topics}</strong>
            <span>chủ đề</span>
          </div>
          <div className="stat">
            <strong>{t.sources}</strong>
            <span>nguồn</span>
          </div>
          <div className="stat">
            <strong>{nf(t.chunks)}</strong>
            <span>đoạn (chunk)</span>
          </div>
          <div className="stat">
            <strong>{(t.chars / 1e6).toLocaleString("vi-VN", { maximumFractionDigits: 1 })} triệu</strong>
            <span>ký tự</span>
          </div>
          <div className="stat">
            <strong>{t.questions}</strong>
            <span>câu hỏi mẫu</span>
          </div>
        </section>

        <section>
          <h2>Nguồn dữ liệu</h2>
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th>Nguồn</th>
                  <th className="num">Văn bản</th>
                  <th className="num">Ký tự</th>
                </tr>
              </thead>
              <tbody>
                {ov.sources.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td className="num">{nf(s.docs)}</td>
                    <td className="num">{nf(s.chars)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>Chủ đề</h2>
          <p className="lead">
            Mỗi văn bản thuộc đúng một trong {t.topics} chủ đề, chia thành {ov.groups.length} nhóm. Chủ đề được gán tự
            động bằng luật (chuyên mục gốc của website, URL, tiêu đề) cho {nf(byRule)} văn bản; {nf(manual)} văn bản còn
            lại được rà soát và gán thủ công.
            {ev && (
              <>
                {" "}
                Cột <em>Tìm đúng</em> cho biết với bao nhiêu câu hỏi mẫu, hệ thống truy hồi đưa văn bản chứa câu trả lời
                vào 5 kết quả đầu.
              </>
            )}
          </p>
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th>Chủ đề</th>
                  <th className="num">Văn bản</th>
                  {srcIds.map((s) => (
                    <th key={s} className="num">
                      {s}
                    </th>
                  ))}
                  <th className="num">Câu hỏi</th>
                  {ev && <th className="num">Tìm đúng</th>}
                </tr>
              </thead>
              <tbody>
                {ov.groups.map((g) => [
                  <tr key={g} className="group-row">
                    <td colSpan={srcIds.length + 3 + (ev ? 1 : 0)}>{g}</td>
                  </tr>,
                  ...ov.topics
                    .filter((x) => x.group === g)
                    .map((x) => {
                      const hit5 = x.questions.filter((q) => q.rank !== null && q.rank <= 5).length;
                      return (
                        <tr key={x.label}>
                          <td>
                            <a href={`#${slug(x.label)}`}>{x.label}</a>
                          </td>
                          <td className="num">{nf(x.docs)}</td>
                          {srcIds.map((s) => (
                            <td key={s} className="num muted">
                              {x.by_source[s] ?? 0}
                            </td>
                          ))}
                          <td className="num">{x.questions.length}</td>
                          {ev && (
                            <td className="num">
                              {hit5}/{x.questions.length}
                            </td>
                          )}
                        </tr>
                      );
                    }),
                ])}
                <tr className="total-row">
                  <td>Tổng</td>
                  <td className="num">{nf(t.docs)}</td>
                  {ov.sources.map((s) => (
                    <td key={s.id} className="num">
                      {s.docs}
                    </td>
                  ))}
                  <td className="num">{t.questions}</td>
                  {ev && (
                    <td className="num">
                      {Math.round(ev.overall[ev.method]["hit@5"] * ev.num_questions)}/{ev.num_questions}
                    </td>
                  )}
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {ov.topics.map((x) => (
          <section key={x.label} id={slug(x.label)} className="topic-section">
            <h2>
              {x.label} <span className="badge">{nf(x.docs)} văn bản</span>
            </h2>
            <p className="group-name">{x.group}</p>
            <p>{x.description}</p>
            {x.questions.length > 0 && (
              <>
                <h3>Câu hỏi gợi ý</h3>
                <ol className="qlist">
                  {x.questions.map((q) => (
                    <li key={q.question}>
                      <Link href={`/?q=${encodeURIComponent(q.question)}`}>{q.question}</Link>
                      {q.doc_title && <span className="doc"> — {q.doc_title}</span>}
                    </li>
                  ))}
                </ol>
              </>
            )}
            <details className="doclist">
              <summary>Danh sách {nf(x.docs)} văn bản</summary>
              <ul>
                {x.documents.map((d) => (
                  <li key={d.url || d.title}>
                    {d.url ? (
                      <a href={d.url} target="_blank" rel="noreferrer">
                        {d.title}
                      </a>
                    ) : (
                      d.title
                    )}{" "}
                    <span className="tag">{d.source}</span>
                  </li>
                ))}
              </ul>
            </details>
          </section>
        ))}
      </main>
    </div>
  );
}
