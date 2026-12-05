// Client-safe Uploaded Document -> Native PsychQuest Website Format Converter.
// Converts .pdf, .pptx, .docx, .html, .md, .txt, .json (up to 30 MB) AND
// already-uploaded `UploadedOriginalFormat` records into structured Website Format
// sections (`DocNode`), headings, bullet/numbered lists, callout quotes, and
// auto-extracted bolded Key Psychology Terms for Flashcards & Practice!

import { generateJSON } from "@tiptap/html";
import { moduleExtensions } from "@/components/editor/extensions";
import { extractBoldTerms } from "./extract-terms";
import {
  buildHtmlOriginalFormat,
  buildJsonOriginalFormat,
  buildMarkdownOrTextOriginalFormat,
  buildPptxOriginalFormat,
  sanitizeHtmlForIframe,
  type UploadedOriginalFormat,
} from "./original-format";
import { sanitizeDoc, type BlockNode, type DocNode, type InlineNode } from "./schema";
import { splitSections, type SplitSection } from "./split-sections";
import { suggestTerms } from "./suggest-terms";

export const MAX_UPLOAD_MODULE_BYTES = 30 * 1024 * 1024; // 30 MB

export type WebConvertedTerm = {
  term: string;
  normalized: string;
  sentence: string | null;
};

export type WebConversionResult = {
  moduleId: string;
  title: string;
  subtitle: string;
  doc: DocNode;
  sections: SplitSection[];
  terms: WebConvertedTerm[];
  warnings: string[];
  originalFormat?: UploadedOriginalFormat;
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripUnsupportedMarks(json: unknown): unknown {
  if (Array.isArray(json)) return json.map(stripUnsupportedMarks);
  if (!json || typeof json !== "object") return json;
  const n = json as Record<string, unknown>;
  const out: Record<string, unknown> = { ...n };
  if (Array.isArray(n.marks)) {
    out.marks = (n.marks as { type: string }[]).filter((m) =>
      ["bold", "italic", "underline"].includes(m.type),
    );
    if ((out.marks as unknown[]).length === 0) delete out.marks;
  }
  if (Array.isArray(n.content)) {
    out.content = (n.content as unknown[]).map(stripUnsupportedMarks);
  }
  return out;
}

function promoteHeadingsIfNeeded(doc: DocNode): DocNode {
  const hasH1 = doc.content.some(
    (n) => n.type === "heading" && n.attrs.level === 1,
  );
  if (hasH1) return doc;
  const hasH2 = doc.content.some(
    (n) => n.type === "heading" && n.attrs.level === 2,
  );
  if (!hasH2) return doc;
  return {
    type: "doc",
    content: doc.content.map((n): BlockNode =>
      n.type === "heading"
        ? {
            ...n,
            attrs: {
              level: n.attrs.level === 2 ? 1 : 2,
              sectionId: null,
            },
          }
        : n,
    ),
  };
}

/**
 * Flatten HTML `<table>` elements into structured bold-labeled bullet lists
 * before TipTap `generateJSON` so tabular study notes convert cleanly into Website Format.
 */
function convertHtmlTablesToStructuredLists(html: string): string {
  return html.replace(/<table\b[^>]*>([\s\S]*?)<\/table>/gi, (_, inner: string) => {
    const rowMatches = Array.from(inner.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi));
    if (rowMatches.length === 0) return "";

    const parsedRows = rowMatches.map((rm) =>
      Array.from(rm[1].matchAll(/<(?:th|td)\b[^>]*>([\s\S]*?)<\/(?:th|td)>/gi)).map(
        (cm) => cm[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
      ),
    );

    const headers = parsedRows[0] ?? [];
    const items: string[] = [];

    for (let r = 1; r < parsedRows.length; r++) {
      const cells = parsedRows[r].filter(Boolean);
      if (cells.length === 0) continue;
      if (cells.length >= 2) {
        const lead = escapeHtml(cells[0]);
        const rest = cells
          .slice(1)
          .map((val, idx) => {
            const h = headers[idx + 1];
            return h ? `${escapeHtml(h)}: ${escapeHtml(val)}` : escapeHtml(val);
          })
          .join(" · ");
        items.push(`<li><strong>${lead}</strong> — ${rest}</li>`);
      } else {
        items.push(`<li>${escapeHtml(cells[0])}</li>`);
      }
    }

    if (items.length === 0 && headers.filter(Boolean).length > 0) {
      return `<p><strong>${headers.filter(Boolean).map(escapeHtml).join(" · ")}</strong></p>`;
    }

    return items.length > 0 ? `<ul>${items.join("")}</ul>` : "";
  });
}

function parseInlineMarkdown(line: string): InlineNode[] {
  const nodes: InlineNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIdx) {
      nodes.push({ type: "text", text: line.slice(lastIdx, match.index) });
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      nodes.push({
        type: "text",
        text: token.slice(2, -2),
        marks: [{ type: "bold" }],
      });
    } else if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
      nodes.push({
        type: "text",
        text: token.slice(1, -1),
        marks: [{ type: "italic" }],
      });
    } else {
      nodes.push({ type: "text", text: token });
    }
    lastIdx = match.index + token.length;
  }

  if (lastIdx < line.length) {
    nodes.push({ type: "text", text: line.slice(lastIdx) });
  }
  return nodes;
}

/**
 * Automatically bold `Term: Definition` / `Term — Definition` lead phrases
 * when converting plain text / PDF / PPTX lines so key psychology concepts
 * automatically become interactive bolded Key Terms & Flashcards!
 */
