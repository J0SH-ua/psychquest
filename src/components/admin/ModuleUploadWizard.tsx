"use client";

import React, { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  BookMarked,
  Check,
  CheckCircle2,
  FileText,
  FileUp,
  Layers,
  Loader2,
  RotateCcw,
  Sparkles,
  Upload,
  Wand2,
  X,
} from "lucide-react";
import {
  createModule,
  saveModuleContent,
  setStatus,
} from "@/actions/modules";
import { AnimatedSelect } from "@/components/ui/AnimatedSelect";
import { CompactStatusSkeleton } from "@/components/ui/AnimatedSkeleton";
import {
  AnimatedContentSwap,
  BlurText,
  CountUp,
  GlidingTabs,
} from "@/components/ui/MotionPrimitives";
import { clearWorking, notifyWorking } from "@/components/ui/NavigationFeedback";
import {
  convertExistingOriginalToWebFormat,
  convertUploadedFileToWebFormat,
  MAX_UPLOAD_MODULE_BYTES,
} from "@/lib/content/convert-to-web";
import { importDocx } from "@/lib/content/docx-import";
import { extractBoldTerms } from "@/lib/content/extract-terms";
import { normalizeTerm, slugify } from "@/lib/content/normalize";
import {
  buildDocxOriginalFormat,
  saveUploadedOriginalFormatRecord,
  type UploadedOriginalFormat,
} from "@/lib/content/original-format";
import {
  sanitizeDoc,
  type BlockNode,
  type DocNode,
  type InlineNode,
} from "@/lib/content/schema";
import { splitSections } from "@/lib/content/split-sections";
import { RichText } from "@/components/module/RichText";
import {
  savePreviewUploadedModule,
  type PreviewUploadedModule,
} from "@/lib/preview-store";
import type { DifficultyLevel, ExamPeriod } from "@/types/db";

type ParsedUpload = {
  moduleId: string;
  fileName: string;
  title: string;
  subtitle: string;
  doc: DocNode;
  sections: {
    id: string;
    position: number;
    title: string | null;
    content: DocNode;
  }[];
  terms: {
    term: string;
    normalized: string;
    sentence: string | null;
  }[];
  imagesCount: number;
  warnings: string[];
  originalFormat: UploadedOriginalFormat;
};

function parseInlineMarkdown(line: string): InlineNode[] {
  const out: InlineNode[] = [];
  const regex = /(\*\*([^*]+)\*\*|\*([^*]+)\*)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIdx) {
      out.push({ type: "text", text: line.slice(lastIdx, match.index) });
    }
    if (match[2] !== undefined) {
      out.push({
        type: "text",
        text: match[2],
        marks: [{ type: "bold" }],
      });
    } else if (match[3] !== undefined) {
      out.push({
        type: "text",
        text: match[3],
        marks: [{ type: "italic" }],
      });
    }
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < line.length) {
    out.push({ type: "text", text: line.slice(lastIdx) });
  }
  return out.length > 0 ? out : [{ type: "text", text: line }];
}

