/**
 * CÂU HỎI GỢI Ý TIẾP THEO
 *
 * Model sinh câu trả lời được yêu cầu (xem prompt.ts) kết thúc bằng khối
 *     <goi_y>
 *     - câu hỏi 1
 *     - câu hỏi 2
 *     - câu hỏi 3
 *     </goi_y>
 * gồm các câu hỏi bám sát câu trả lời, hỏi tiếp phần sau của vấn đề. Gợi ý được sinh trong CÙNG lời gọi
 * với câu trả lời (model đang có sẵn ngữ cảnh tài liệu) nên không tốn thêm request Groq nào.
 *
 * SuggestionSplitter tách khối này khỏi luồng stream: phần trước thẻ mở được gửi cho người dùng ngay,
 * phần sau thẻ mở được gom lại và trả về dưới dạng danh sách câu hỏi khi stream kết thúc.
 */
export const SUGGEST_OPEN = "<goi_y>";
export const SUGGEST_CLOSE = "</goi_y>";
export const MAX_SUGGESTIONS = 3;

export class SuggestionSplitter {
  /** đuôi chưa chắc chắn: có thể là phần đầu của thẻ mở bị cắt giữa 2 mẩu stream ("<go" + "i_y>") */
  private held = "";
  /** nội dung sau thẻ mở (null = chưa gặp thẻ) */
  private block: string | null = null;

  /** Nhận 1 mẩu text từ LLM, trả về phần được phép hiển thị ngay. */
  push(text: string): string {
    if (this.block !== null) {
      this.block += text;
      return "";
    }
    const buf = this.held + text;
    const at = buf.indexOf(SUGGEST_OPEN);
    if (at >= 0) {
      this.block = buf.slice(at + SUGGEST_OPEN.length);
      this.held = "";
      return buf.slice(0, at);
    }
    const keep = partialTagSuffix(buf, SUGGEST_OPEN);
    this.held = buf.slice(buf.length - keep);
    return buf.slice(0, buf.length - keep);
  }

  /**
   * Gọi khi stream kết thúc: phần text còn giữ lại (nếu có) + danh sách câu hỏi gợi ý.
   * @param exclude các câu không được gợi ý lại (vd câu hỏi vừa hỏi)
   */
  finish(exclude: string[] = []): { rest: string; suggestions: string[] } {
    const rest = this.held;
    this.held = "";
    return { rest, suggestions: this.block === null ? [] : parseSuggestions(this.block, exclude) };
  }
}

/** Bỏ đường kẻ ngang ("---") và khoảng trắng thừa mà model hay chèn ở cuối câu trả lời, trước khối gợi ý. */
export function stripTrailingRule(text: string): string {
  return text.replace(/(?:\n[ \t]*(?:([-*_])[ \t]*){3,}[ \t]*)+\s*$/, "").trimEnd();
}

/** Độ dài phần cuối của s trùng với phần đầu của tag (để chờ mẩu stream tiếp theo). */
function partialTagSuffix(s: string, tag: string): number {
  for (let n = Math.min(tag.length - 1, s.length); n > 0; n--) {
    if (s.endsWith(tag.slice(0, n))) return n;
  }
  return 0;
}

const key = (s: string) => s.toLowerCase().normalize("NFC").replace(/[\s?？.!]+/g, " ").trim();

/** Lấy các câu hỏi từ nội dung khối gợi ý; bỏ câu trùng nhau hoặc trùng câu hỏi vừa hỏi. */
export function parseSuggestions(block: string, exclude: string[] = [], max = MAX_SUGGESTIONS): string[] {
  const body = block.split(SUGGEST_CLOSE)[0];
  const seen = new Set(exclude.map(key));
  const out: string[] = [];
  for (const line of body.split("\n")) {
    let q = line
      .replace(/^\s*(?:(?:[-*•+]|\d+[.)])\s*)+/, "") // gạch đầu dòng / đánh số (có thể cả hai: "- 2. ")
      .replace(/\[\d+\]/g, "") // trích dẫn [n]
      .replace(/[*_`]/g, "")
      .trim();
    if (q.length < 6 || q.length > 160) continue;
    if (!/[?？]$/.test(q)) q = q.replace(/[.。]$/, "") + "?";
    if (seen.has(key(q))) continue;
    seen.add(key(q));
    out.push(q);
    if (out.length === max) break;
  }
  return out;
}