function autoBoldDefinitionLead(line: string): string {
  if (line.includes("**")) return line;
  const defMatch = /^([A-Z][A-Za-z0-9'/-]*(?:\s+[A-Za-z0-9'/-]+){0,3})\s*(?::|—|–|-)\s+(.{12,})$/.exec(
    line.trim(),
  );
  if (defMatch) {
    const candidate = defMatch[1].trim();
    const stopLead = new Set([
      "Note",
      "Example",
      "Summary",
      "Figure",
      "Table",
      "Page",
      "Step",
      "Part",
      "Source",
    ]);
    if (!stopLead.has(candidate) && candidate.length >= 3 && candidate.length <= 52) {
      return `**${candidate}**: ${defMatch[2].trim()}`;
    }
  }
  return line;
}

export function buildDocFromStructuredMarkdown(
  rawText: string,
  moduleId: string,
): { title: string; doc: DocNode } {
  const lines = rawText.replace(/\r\n/g, "\n").split("\n");
  const blocks: BlockNode[] = [];
  let detectedTitle = "";
  let bulletItems: InlineNode[][] = [];
  let orderedItems: InlineNode[][] = [];

  const flushLists = () => {
    if (bulletItems.length > 0) {
      blocks.push({
        type: "bulletList",
        content: bulletItems.map((inline) => ({
          type: "listItem",
          content: [{ type: "paragraph", content: inline }],
        })),
      });
      bulletItems = [];
    }
    if (orderedItems.length > 0) {
      blocks.push({
        type: "orderedList",
        content: orderedItems.map((inline) => ({
          type: "listItem",
          content: [{ type: "paragraph", content: inline }],
        })),
      });
      orderedItems = [];
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushLists();
      continue;
    }

    if (/^#\s+/.test(trimmed)) {
      flushLists();
      const headingText = trimmed.replace(/^#\s+/, "").trim();
      if (!detectedTitle) {
        detectedTitle = headingText;
      }
      blocks.push({
        type: "heading",
        attrs: { level: 1, sectionId: crypto.randomUUID() },
        content: parseInlineMarkdown(headingText),
      });
      continue;
    }

    if (/^#{2,4}\s+/.test(trimmed)) {
      flushLists();
      const isH2 = /^##\s+/.test(trimmed);
      const headingText = trimmed.replace(/^#{2,4}\s+/, "").trim();
      blocks.push({
        type: "heading",
        attrs: {
          level: isH2 ? 1 : 2,
          sectionId: isH2 ? crypto.randomUUID() : null,
        },
        content: parseInlineMarkdown(headingText),
      });
      continue;
    }

    if (/^[-*•]\s+/.test(trimmed)) {
      if (orderedItems.length > 0) flushLists();
      const itemText = autoBoldDefinitionLead(trimmed.replace(/^[-*•]\s+/, "").trim());
      bulletItems.push(parseInlineMarkdown(itemText));
      continue;
    }

    if (/^\d+[.)]\s+/.test(trimmed)) {
      if (bulletItems.length > 0) flushLists();
      const itemText = autoBoldDefinitionLead(trimmed.replace(/^\d+[.)]\s+/, "").trim());
      orderedItems.push(parseInlineMarkdown(itemText));
      continue;
    }

    if (/^>\s*/.test(trimmed)) {
      flushLists();
      const quoteText = trimmed.replace(/^>\s*/, "").trim();
      if (quoteText) {
        blocks.push({
          type: "blockquote",
          content: [
            {
              type: "paragraph",
              content: parseInlineMarkdown(quoteText),
            },
          ],
        });
      }
      continue;
    }

    flushLists();
    blocks.push({
      type: "paragraph",
      content: parseInlineMarkdown(autoBoldDefinitionLead(trimmed)),
    });
  }

  flushLists();

  // Ensure long un-headed texts are automatically segmented into readable sections (~4-5 paragraphs per section)
  const hasAnyH1 = blocks.some(
    (b) => b.type === "heading" && b.attrs.level === 1,
  );
  if (!hasAnyH1 && blocks.length > 0) {
    const segmented: BlockNode[] = [];
    let partNum = 1;
    for (let i = 0; i < blocks.length; i++) {
      if (i % 5 === 0) {
        segmented.push({
          type: "heading",
          attrs: { level: 1, sectionId: crypto.randomUUID() },
          content: [
            {
              type: "text",
              text:
                blocks.length <= 5
                  ? detectedTitle || "Overview & Core Concepts"
                  : `Section ${partNum}: Study Notes`,
            },
          ],
        });
        partNum += 1;
      }
      segmented.push(blocks[i]);
    }
    blocks.splice(0, blocks.length, ...segmented);
  }

  const sanitized = sanitizeDoc(
    { type: "doc", content: blocks },
    { profile: "module", moduleId },
  );
  return { title: detectedTitle, doc: sanitized };
}

/**
 * Bold suggested terms inside paragraph/list nodes when a document had few/no explicit bold marks,
 * so the converted Website Format highlights key psychology terms interactively!
 */