function parseMarkdownOrTextToDoc(raw: string, moduleId: string): {
  title: string;
  doc: DocNode;
} {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const blocks: BlockNode[] = [];
  let detectedTitle = "";
  let bulletBuffer: BlockNode[][] = [];

  const flushBullets = () => {
    if (bulletBuffer.length === 0) return;
    blocks.push({
      type: "bulletList",
      content: bulletBuffer.map((content) => ({
        type: "listItem",
        content,
      })),
    });
    bulletBuffer = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushBullets();
      continue;
    }

    if (line.startsWith("# ")) {
      flushBullets();
      const headingText = line.slice(2).trim();
      if (!detectedTitle) {
        detectedTitle = headingText;
      }
      blocks.push({
        type: "heading",
        attrs: { level: 1, sectionId: null },
        content: [{ type: "text", text: headingText }],
      });
      continue;
    }

    if (line.startsWith("## ")) {
      flushBullets();
      blocks.push({
        type: "heading",
        attrs: { level: 2, sectionId: null },
        content: [{ type: "text", text: line.slice(3).trim() }],
      });
      continue;
    }

    if (line.startsWith("### ")) {
      flushBullets();
      blocks.push({
        type: "heading",
        attrs: { level: 3, sectionId: null },
        content: [{ type: "text", text: line.slice(4).trim() }],
      });
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      bulletBuffer.push([
        {
          type: "paragraph",
          content: parseInlineMarkdown(line.slice(2).trim()),
        },
      ]);
      continue;
    }

    flushBullets();
    blocks.push({
      type: "paragraph",
      content: parseInlineMarkdown(line),
    });
  }

  flushBullets();

  // Ensure at least one Heading 1 exists so splitSections creates clean sections
  const hasH1 = blocks.some(
    (b) => b.type === "heading" && b.attrs.level === 1,
  );
  if (!hasH1 && blocks.length > 0) {
    blocks.unshift({
      type: "heading",
      attrs: { level: 1, sectionId: null },
      content: [{ type: "text", text: "Core Concepts" }],
    });
  }

  const sanitized = sanitizeDoc(
    { type: "doc", content: blocks },
    { profile: "module", moduleId },
  );

  return {
    title: detectedTitle,
    doc: sanitized,
  };
}

const SAMPLE_PSYCH_MARKDOWN = `# Memory Encoding & Consolidation
Human memory transforms sensory input into durable mental representations through **encoding**, **storage**, and **retrieval**. Deep semantic processing known as **elaborative rehearsal** links new concepts to existing knowledge networks far more effectively than simple repetition.

- **Acoustic encoding** captures sound patterns and phonological loops.
- **Semantic encoding** processes meaning and conceptual relationships.

# Working Memory & Long-Term Systems
According to Baddeley's multicomponent model, **working memory** coordinates active mental manipulation through a **central executive**, a **phonological loop**, and a **visuospatial sketchpad**. Over hours and sleep cycles, hippocampal **synaptic consolidation** stabilizes fragile traces into **long-term potentiation** across cortical networks.
`;

