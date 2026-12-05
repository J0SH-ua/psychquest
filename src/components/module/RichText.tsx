import type { ReactNode } from "react";
import { normalizeTerm } from "@/lib/content/normalize";
import {
  isSafeHref,
  type BlockNode,
  type DocNode,
  type InlineNode,
  type Mark,
} from "@/lib/content/schema";
import { moduleImageUrl } from "@/lib/images/url";

/**
 * Renders stored TipTap JSON as React elements for whitelisted node types
 * only. Never uses dangerouslySetInnerHTML, so module content cannot inject
 * markup or scripts. Unknown nodes are skipped.
 */
export function RichText({
  doc,
  termSet,
  skipLeadingH1 = false,
  variant = "body",
  onTermSelect,
}: {
  doc: unknown;
  termSet?: Set<string>;
  /** When the reader already renders the section's H1 heading above the body, skip a leading level-1 heading node so it isn't duplicated. */
  skipLeadingH1?: boolean;
  variant?: "body" | "footer";
  onTermSelect?: (normalizedTerm: string, rawText: string) => void;
}) {
  const d = doc as DocNode | null;
  if (!d || d.type !== "doc" || !Array.isArray(d.content)) return null;

  const blocks =
    skipLeadingH1 &&
    d.content.length > 0 &&
    d.content[0]?.type === "heading" &&
    d.content[0].attrs?.level === 1
      ? d.content.slice(1)
      : d.content;

  if (blocks.length === 0) return null;

  return (
    <div
      className={
        variant === "footer"
          ? "space-y-2 text-xs leading-relaxed text-[#606F49] sm:text-sm"
          : "space-y-4 text-[15px] leading-[1.75] text-[#2F3E2B] sm:text-base sm:leading-[1.8]"
      }
    >
      {renderBlocks(blocks, termSet, onTermSelect)}
    </div>
  );
}

function renderBlocks(
  nodes: BlockNode[],
  terms?: Set<string>,
  onTermSelect?: (normalizedTerm: string, rawText: string) => void,
): ReactNode[] {
  return nodes.map((n, i) => renderBlock(n, i, terms, onTermSelect));
}

function renderBlock(
  n: BlockNode,
  key: number,
  terms?: Set<string>,
  onTermSelect?: (normalizedTerm: string, rawText: string) => void,
): ReactNode {
  switch (n?.type) {
    case "paragraph":
      return (
        <p key={key} className="break-words">
          {renderInline(n.content, terms, onTermSelect)}
        </p>
      );
    case "heading": {
      const content = renderInline(n.content, terms, onTermSelect);
      if (n.attrs?.level === 1) {
        return (
          <h2
            key={key}
            id={n.attrs.sectionId ? `section-${n.attrs.sectionId}` : undefined}
            data-section-id={n.attrs.sectionId ?? undefined}
            className="mt-2 text-xl font-bold text-[#0F2E12] sm:text-2xl"
          >
            {content}
          </h2>
        );
      }
      if (n.attrs?.level === 2) {
        return (
          <h3
            key={key}
            className="pt-2 text-lg font-bold text-[#0F2E12] sm:text-xl"
          >
            {content}
          </h3>
        );
      }
      return (
        <h4
          key={key}
          className="pt-1 text-base font-semibold text-[#0F2E12] sm:text-lg"
        >
          {content}
        </h4>
      );
    }
    case "bulletList":
      return (
        <ul key={key} className="list-disc space-y-2 pl-5 marker:text-[#3F7A2E]">
          {(n.content ?? []).map((li, j) => (
            <li key={j} className="pl-1">
              {renderBlocks(li.content ?? [], terms, onTermSelect)}
            </li>
          ))}
        </ul>
      );
    case "orderedList":
      return (
        <ol
          key={key}
          start={Number.isInteger(n.attrs?.start) ? n.attrs?.start : undefined}
          className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-[#245A1F]"
        >
          {(n.content ?? []).map((li, j) => (
            <li key={j} className="pl-1">
              {renderBlocks(li.content ?? [], terms, onTermSelect)}
            </li>
          ))}
        </ol>
      );
    case "blockquote":
      return (
        <blockquote
          key={key}
          className="rounded-2xl border border-[#ddead1] bg-[#F4F7F1] px-4 py-3.5 text-sm italic text-[#245A1F] sm:px-5"
        >
          {renderBlocks(n.content ?? [], terms, onTermSelect)}
        </blockquote>
      );
    case "horizontalRule":
      return <hr key={key} className="my-6 border-[#EEF3E9]" />;
    case "image": {
      const src = moduleImageUrl(n.attrs?.path);
      if (!src) return null;
      return (
        <figure
          key={key}
          className="my-5 overflow-hidden rounded-2xl border border-[#ddead1] bg-[#F8FAF6]"
        >
          <div className="overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element -- Supabase CDN, no Next image optimizer */}
            <img
              src={src}
              alt={n.attrs.alt ?? ""}
              width={n.attrs.width ?? undefined}
              height={n.attrs.height ?? undefined}
              loading="lazy"
              decoding="async"
              data-sr-zoom=""
              data-sr-zoom-min="0.96"
              data-sr-zoom-max="1.03"
              className="h-auto w-full object-cover"
            />
          </div>
          {n.attrs.caption ? (
            <figcaption className="border-t border-[#EEF3E9] px-4 py-2.5 text-xs text-[#606F49]">
              {n.attrs.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    }
    default:
      return null;
  }
}

function renderInline(
  nodes: InlineNode[] | undefined,
  terms?: Set<string>,
  onTermSelect?: (normalizedTerm: string, rawText: string) => void,
): ReactNode[] {
  return (nodes ?? []).map((n, i) => {
    if (n.type === "hardBreak") return <br key={i} />;
    if (n.type !== "text" || typeof n.text !== "string") return null;
    return applyMarks(n.text, n.marks ?? [], i, terms, onTermSelect);
  });
}

function applyMarks(
  text: string,
  marks: Mark[],
  key: number,
  terms?: Set<string>,
  onTermSelect?: (normalizedTerm: string, rawText: string) => void,
): ReactNode {
  let node: ReactNode = text;
  for (const m of marks) {
    switch (m.type) {
      case "bold": {
        const normalized = normalizeTerm(text);
        if (terms && terms.has(normalized)) {
          node = onTermSelect ? (
            <button
              type="button"
              data-term=""
              onClick={() => onTermSelect(normalized, text)}
              className="inline rounded-md bg-[#E2F0DA] px-1.5 py-0.5 text-left font-bold text-[#0F2E12] transition-colors duration-150 hover:bg-[#CFE4C3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F7A2E] cursor-pointer"
            >
              {node}
            </button>
          ) : (
            <mark
              data-term=""
              className="rounded-md bg-[#E2F0DA] px-1.5 py-0.5 font-bold text-[#0F2E12]"
            >
              {node}
            </mark>
          );
        } else {
          node = <strong className="font-bold text-[#0F2E12]">{node}</strong>;
        }
        break;
      }
      case "italic":
        node = <em className="italic">{node}</em>;
        break;
      case "underline":
        node = <u className="underline decoration-[#6E9A47] underline-offset-2">{node}</u>;
        break;
      case "link":
        if (isSafeHref(m.attrs?.href)) {
          node = (
            <a
              href={m.attrs.href}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="font-semibold text-[#245A1F] underline decoration-[#87ab69] underline-offset-2 hover:text-[#3F7A2E]"
            >
              {node}
            </a>
          );
        }
        break;
    }
  }
  return <span key={key}>{node}</span>;
}