function enrichSectionsAndTerms(
  doc: DocNode,
  moduleId: string,
): { doc: DocNode; sections: SplitSection[]; terms: WebConvertedTerm[] } {
  let sections = splitSections(doc).map((s, idx) => ({
    ...s,
    id: s.id ?? crypto.randomUUID(),
    position: idx,
  }));

  let explicitTerms = extractBoldTerms(sections).map((t) => ({
    term: t.term,
    normalized: t.normalized,
    sentence: t.sentence,
  }));

  // Augment with rule-based psychology term suggestions (`Term is/refers to...`, `called...`, `Term: ...`)
  const suggestions = suggestTerms(
    sections,
    explicitTerms.map((t) => t.normalized),
  ).slice(0, 24);

  if (suggestions.length > 0 && explicitTerms.length < 6) {
    // Inject bold marks on first occurrence of suggested terms so RichText renders them interactively
    const targetTerms = suggestions.map((s) => s.term);
    const boldedBlocks = doc.content.map((block): BlockNode => {
      if (block.type !== "paragraph" || !block.content) return block;
      const fullText = block.content
        .map((c) => (c.type === "text" ? c.text : ""))
        .join("");
      for (const term of targetTerms) {
        const idx = fullText.toLowerCase().indexOf(term.toLowerCase());
        if (idx >= 0) {
          const before = fullText.slice(0, idx);
          const matchText = fullText.slice(idx, idx + term.length);
          const after = fullText.slice(idx + term.length);
          const nextInline: InlineNode[] = [];
          if (before) nextInline.push({ type: "text", text: before });
          nextInline.push({
            type: "text",
            text: matchText,
            marks: [{ type: "bold" }],
          });
          if (after) nextInline.push({ type: "text", text: after });
          return { ...block, content: nextInline };
        }
      }
      return block;
    });

    const upgradedDoc = sanitizeDoc(
      { type: "doc", content: boldedBlocks },
      { profile: "module", moduleId },
    );
    sections = splitSections(upgradedDoc).map((s, idx) => ({
      ...s,
      id: s.id ?? crypto.randomUUID(),
      position: idx,
    }));
    explicitTerms = extractBoldTerms(sections).map((t) => ({
      term: t.term,
      normalized: t.normalized,
      sentence: t.sentence,
    }));

    // Include remaining suggestions too
    const seen = new Set(explicitTerms.map((t) => t.normalized));
    for (const s of suggestions) {
      if (!seen.has(s.normalized)) {
        seen.add(s.normalized);
        explicitTerms.push({
          term: s.term,
          normalized: s.normalized,
          sentence: s.sentence,
        });
      }
    }
    return { doc: upgradedDoc, sections, terms: explicitTerms };
  }

  return { doc, sections, terms: explicitTerms };
}

// ============================================================================
// Pure Browser Decompression Helpers (PDF FlateDecode & PPTX ZIP deflate-raw)
// ============================================================================

async function decompressBytes(
  compressed: Uint8Array,
  format: "deflate" | "deflate-raw",
): Promise<Uint8Array | null> {
  if (typeof DecompressionStream === "undefined") return null;
  try {
    const ds = new DecompressionStream(format);
    const writer = ds.writable.getWriter();
    const copy = new Uint8Array(compressed.byteLength);
    copy.set(compressed);
    void writer.write(copy).catch(() => {});
    void writer.close().catch(() => {});

    const reader = ds.readable.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        chunks.push(value);
        total += value.byteLength;
        if (total > 25 * 1024 * 1024) break;
      }
    }
    const out = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      out.set(c, offset);
      offset += c.byteLength;
    }
    return out;
  } catch {
    return null;
  }
}

// ============================================================================
// PDF -> Website Format Extractor (Pure Browser, Zero External Worker)
// ============================================================================

function decodePdfLiteralString(raw: string): string {
  let out = "";
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch !== "\\") {
      out += ch;
      continue;
    }
    i += 1;
    if (i >= raw.length) break;
    const next = raw[i];
    if (next === "n") out += "\n";
    else if (next === "r") out += "\r";
    else if (next === "t") out += "\t";
    else if (next === "b") out += "\b";
    else if (next === "f") out += "\f";
    else if (next === "(" || next === ")" || next === "\\") out += next;
    else if (next >= "0" && next <= "7") {
      let oct = next;
      if (i + 1 < raw.length && raw[i + 1] >= "0" && raw[i + 1] <= "7") {
        oct += raw[++i];
      }
      if (i + 1 < raw.length && raw[i + 1] >= "0" && raw[i + 1] <= "7") {
        oct += raw[++i];
      }
      out += String.fromCharCode(parseInt(oct, 8));
    } else {
      out += next;
    }
  }
  return out;
}

function decodePdfHexString(
  hex: string,
  cmap: Map<number, string>,
): string {
  const clean = hex.replace(/\s+/g, "");
  if (clean.length === 0) return "";

  // UTF-16BE BOM
  if (/^FEFF/i.test(clean) && clean.length >= 8) {
    let text = "";
    for (let i = 4; i + 3 < clean.length; i += 4) {
      const code = parseInt(clean.slice(i, i + 4), 16);
      if (!Number.isNaN(code) && code > 0) text += String.fromCodePoint(code);
    }
    return text;
  }

  // Try 2-byte CMap first if CMap has 16-bit entries, else 1-byte
  if (cmap.size > 0 && clean.length % 4 === 0) {
    let mapped = "";
    let hits = 0;
    for (let i = 0; i + 3 < clean.length; i += 4) {
      const code16 = parseInt(clean.slice(i, i + 4), 16);
      const hit = cmap.get(code16);
      if (hit !== undefined) {
        mapped += hit;
        hits += 1;
      } else if (code16 >= 32 && code16 < 127) {
        mapped += String.fromCharCode(code16);
      }
    }
    if (hits > 0) return mapped;
  }

  let out = "";
  for (let i = 0; i + 1 < clean.length; i += 2) {
    const code = parseInt(clean.slice(i, i + 2), 16);
    const hit = cmap.get(code);
    if (hit !== undefined) {
      out += hit;
    } else if (code >= 32 && code <= 255) {
      out += String.fromCharCode(code);
    }
  }
  return out;
}