const DIFFICULTY_OPTIONS: { value: DifficultyLevel | ""; label: string }[] = [
  { value: "", label: "Unspecified" },
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const EXAM_PERIODS: { id: ExamPeriod; label: string }[] = [
  { id: "prelims", label: "Prelims" },
  { id: "midterms", label: "Midterms" },
  { id: "finals", label: "Finals" },
];

export function ModuleUploadWizard({
  isPreviewMode,
  subjects = [],
  onClose,
  onUploaded,
}: {
  isPreviewMode: boolean;
  subjects?: { id: string; name: string; categoryName?: string }[];
  onClose?: () => void;
  onUploaded?: (mod: PreviewUploadedModule) => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [parsed, setParsed] = useState<ParsedUpload | null>(null);
  const [pending, startTransition] = useTransition();

  // Configurable metadata before saving
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [difficulty, setDifficulty] = useState<DifficultyLevel | "">(
    "intermediate",
  );
  const [yearLevels, setYearLevels] = useState<number[]>([1, 2]);
  const [examPeriods, setExamPeriods] = useState<ExamPeriod[]>(["midterms"]);
  const [tagsText, setTagsText] = useState("Psychology, Study Guide");
  const [previewFormatTab, setPreviewFormatTab] = useState<"web" | "original">(
    "web",
  );
  const [autoConvertToWeb, setAutoConvertToWeb] = useState(true);
  const [convertingToWeb, setConvertingToWeb] = useState(false);
  const [convertedBadge, setConvertedBadge] = useState<string | null>(null);

  function hydrateParsedResult(next: ParsedUpload, badge?: string | null) {
    setParsed(next);
    setTitle(next.title);
    setSubtitle(next.subtitle);
    setPreviewFormatTab(autoConvertToWeb ? "web" : "original");
    setConvertedBadge(badge ?? null);
    setError(null);
  }

  async function processFile(file: File) {
    setError(null);
    if (file.size > MAX_UPLOAD_MODULE_BYTES) {
      setError("Uploaded module files must be 30 MB or smaller (≤ 30 MB).");
      return;
    }

    const lower = file.name.toLowerCase();
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    setParsing(true);
    notifyWorking(
      autoConvertToWeb
        ? `Converting ${file.name} (${sizeMb} MB) to Website Format…`
        : `Uploading ${file.name} (${sizeMb} MB)…`,
    );

    try {
      if (lower.endsWith(".docx")) {
        const res = await importDocx(file);
        const split = splitSections(res.doc).map((s, idx) => ({
          id: s.id ?? crypto.randomUUID(),
          position: idx,
          title: s.title,
          content: s.content,
          content_text: s.content_text,
        }));
        const extracted = extractBoldTerms(split);
        hydrateParsedResult(
          {
            moduleId: res.moduleId,
            fileName: file.name,
            title: res.title,
            subtitle: `Converted Word .docx (${sizeMb} MB) to Website Format`,
            doc: res.doc,
            sections: split,
            terms: extracted.map((t) => ({
              term: t.term,
              normalized: t.normalized,
              sentence: t.sentence,
            })),
            imagesCount: res.stats.images,
            warnings: res.warnings,
            originalFormat: buildDocxOriginalFormat({
              title: res.title,
              fileName: file.name,
              originalHtml: res.originalHtml,
            }),
          },
          "Converted to Website Format",
        );
      } else if (
        lower.endsWith(".pdf") ||
        lower.endsWith(".pptx") ||
        lower.endsWith(".md") ||
        lower.endsWith(".markdown") ||
        lower.endsWith(".txt") ||
        lower.endsWith(".html") ||
        lower.endsWith(".htm") ||
        lower.endsWith(".json")
      ) {
        if (!autoConvertToWeb && lower.endsWith(".pdf")) {
          // Original-format-first mode: keep lightweight stub until user clicks "Convert to Website Format"
          const moduleId = crypto.randomUUID();
          const fallbackTitle =
            file.name
              .replace(/\.pdf$/i, "")
              .replace(/[-_]+/g, " ")
              .trim()
              .slice(0, 160) || "Uploaded PDF Module";
          const dataUrl = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result ?? ""));
            reader.onerror = () => reject(new Error("Could not read PDF file."));
            reader.readAsDataURL(file);
          });
          const introText = `# ${fallbackTitle}\n\nThis module was uploaded in **Original PDF Format** (${file.name}). Click **Convert to Website Format** at any time to extract structured sections and bold key terms.`;
          const { doc } = parseMarkdownOrTextToDoc(introText, moduleId);
          const split = splitSections(doc).map((s, idx) => ({
            id: s.id ?? crypto.randomUUID(),
            position: idx,
            title: s.title,
            content: s.content,
            content_text: s.content_text,
          }));
          hydrateParsedResult(
            {
              moduleId,
              fileName: file.name,
              title: fallbackTitle,
              subtitle: `Uploaded PDF study handout (${sizeMb} MB)`,
              doc,
              sections: split,
              terms: [],
              imagesCount: 0,
              warnings: [],
              originalFormat: {
                fileName: file.name,
                kind: "pdf",
                pdfDataUrl: dataUrl,
              },
            },
            null,
          );
        } else {
          const web = await convertUploadedFileToWebFormat(file);
          const mappedSections = web.sections.map((s, idx) => ({
            id: s.id ?? crypto.randomUUID(),
            position: idx,
            title: s.title,
            content: s.content,
            content_text: s.content_text,
          }));
          hydrateParsedResult(
            {
              moduleId: web.moduleId,
              fileName: file.name,
              title: web.title,
              subtitle: web.subtitle,
              doc: web.doc,
              sections: mappedSections,
              terms: web.terms,
              imagesCount: 0,
              warnings: web.warnings,
              originalFormat: web.originalFormat ?? {
                fileName: file.name,
                kind: "text",
                srcDoc: "",
              },
            },
            "Converted to Website Format",
          );
        }
      } else {
        setError(
          "Unsupported file format. Please upload a .docx, .pdf, .pptx, .md, .txt, .html, or .json module file (≤ 30 MB).",
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not parse or convert that module file.",
      );
    } finally {
      setParsing(false);
      clearWorking();
    }
  }

  async function handleConvertParsedToWebFormat() {
    if (!parsed) return;
    setConvertingToWeb(true);
    notifyWorking(`Converting ${parsed.fileName} into Website Format…`);
    try {
      const res = await convertExistingOriginalToWebFormat({
        moduleId: parsed.moduleId,
        currentTitle: title.trim() || parsed.title,
        originalFormat: parsed.originalFormat,
      });
      const mappedSections = res.sections.map((s, idx) => ({
        id: s.id ?? crypto.randomUUID(),
        position: idx,
        title: s.title,
        content: s.content,
        content_text: s.content_text,
      }));
      setParsed({
        ...parsed,
        doc: res.doc,
        sections: mappedSections,
        terms: res.terms,
      });
      setPreviewFormatTab("web");
      setConvertedBadge(
        `Converted ${res.sections.length} section${res.sections.length === 1 ? "" : "s"} & ${res.terms.length} key term${res.terms.length === 1 ? "" : "s"} to Website Format`,
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not convert original document to Website Format.",
      );
    } finally {
      setConvertingToWeb(false);
      clearWorking();
    }
  }

  function handleLoadSample() {
    const sampleBlob = new File(
      [SAMPLE_PSYCH_MARKDOWN],
      "Memory-Encoding-and-Consolidation.md",
      { type: "text/markdown" },
    );
    void processFile(sampleBlob);
  }

  function handleCommit(publishImmediately: boolean) {
    if (!parsed) return;
    const cleanTitle = title.trim() || parsed.title || "Uploaded Module";
    const parsedTags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 12);

    setError(null);

    if (isPreviewMode) {
      const selectedSub = subjects.find((s) => s.id === subjectId);
      const slug = `uploaded-${slugify(cleanTitle)}-${parsed.moduleId.slice(0, 6)}`;
      const saved = savePreviewUploadedModule({
        id: parsed.moduleId,
        slug,
        title: cleanTitle,
        subtitle: subtitle.trim() || null,
        subjectName: selectedSub?.name ?? "Cognitive Psychology",
        categoryName: selectedSub?.categoryName ?? "Core Psychology",
        difficulty: difficulty || null,
        year_levels: yearLevels,
        exam_periods: examPeriods,
        authors: ["PsychQuest Faculty"],
        tags: parsedTags,
        status: publishImmediately ? "published" : "draft",
        doc: parsed.doc,
        sections: parsed.sections,
        terms: parsed.terms.map((t, idx) => ({
          id: `${parsed.moduleId}-term-${idx}`,
          section_id: parsed.sections[0]?.id ?? "",
          term: t.term,
          normalized: normalizeTerm(t.term),
          definition: null,
          sentence: t.sentence,
        })),
        originalFormat: parsed.originalFormat,
        created_at: new Date().toISOString(),
      });
      saveUploadedOriginalFormatRecord({
        id: saved.id,
        slug: saved.slug,
        originalFormat: parsed.originalFormat,
      });

      onUploaded?.(saved);
      notifyWorking(
        publishImmediately
          ? `Opening ${cleanTitle}…`
          : `Opening editor for ${cleanTitle}…`,
      );
      if (publishImmediately) {
        router.push(`/study/${saved.slug}`);
      } else {
        router.push(`/admin/modules/${saved.id}/edit`);
      }
      return;
    }

    notifyWorking(
      publishImmediately
        ? `Uploading & publishing ${cleanTitle}…`
        : `Saving draft ${cleanTitle}…`,
    );
    startTransition(async () => {
      const created = await createModule({
        id: parsed.moduleId,
        title: cleanTitle,
        doc: parsed.doc,
      });
      if (!created.ok) {
        clearWorking();
        setError(created.message);
        return;
      }

      const savedMeta = await saveModuleContent({
        moduleId: created.data.id,
        expectedUpdatedAt: created.data.updatedAt,
        meta: {
          title: cleanTitle,
          subtitle: subtitle.trim() || null,
          subject_id: subjectId || null,
          difficulty: difficulty || null,
          year_levels: yearLevels,
          exam_periods: examPeriods,
          cover_path: null,
          footer: null,
          question_mix: "auto_and_manual",
          authors: [],
          tags: parsedTags,
        },
        doc: parsed.doc,
      });

      if (!savedMeta.ok) {
        setError(savedMeta.message);
        return;
      }

      saveUploadedOriginalFormatRecord({
        id: created.data.id,
        slug: created.data.slug,
        originalFormat: parsed.originalFormat,
      });

      if (publishImmediately) {
        const pub = await setStatus({
          moduleId: created.data.id,
          status: "published",
        });
        if (!pub.ok) {
          setError(pub.message);
          return;
        }
        router.push(`/study/${created.data.slug}`);
      } else {
        router.push(`/admin/modules/${created.data.id}/edit`);
      }
    });
  }

  return (
    <div className="rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card sm:p-7">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EEF3E9] text-[#245A1F]">
            <Upload className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <BlurText
              as="h2"
              text={
                parsed
                  ? "Review uploaded module"
                  : "Upload psychology module"
              }
              triggerKey={parsed ? "review" : "dropzone"}
              className="text-lg font-bold text-[#0F2E12] sm:text-xl"
            />
            <p className="mt-0.5 text-xs leading-relaxed text-[#606F49] sm:text-sm">
              Upload Word (<code className="font-mono">.docx</code>), PDF (
              <code className="font-mono">.pdf</code>), PowerPoint (
              <code className="font-mono">.pptx</code>), Markdown (
              <code className="font-mono">.md</code>), HTML, or JSON up to{" "}
              <strong>30 MB</strong> and convert to Website Format automatically.
            </p>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close upload dialog"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#ddead1] bg-[#F8FAF6] text-[#4b6043] transition-colors hover:bg-[#EEF3E9] cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800 sm:text-sm"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>{error}</span>
        </div>
      )}

      {/* Animated Stage Switch */}
      <AnimatedContentSwap
        swapKey={parsing ? "parsing" : parsed ? parsed.moduleId : "dropzone"}
        direction="fade"
        className="mt-5"
      >
        {parsing ? (
          <div className="rounded-2xl border border-[#c7ddb5] bg-[#F8FAF6] py-6">
            <CompactStatusSkeleton
              compact
              label="Parsing uploaded module"
              sublabel="Extracting sections, preserving original format, and indexing bold key terms..."
            />
          </div>
        ) : !parsed ? (
          <div>
            {/* Interactive Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const f = e.dataTransfer.files?.[0];
                if (f) void processFile(f);
              }}
              onClick={() => inputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  inputRef.current?.click();
                }
              }}
              className={`group flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-10 text-center transition-all duration-240 ease-[var(--pq-ease-out)] cursor-pointer ${
                dragActive
                  ? "scale-[1.01] border-[#245A1F] bg-[#EEF3E9]"
                  : "border-[#b3cf99] bg-[#FAFDF8] hover:border-[#3F7A2E] hover:bg-[#F3F8EE]"
              }`}
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-[#c7ddb5] bg-white text-[#245A1F] shadow-2xs transition-transform duration-240 ease-[var(--pq-ease-out)] ${
                  dragActive ? "-translate-y-1 scale-105" : "group-hover:-translate-y-0.5"
                }`}
              >
                <FileUp className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
              </span>

              <p className="mt-4 text-sm font-bold text-[#0F2E12] sm:text-base">
                Drop your module file here, or click to browse
              </p>
              <p className="mt-1 text-xs text-[#606F49]">
                Supports <strong>.docx</strong>, <strong>.pdf</strong>,{" "}
                <strong>.pptx</strong>, <strong>.md</strong>,{" "}
                <strong>.txt</strong>, <strong>.html</strong>, and{" "}
                <strong>.json</strong> up to <strong>30 MB</strong> (≤ 30 MB)
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {[
                  ".DOCX Word",
                  ".PDF Handout",
                  ".PPTX Slides",
                  ".MD Markdown",
                  ".TXT Notes",
                  ".HTML Page",
                  ".JSON Package",
                ].map((fmt) => (
                  <span
                    key={fmt}
                    className="rounded-full border border-[#ddead1] bg-white px-3 py-1 text-[11px] font-semibold text-[#4b6043]"
                  >
                    {fmt}
                  </span>
                ))}
              </div>

              <input
                ref={inputRef}
                type="file"
                accept=".docx,.pdf,.pptx,.md,.markdown,.txt,.html,.htm,.json,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/pdf,text/markdown,text/plain,text/html,application/json"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void processFile(f);
                  e.target.value = "";
                }}
              />
            </div>

            {/* Website Format Auto-Conversion Option */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#c7ddb5] bg-[#FAFDF8] px-4 py-3">
              <div className="flex items-start gap-2.5">
                <Wand2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#245A1F]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold text-[#0F2E12]">
                    Convert uploaded file to PsychQuest Website Format
                  </p>
                  <p className="text-[11px] text-[#606F49]">
                    Automatically extracts structured sections, headings, lists,
                    and bolded psychology key terms (while also keeping Original
                    Format).
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={autoConvertToWeb}
                onClick={() => setAutoConvertToWeb((v) => !v)}
                className={`inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                  autoConvertToWeb
                    ? "border-[#245A1F] bg-[#245A1F] text-white"
                    : "border-[#c7ddb5] bg-white text-[#4b6043] hover:bg-[#EEF3E9]"
                }`}
              >
                <Check
                  className={`h-3.5 w-3.5 transition-opacity ${
                    autoConvertToWeb ? "opacity-100" : "opacity-40"
                  }`}
                  strokeWidth={2.4}
                  aria-hidden="true"
                />
                <span>
                  {autoConvertToWeb ? "Auto-convert ON" : "Original first"}
                </span>
              </button>
            </div>

            {/* Quick Sample Handout Loader for 1-click live testing */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#ddead1] bg-[#F4F7F1] px-4 py-3">
              <div className="flex items-center gap-2 text-xs text-[#4b6043]">
                <Sparkles
                  className="h-4 w-4 shrink-0 text-[#245A1F]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>
                  Want to preview the upload pipeline right away without a local
                  file?
                </span>
              </div>
              <button
                type="button"
                onClick={handleLoadSample}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#c7ddb5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#245A1F] transition-colors hover:bg-[#EEF3E9] cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Try sample handout</span>
              </button>
            </div>
          </div>
        ) : (
          /* STAGE 2: REVIEW EXTRACTED SECTIONS, TERMS & METADATA */
          <div className="space-y-5">
            {/* File badge + Reset */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#b3cf99] bg-[#EEF3E9] px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#245A1F]"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span className="break-words text-xs font-semibold text-[#0F2E12] sm:text-sm">
                  Parsed <code className="font-mono">{parsed.fileName}</code>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setParsed(null)}
                className="inline-flex min-h-8 items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-[#245A1F] hover:bg-[#F4F7F1] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Choose another file</span>
              </button>
            </div>

            {/* Extraction Counters */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl border border-[#ddead1] bg-[#FAFDF8] p-3.5 text-center">
                <CountUp
                  value={parsed.sections.length}
                  className="text-xl font-bold text-[#0F2E12] sm:text-2xl"
                />
                <p className="mt-0.5 text-[11px] font-semibold text-[#606F49] sm:text-xs">
                  Sections split
                </p>
              </div>
              <div className="rounded-2xl border border-[#ddead1] bg-[#FAFDF8] p-3.5 text-center">
                <CountUp
                  value={parsed.terms.length}
                  className="text-xl font-bold text-[#245A1F] sm:text-2xl"
                />
                <p className="mt-0.5 text-[11px] font-semibold text-[#606F49] sm:text-xs">
                  Bold key terms
                </p>
              </div>
              <div className="rounded-2xl border border-[#ddead1] bg-[#FAFDF8] p-3.5 text-center">
                <CountUp
                  value={parsed.imagesCount}
                  className="text-xl font-bold text-[#0F2E12] sm:text-2xl"
                />
                <p className="mt-0.5 text-[11px] font-semibold text-[#606F49] sm:text-xs">
                  Images compressed
                </p>
              </div>
            </div>

            {parsed.warnings.length > 0 && (
              <ul className="space-y-1 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                {parsed.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            )}

            {/* Metadata Configuration */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#4b6043]">
                  Module title *
                </label>
                <input
                  type="text"
                  required
                  maxLength={160}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[#c7ddb5] bg-white px-3.5 py-2 text-sm font-semibold text-[#0F2E12] focus:border-[#245A1F] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#4b6043]">
                  Subtitle (optional)
                </label>
                <input
                  type="text"
                  maxLength={240}
                  placeholder="Short course or chapter summary..."
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="mt-1.5 min-h-10 w-full rounded-xl border border-[#c7ddb5] bg-white px-3.5 py-2 text-sm text-[#0F2E12] focus:border-[#245A1F] focus:outline-none"
                />
              </div>

              {subjects.length > 0 && (
                <div>
                  <label className="block text-xs font-semibold text-[#4b6043]">
                    Subject
                  </label>
                  <div className="mt-1.5">
                    <AnimatedSelect
                      ariaLabel="Select module subject"
                      value={subjectId}
                      onChange={setSubjectId}
                      options={[
                        { value: "", label: "General Psychology" },
                        ...subjects.map((s) => ({
                          value: s.id,
                          label: s.name,
                          sublabel: s.categoryName,
                        })),
                      ]}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#4b6043]">
                  Difficulty level
                </label>
                <div className="mt-1.5">
                  <AnimatedSelect
                    ariaLabel="Select difficulty level"
                    value={difficulty}
                    onChange={(v) => setDifficulty(v as DifficultyLevel | "")}
                    options={DIFFICULTY_OPTIONS}
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#4b6043]">
                  Year levels
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {[1, 2, 3, 4].map((yr) => {
                    const active = yearLevels.includes(yr);
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() =>
                          setYearLevels((prev) =>
                            active
                              ? prev.filter((y) => y !== yr)
                              : [...prev, yr].sort(),
                          )
                        }
                        className={`min-h-9 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? "border-[#245A1F] bg-[#245A1F] text-white"
                            : "border-[#ddead1] bg-[#FAFDF8] text-[#4b6043] hover:bg-[#EEF3E9]"
                        }`}
                      >
                        Year {yr}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#4b6043]">
                  Exam periods
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {EXAM_PERIODS.map((ep) => {
                    const active = examPeriods.includes(ep.id);
                    return (
                      <button
                        key={ep.id}
                        type="button"
                        onClick={() =>
                          setExamPeriods((prev) =>
                            active
                              ? prev.filter((x) => x !== ep.id)
                              : [...prev, ep.id],
                          )
                        }
                        className={`min-h-9 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? "border-[#245A1F] bg-[#245A1F] text-white"
                            : "border-[#ddead1] bg-[#FAFDF8] text-[#4b6043] hover:bg-[#EEF3E9]"
                        }`}
                      >
                        {ep.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#4b6043]">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  className="mt-1.5 min-h-10 w-full rounded-xl border border-[#c7ddb5] bg-white px-3.5 py-2 text-sm text-[#0F2E12] focus:border-[#245A1F] focus:outline-none"
                />
              </div>
            </div>

            {/* Dual-Format Preview Switcher: Web Format vs Original Format iframe panel */}
            <div className="space-y-3 rounded-2xl border border-[#ddead1] bg-[#FAFDF8] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#245A1F]">
                      Format preview
                    </p>
                    {convertedBadge && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#b3cf99] bg-[#EEF3E9] px-2.5 py-0.5 text-[11px] font-semibold text-[#245A1F]">
                        <Wand2 className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                        <span>{convertedBadge}</span>
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#606F49]">
                    Students can switch between Website Format and Original
                    Format at any time.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={convertingToWeb}
                    onClick={() => void handleConvertParsedToWebFormat()}
                    className="inline-flex min-h-8 items-center gap-1.5 rounded-xl border border-[#245A1F]/35 bg-white px-3 py-1.5 text-xs font-semibold text-[#245A1F] transition-all hover:bg-[#EEF3E9] active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                  >
                    {convertingToWeb ? (
                      <Loader2
                        className="h-3.5 w-3.5 animate-spin"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    ) : (
                      <Wand2
                        className="h-3.5 w-3.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      {convertingToWeb
                        ? "Converting…"
                        : "Convert to Website Format"}
                    </span>
                  </button>

                  <GlidingTabs
                    ariaLabel="Preview module format"
                    size="sm"
                    variant="light"
                    items={[
                      { id: "web", label: "Website format" },
                      { id: "original", label: "Original format" },
                    ]}
                    value={previewFormatTab}
                    onChange={setPreviewFormatTab}
                  />
                </div>
              </div>

              {previewFormatTab === "web" ? (
                <div className="space-y-3 pt-1">
                  <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
                    <div className="rounded-xl border border-[#ddead1] bg-white p-3.5">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#245A1F]">
                        <Layers className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        <span>Website Format sections ({parsed.sections.length})</span>
                      </p>
                      <ol className="mt-2.5 space-y-1.5 text-xs text-[#0F2E12]">
                        {parsed.sections.slice(0, 8).map((sec, idx) => (
                          <li
                            key={sec.id}
                            className="flex items-center gap-2 rounded-lg border border-[#EEF3E9] bg-[#FAFDF8] px-2.5 py-1.5"
                          >
                            <span className="font-bold text-[#245A1F]">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="font-medium">
                              {sec.title ?? `Section ${idx + 1}`}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="rounded-xl border border-[#ddead1] bg-white p-3.5">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#245A1F]">
                        <BookMarked
                          className="h-3.5 w-3.5"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>Auto-extracted terms ({parsed.terms.length})</span>
                      </p>
                      {parsed.terms.length === 0 ? (
                        <p className="mt-2.5 text-xs text-[#606F49]">
                          Click <strong>Convert to Website Format</strong> above
                          or bold terms in the Module Editor to auto-generate
                          quizzes &amp; flashcards.
                        </p>
                      ) : (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {parsed.terms.slice(0, 18).map((t) => (
                            <span
                              key={t.normalized}
                              className="rounded-full border border-[#c7ddb5] bg-[#FAFDF8] px-2.5 py-1 text-xs font-semibold text-[#0F2E12]"
                            >
                              {t.term}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Live Native Website Format Reader Preview */}
                  {parsed.sections[0] && (
                    <div className="max-h-64 overflow-y-auto rounded-xl border border-[#ddead1] bg-white p-4">
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#606F49]">
                        Live Website Format rendering preview (Section 01)
                      </p>
                      <RichText doc={parsed.sections[0].content} />
                    </div>
                  )}
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-[#c7ddb5] bg-[#EDF2E9] shadow-news">
                  {parsed.originalFormat.kind === "pdf" &&
                  parsed.originalFormat.pdfDataUrl ? (
                    <iframe
                      title={`Original PDF preview: ${parsed.fileName}`}
                      src={parsed.originalFormat.pdfDataUrl}
                      className="h-[380px] w-full border-0 bg-white sm:h-[440px]"
                    />
                  ) : (
                    <iframe
                      title={`Original document preview: ${parsed.fileName}`}
                      sandbox=""
                      srcDoc={parsed.originalFormat.srcDoc ?? ""}
                      className="h-[380px] w-full border-0 bg-[#EDF2E9] sm:h-[440px]"
                    />
                  )}
                </div>
              )}
            </div>

            {/* Commit Actions */}
            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#EEF3E9] pt-4">
              <button
                type="button"
                disabled={pending || !title.trim()}
                onClick={() => handleCommit(false)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c7ddb5] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2E12] transition-all active:scale-[0.98] hover:bg-[#EEF3E9] disabled:opacity-50 sm:text-sm cursor-pointer"
              >
                {pending && (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
                <span>Save as draft &amp; edit</span>
              </button>

              <button
                type="button"
                disabled={pending || !title.trim()}
                onClick={() => handleCommit(true)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#245A1F] px-5 py-2.5 text-xs font-semibold text-white transition-all active:scale-[0.98] hover:bg-[#3F7A2E] disabled:opacity-50 sm:text-sm cursor-pointer"
              >
                <Check className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                <span>Upload &amp; publish now</span>
              </button>
            </div>
          </div>
        )}
      </AnimatedContentSwap>
    </div>
  );
}