function parseToUnicodeCmap(streamText: string, cmap: Map<number, string>) {
  // <src> <dst> in beginbfchar ... endbfchar
  const bfcharBlocks = streamText.matchAll(/beginbfchar([\s\S]*?)endbfchar/g);
  for (const block of bfcharBlocks) {
    const pairs = block[1].matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g);
    for (const pair of pairs) {
      const src = parseInt(pair[1], 16);
      const dstHex = pair[2];
      let str = "";
      for (let i = 0; i + 3 < dstHex.length; i += 4) {
        str += String.fromCodePoint(parseInt(dstHex.slice(i, i + 4), 16));
      }
      if (!str && dstHex.length >= 2) {
        str = String.fromCodePoint(parseInt(dstHex, 16));
      }
      if (!Number.isNaN(src) && str) cmap.set(src, str);
    }
  }

  // <start> <end> <dstStart> in beginbfrange ... endbfrange
  const bfrangeBlocks = streamText.matchAll(/beginbfrange([\s\S]*?)endbfrange/g);
  for (const block of bfrangeBlocks) {
    const ranges = block[1].matchAll(
      /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g,
    );
    for (const r of ranges) {
      const start = parseInt(r[1], 16);
      const end = parseInt(r[2], 16);
      let dst = parseInt(r[3], 16);
      if (Number.isNaN(start) || Number.isNaN(end) || Number.isNaN(dst)) continue;
      for (let c = start; c <= end && c - start < 512; c++) {
        cmap.set(c, String.fromCodePoint(dst++));
      }
    }
  }
}

function extractTextFromPdfContentStream(
  content: string,
  cmap: Map<number, string>,
): { size: number; line: string }[] {
  const lines: { size: number; line: string }[] = [];
  const btBlocks = content.matchAll(/\bBT\b([\s\S]*?)\bET\b/g);

  for (const bt of btBlocks) {
    const body = bt[1];
    let fontSize = 11;
    let currentLine = "";

    const pushLine = () => {
      const cleaned = currentLine
        .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (cleaned) {
        lines.push({ size: fontSize, line: cleaned });
      }
      currentLine = "";
    };

    const tokenRe =
      /(\/[A-Za-z0-9_.-]+\s+-?\d+(?:\.\d+)?\s+Tf)|(-?\d+(?:\.\d+)?\s+-?\d+(?:\.\d+)?\s+T[dD])|(\bT\*)|(\[(?:[^\]\\]|\\.)*\]\s*TJ)|(\((?:[^()\\]|\\.)*\)\s*(?:Tj|'|"))|(<[0-9A-Fa-f\s]+>\s*Tj)/g;

    let m: RegExpExecArray | null;
    while ((m = tokenRe.exec(body)) !== null) {
      const tok = m[0];
      if (m[1]) {
        const szMatch = /(-?\d+(?:\.\d+)?)\s+Tf$/.exec(tok);
        if (szMatch) fontSize = Math.abs(parseFloat(szMatch[1])) || fontSize;
      } else if (m[2]) {
        const tdMatch = /(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+T[dD]$/.exec(tok);
        const dy = tdMatch ? parseFloat(tdMatch[2]) : 0;
        if (Math.abs(dy) > 1.5) pushLine();
      } else if (m[3]) {
        pushLine();
      } else if (m[4]) {
        // TJ array: [(Hello ) -120 (World) <0041>] TJ
        const inner = tok.slice(1, tok.lastIndexOf("]"));
        const subRe = /\((?:[^()\\]|\\.)*\)|<[0-9A-Fa-f\s]+>|-?\d+(?:\.\d+)?/g;
        let sm: RegExpExecArray | null;
        while ((sm = subRe.exec(inner)) !== null) {
          const piece = sm[0];
          if (piece.startsWith("(")) {
            currentLine += decodePdfLiteralString(piece.slice(1, -1));
          } else if (piece.startsWith("<")) {
            currentLine += decodePdfHexString(piece.slice(1, -1), cmap);
          } else {
            const kern = parseFloat(piece);
            if (kern < -180 && !currentLine.endsWith(" ")) {
              currentLine += " ";
            }
          }
        }
      } else if (m[5]) {
        const open = tok.indexOf("(");
        const close = tok.lastIndexOf(")");
        if (tok.endsWith("'") || tok.endsWith('"')) pushLine();
        if (open >= 0 && close > open) {
          currentLine += decodePdfLiteralString(tok.slice(open + 1, close));
        }
      } else if (m[6]) {
        const open = tok.indexOf("<");
        const close = tok.lastIndexOf(">");
        if (open >= 0 && close > open) {
          currentLine += decodePdfHexString(tok.slice(open + 1, close), cmap);
        }
      }
    }

    pushLine();
  }

  return lines;
}

export async function extractStructuredMarkdownFromPdfBytes(
  bytes: Uint8Array,
  fallbackTitle: string,
): Promise<{ markdown: string; extractedChars: number; pageEstimate: number }> {
  const latin1 = new TextDecoder("latin1").decode(bytes);
  const pageMatches = latin1.match(/\/Type\s*\/Page\b/g);
  const pageEstimate = Math.max(1, pageMatches?.length ?? 1);

  const decodedStreams: string[] = [];
  const cmap = new Map<number, string>();

  // Locate every `stream ... endstream` block
  let cursor = 0;
  while (cursor < latin1.length) {
    const streamIdx = latin1.indexOf("stream", cursor);
    if (streamIdx < 0) break;
    // Check header right before `stream`
    const headerSlice = latin1.slice(Math.max(0, streamIdx - 260), streamIdx);
    let dataStart = streamIdx + 6;
    if (latin1[dataStart] === "\r" && latin1[dataStart + 1] === "\n") {
      dataStart += 2;
    } else if (latin1[dataStart] === "\n" || latin1[dataStart] === "\r") {
      dataStart += 1;
    }

    const endIdx = latin1.indexOf("endstream", dataStart);
    if (endIdx < 0) break;

    let dataEnd = endIdx;
    if (latin1[dataEnd - 1] === "\n") dataEnd -= 1;
    if (latin1[dataEnd - 1] === "\r") dataEnd -= 1;

    const rawSlice = bytes.subarray(dataStart, Math.max(dataStart, dataEnd));
    const isFlate = /\/FlateDecode\b/.test(headerSlice);
    const isImage = /\/Subtype\s*\/Image\b/.test(headerSlice);

    if (!isImage && rawSlice.byteLength > 0 && rawSlice.byteLength < 8 * 1024 * 1024) {
      if (isFlate) {
        const inflated =
          (await decompressBytes(rawSlice, "deflate")) ??
          (await decompressBytes(rawSlice, "deflate-raw"));
        if (inflated && inflated.byteLength > 0) {
          const txt = new TextDecoder("latin1").decode(inflated);
          if (txt.includes("beginbfchar") || txt.includes("beginbfrange")) {
            parseToUnicodeCmap(txt, cmap);
          } else if (txt.includes("BT") && txt.includes("ET")) {
            decodedStreams.push(txt);
          }
        }
      } else {
        const txt = latin1.slice(dataStart, dataEnd);
        if (txt.includes("beginbfchar") || txt.includes("beginbfrange")) {
          parseToUnicodeCmap(txt, cmap);
        } else if (txt.includes("BT") && txt.includes("ET")) {
          decodedStreams.push(txt);
        }
      }
    }

    cursor = endIdx + 9;
  }

  const allLines: { size: number; line: string }[] = [];
  for (const st of decodedStreams) {
    allLines.push(...extractTextFromPdfContentStream(st, cmap));
  }

  // Filter readable lines (discard binary noise)
  const cleanLines = allLines.filter(({ line }) => {
    const alphaCount = (line.match(/[A-Za-z]/g) ?? []).length;
    return line.length >= 2 && alphaCount >= Math.min(2, Math.ceil(line.length * 0.25));
  });

  if (cleanLines.length === 0) {
    const fallbackMd = [
      `# ${fallbackTitle}`,
      `This uploaded PDF contains **${pageEstimate} page${pageEstimate === 1 ? "" : "s"}** of visual or scanned study material.`,
      `> Tip: Switch between **Web format** and **Original format** anytime using the format tabs above, or edit sections in the Module Editor to add custom study notes and flashcards.`,
    ].join("\n\n");
    return { markdown: fallbackMd, extractedChars: 0, pageEstimate };
  }

  // Compute median body font size so larger lines become native Section Headings
  const sortedSizes = cleanLines.map((l) => l.size).sort((a, b) => a - b);
  const medianSize = sortedSizes[Math.floor(sortedSizes.length / 2)] || 11;

  const mdBlocks: string[] = [];
  let paragraphBuf: string[] = [];

  const flushParagraph = () => {
    if (paragraphBuf.length === 0) return;
    const joined = paragraphBuf.join(" ").replace(/\s+/g, " ").trim();
    if (joined) mdBlocks.push(joined);
    paragraphBuf = [];
  };

  for (const { size, line } of cleanLines) {
    // Skip standalone page numbers
    if (/^(?:page\s+)?\d{1,4}$/i.test(line)) continue;

    const looksLikeHeading =
      (size >= medianSize * 1.22 && line.length <= 105 && !/[.;,]$/.test(line)) ||
      /^(?:CHAPTER|MODULE|UNIT|LESSON|SECTION|PART)\s+[0-9IVXLC]+/i.test(line) ||
      /^\d+(?:\.\d+)?\s+[A-Z][A-Za-z\s,&:-]{3,75}$/.test(line);

    if (looksLikeHeading) {
      flushParagraph();
      const level = size >= medianSize * 1.38 ? "#" : "##";
      mdBlocks.push(`${level} ${line}`);
      continue;
    }

    if (/^[•●▪◦*-]\s+/.test(line)) {
      flushParagraph();
      mdBlocks.push(`- ${line.replace(/^[•●▪◦*-]\s+/, "").trim()}`);
      continue;
    }

    paragraphBuf.push(line);
    if (/[.!?]$/.test(line) && paragraphBuf.join(" ").length >= 220) {
      flushParagraph();
    }
  }
  flushParagraph();

  const markdown = mdBlocks.join("\n\n");
  return {
    markdown,
    extractedChars: markdown.length,
    pageEstimate,
  };
}

// ============================================================================
// PPTX -> Website Format Extractor (Pure Browser ZIP + DrawingML XML Parser)
// ============================================================================

async function readZipTextEntries(
  bytes: Uint8Array,
  predicate: (name: string) => boolean,
): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

  // Locate End of Central Directory (EOCD: 0x06054b50)
  let eocdOffset = -1;
  const minSearch = Math.max(0, bytes.byteLength - 65557);
  for (let i = bytes.byteLength - 22; i >= minSearch; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset < 0) return out;

  const totalEntries = view.getUint16(eocdOffset + 10, true);
  const cdOffset = view.getUint32(eocdOffset + 16, true);

  let ptr = cdOffset;
  for (let e = 0; e < totalEntries && ptr + 46 <= bytes.byteLength; e++) {
    if (view.getUint32(ptr, true) !== 0x02014b50) break;
    const method = view.getUint16(ptr + 10, true);
    const compSize = view.getUint32(ptr + 20, true);
    const nameLen = view.getUint16(ptr + 28, true);
    const extraLen = view.getUint16(ptr + 30, true);
    const commentLen = view.getUint16(ptr + 32, true);
    const localHeaderOffset = view.getUint32(ptr + 42, true);

    const name = new TextDecoder("utf-8").decode(
      bytes.subarray(ptr + 46, ptr + 46 + nameLen),
    );
    ptr += 46 + nameLen + extraLen + commentLen;

    if (!predicate(name)) continue;
    if (localHeaderOffset + 30 > bytes.byteLength) continue;
    if (view.getUint32(localHeaderOffset, true) !== 0x04034b50) continue;

    const lNameLen = view.getUint16(localHeaderOffset + 26, true);
    const lExtraLen = view.getUint16(localHeaderOffset + 28, true);
    const dataStart = localHeaderOffset + 30 + lNameLen + lExtraLen;
    const compSlice = bytes.subarray(dataStart, dataStart + compSize);

    if (method === 0) {
      out.set(name, new TextDecoder("utf-8").decode(compSlice));
    } else if (method === 8) {
      const inflated = await decompressBytes(compSlice, "deflate-raw");
      if (inflated) {
        out.set(name, new TextDecoder("utf-8").decode(inflated));
      }
    }
  }

  return out;
}

async function convertPptxFileToWebFormat(
  file: File,
  moduleId: string,
): Promise<WebConversionResult> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const entries = await readZipTextEntries(
    bytes,
    (name) =>
      /^ppt\/slides\/slide\d+\.xml$/i.test(name) ||
      /^ppt\/notesSlides\/notesSlide\d+\.xml$/i.test(name),
  );

  const slideKeys = Array.from(entries.keys())
    .filter((k) => /^ppt\/slides\/slide\d+\.xml$/i.test(k))
    .sort((a, b) => {
      const na = parseInt(/\d+/.exec(a)?.[0] ?? "0", 10);
      const nb = parseInt(/\d+/.exec(b)?.[0] ?? "0", 10);
      return na - nb;
    });

  if (slideKeys.length === 0) {
    throw new Error("No readable slides were found inside that .pptx file.");
  }

  const parser = new DOMParser();
  const mdSections: string[] = [];
  const slideHtmlCards: string[] = [];
  let deckTitle = "";

  slideKeys.forEach((key, idx) => {
    const xml = entries.get(key) ?? "";
    const dom = parser.parseFromString(xml, "application/xml");
    const shapes = Array.from(dom.getElementsByTagName("p:sp"));

    let slideTitle = "";
    const bodyBullets: string[] = [];

    for (const sp of shapes) {
      const ph = sp.getElementsByTagName("p:ph")[0];
      const phType = ph?.getAttribute("type") ?? "";
      const isTitleShape =
        phType === "title" || phType === "ctrTitle" || (!slideTitle && idx === 0 && phType === "subTitle");

      const paragraphs = Array.from(sp.getElementsByTagName("a:p"));
      for (const p of paragraphs) {
        const runs = Array.from(p.getElementsByTagName("a:r"));
        let lineMd = "";
        for (const r of runs) {
          const t = r.getElementsByTagName("a:t")[0]?.textContent ?? "";
          if (!t) continue;
          const rPr = r.getElementsByTagName("a:rPr")[0];
          const isBold = rPr?.getAttribute("b") === "1" || rPr?.getAttribute("b") === "true";
          lineMd += isBold && !isTitleShape ? `**${t.trim()}** ` : `${t}`;
        }
        const cleaned = lineMd.replace(/\s+/g, " ").trim();
        if (!cleaned) continue;

        if (isTitleShape && !slideTitle) {
          slideTitle = cleaned.replace(/\*\*/g, "");
        } else {
          bodyBullets.push(cleaned);
        }
      }
    }

    const heading = slideTitle || `Slide ${idx + 1}`;
    if (!deckTitle && slideTitle) deckTitle = slideTitle;

    mdSections.push(
      `# ${heading}\n\n` +
        (bodyBullets.length > 0
          ? bodyBullets.map((b) => `- ${b}`).join("\n")
          : `Slide ${idx + 1} overview.`),
    );

    slideHtmlCards.push(
      `<section style="margin-bottom:24px;padding:20px 24px;border:1px solid #D5E2CB;border-radius:12px;background:#FAFDF8;">` +
        `<div style="font-size:0.7rem;font-weight:700;color:#245A1F;text-transform:uppercase;letter-spacing:0.06em;">Slide ${idx + 1}</div>` +
        `<h2 style="margin-top:6px;">${escapeHtml(heading)}</h2>` +
        (bodyBullets.length > 0
          ? `<ul>${bodyBullets
              .map(
                (b) =>
                  `<li>${escapeHtml(b.replace(/\*\*/g, ""))}</li>`,
              )
              .join("")}</ul>`
          : "") +
        `</section>`,
    );
  });

  const fallbackTitle =
    file.name
      .replace(/\.pptx$/i, "")
      .replace(/[-_]+/g, " ")
      .trim()
      .slice(0, 160) || "Uploaded Presentation";
  const resolvedTitle = (deckTitle || fallbackTitle).slice(0, 160);
  const { doc: rawDoc } = buildDocFromStructuredMarkdown(
    mdSections.join("\n\n"),
    moduleId,
  );
  const { doc, sections, terms } = enrichSectionsAndTerms(rawDoc, moduleId);

  return {
    moduleId,
    title: resolvedTitle,
    subtitle: `${slideKeys.length}-slide presentation converted to Website Format`,
    doc,
    sections,
    terms,
    warnings: [],
    originalFormat: buildPptxOriginalFormat({
      title: resolvedTitle,
      fileName: file.name,
      slidesHtml: slideHtmlCards.join("\n"),
    }),
  };
}

// ============================================================================
// HTML String -> Website Format Converter
// ============================================================================

export function convertHtmlStringToWebDoc(
  rawHtml: string,
  moduleId: string,
  fallbackTitle: string,
): {
  title: string;
  doc: DocNode;
  sections: SplitSection[];
  terms: WebConvertedTerm[];
} {
  const safe = sanitizeHtmlForIframe(rawHtml)
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<img[^>]*src="data:[^"]*"[^>]*>/gi, "");

  const titleMatch =
    /<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(safe) ??
    /<title[^>]*>([\s\S]*?)<\/title>/i.exec(safe);
  const detectedTitle = titleMatch
    ? titleMatch[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
    : "";

  const bodyMatch = /<body[^>]*>([\s\S]*?)<\/body>/i.exec(safe);
  let bodyHtml = bodyMatch ? bodyMatch[1] : safe;
  // Remove Original Paper Sheet wrapper metadata bar if re-converting from srcDoc
  bodyHtml = bodyHtml.replace(
    /<div class="doc-meta">[\s\S]*?<\/div>/gi,
    "",
  );
  bodyHtml = convertHtmlTablesToStructuredLists(bodyHtml);

  let baseDoc: DocNode;
  try {
    const json = stripUnsupportedMarks(
      generateJSON(bodyHtml, moduleExtensions()),
    );
    baseDoc = promoteHeadingsIfNeeded(
      sanitizeDoc(json, { profile: "module", moduleId }),
    );
  } catch {
    const plain = bodyHtml
      .replace(/<\/(h1|h2|h3|p|div|li|tr)>/gi, "\n")
      .replace(/<[^>]+>/g, " ");
    baseDoc = buildDocFromStructuredMarkdown(plain, moduleId).doc;
  }

  if (baseDoc.content.length === 0) {
    baseDoc = buildDocFromStructuredMarkdown(
      `# ${detectedTitle || fallbackTitle}\n\nConverted Website Format content.`,
      moduleId,
    ).doc;
  }

  const enriched = enrichSectionsAndTerms(baseDoc, moduleId);
  return {
    title: (detectedTitle || fallbackTitle).slice(0, 160),
    ...enriched,
  };
}

// ============================================================================
// Convert Uploaded File (`.pdf`, `.pptx`, `.html`, `.md`, `.txt`, `.json`) -> Web Format
// ============================================================================

export async function convertUploadedFileToWebFormat(
  file: File,
): Promise<WebConversionResult> {
  if (file.size > MAX_UPLOAD_MODULE_BYTES) {
    throw new Error("Uploaded module files must be 30 MB or smaller.");
  }

  const lower = file.name.toLowerCase();
  const moduleId = crypto.randomUUID();

  if (lower.endsWith(".pptx")) {
    return convertPptxFileToWebFormat(file, moduleId);
  }

  if (lower.endsWith(".pdf")) {
    const fallbackTitle =
      file.name
        .replace(/\.pdf$/i, "")
        .replace(/[-_]+/g, " ")
        .trim()
        .slice(0, 160) || "Uploaded PDF Module";

    const arrayBuf = await file.arrayBuffer();
    const bytes = new Uint8Array(arrayBuf);
    const [{ markdown, extractedChars, pageEstimate }, dataUrl] =
      await Promise.all([
        extractStructuredMarkdownFromPdfBytes(bytes, fallbackTitle),
        new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result ?? ""));
          reader.onerror = () => reject(new Error("Could not read PDF file."));
          reader.readAsDataURL(file);
        }),
      ]);

    const { title: pdfDetectedTitle, doc: rawDoc } =
      buildDocFromStructuredMarkdown(markdown, moduleId);
    const { doc, sections, terms } = enrichSectionsAndTerms(rawDoc, moduleId);
    const warnings: string[] = [];
    if (extractedChars === 0) {
      warnings.push(
        "This PDF appears to contain scanned images rather than selectable text; Original Format preserves every visual page.",
      );
    }

    return {
      moduleId,
      title: (pdfDetectedTitle || fallbackTitle).slice(0, 160),
      subtitle:
        extractedChars > 0
          ? `Converted from ${pageEstimate}-page PDF into ${sections.length} Website Format section${sections.length === 1 ? "" : "s"}`
          : `Uploaded ${pageEstimate}-page PDF study handout`,
      doc,
      sections,
      terms,
      warnings,
      originalFormat: {
        fileName: file.name,
        kind: "pdf",
        pdfDataUrl: dataUrl,
        rawText: markdown,
      },
    };
  }

  if (lower.endsWith(".html") || lower.endsWith(".htm")) {
    const rawHtml = await file.text();
    const fallbackTitle =
      file.name
        .replace(/\.(html|htm)$/i, "")
        .replace(/[-_]+/g, " ")
        .trim()
        .slice(0, 160) || "Uploaded HTML Module";
    const converted = convertHtmlStringToWebDoc(rawHtml, moduleId, fallbackTitle);

    return {
      moduleId,
      title: converted.title,
      subtitle: `Converted HTML module (${converted.sections.length} section${converted.sections.length === 1 ? "" : "s"})`,
      doc: converted.doc,
      sections: converted.sections,
      terms: converted.terms,
      warnings: [],
      originalFormat: buildHtmlOriginalFormat({
        title: converted.title,
        fileName: file.name,
        rawHtml,
      }),
    };
  }

  if (lower.endsWith(".md") || lower.endsWith(".markdown") || lower.endsWith(".txt")) {
    const text = await file.text();
    const fallbackTitle =
      file.name
        .replace(/\.(md|markdown|txt)$/i, "")
        .replace(/[-_]+/g, " ")
        .trim()
        .slice(0, 160) || "Uploaded Study Module";
    const { title: mdTitle, doc: rawDoc } = buildDocFromStructuredMarkdown(
      text,
      moduleId,
    );
    const resolvedTitle = (mdTitle || fallbackTitle).slice(0, 160);
    const { doc, sections, terms } = enrichSectionsAndTerms(rawDoc, moduleId);

    return {
      moduleId,
      title: resolvedTitle,
      subtitle: "",
      doc,
      sections,
      terms,
      warnings: [],
      originalFormat: buildMarkdownOrTextOriginalFormat({
        title: resolvedTitle,
        fileName: file.name,
        rawText: text,
      }),
    };
  }

  if (lower.endsWith(".json")) {
    const rawText = await file.text();
    const raw = JSON.parse(rawText) as Record<string, unknown>;
    const rawDoc = (raw.doc ?? raw) as unknown;
    const baseDoc = sanitizeDoc(rawDoc, { profile: "module", moduleId });
    const { doc, sections, terms } = enrichSectionsAndTerms(baseDoc, moduleId);
    const resolvedTitle =
      typeof raw.title === "string" && raw.title.trim()
        ? raw.title.trim().slice(0, 160)
        : file.name.replace(/\.json$/i, "").slice(0, 160);

    return {
      moduleId,
      title: resolvedTitle,
      subtitle: typeof raw.subtitle === "string" ? raw.subtitle : "",
      doc,
      sections,
      terms,
      warnings: [],
      originalFormat: buildJsonOriginalFormat({
        title: resolvedTitle,
        fileName: file.name,
        rawText,
      }),
    };
  }

  throw new Error(
    "Unsupported file format. Please upload a .docx, .pdf, .pptx, .md, .txt, .html, or .json module file (up to 30 MB).",
  );
}

// ============================================================================
// Convert an Already-Uploaded `UploadedOriginalFormat` -> Website Format On Demand
// ============================================================================

function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const commaIdx = dataUrl.indexOf(",");
  const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function convertExistingOriginalToWebFormat(params: {
  moduleId: string;
  currentTitle: string;
  originalFormat: UploadedOriginalFormat;
}): Promise<{
  doc: DocNode;
  sections: SplitSection[];
  terms: WebConvertedTerm[];
  convertedFromLabel: string;
}> {
  const { moduleId, currentTitle, originalFormat } = params;

  if (originalFormat.kind === "pdf") {
    if (originalFormat.rawText && originalFormat.rawText.trim().length > 40) {
      const { doc: rawDoc } = buildDocFromStructuredMarkdown(
        originalFormat.rawText,
        moduleId,
      );
      const { doc, sections, terms } = enrichSectionsAndTerms(rawDoc, moduleId);
      return {
        doc,
        sections,
        terms,
        convertedFromLabel: `PDF (${originalFormat.fileName})`,
      };
    }

    if (originalFormat.pdfDataUrl) {
      const bytes = dataUrlToUint8Array(originalFormat.pdfDataUrl);
      const { markdown } = await extractStructuredMarkdownFromPdfBytes(
        bytes,
        currentTitle,
      );
      const { doc: rawDoc } = buildDocFromStructuredMarkdown(markdown, moduleId);
      const { doc, sections, terms } = enrichSectionsAndTerms(rawDoc, moduleId);
      return {
        doc,
        sections,
        terms,
        convertedFromLabel: `PDF (${originalFormat.fileName})`,
      };
    }
  }

  if (originalFormat.rawText && originalFormat.kind !== "html") {
    const { doc: rawDoc } = buildDocFromStructuredMarkdown(
      originalFormat.rawText,
      moduleId,
    );
    const { doc, sections, terms } = enrichSectionsAndTerms(rawDoc, moduleId);
    return {
      doc,
      sections,
      terms,
      convertedFromLabel: originalFormat.fileName,
    };
  }

  if (originalFormat.srcDoc) {
    const converted = convertHtmlStringToWebDoc(
      originalFormat.srcDoc,
      moduleId,
      currentTitle,
    );
    return {
      doc: converted.doc,
      sections: converted.sections,
      terms: converted.terms,
      convertedFromLabel: originalFormat.fileName,
    };
  }

  const fallback = buildDocFromStructuredMarkdown(
    `# ${currentTitle}\n\nConverted to Website Format.`,
    moduleId,
  );
  const enriched = enrichSectionsAndTerms(fallback.doc, moduleId);
  return {
    ...enriched,
    convertedFromLabel: originalFormat.fileName,
  };
}
