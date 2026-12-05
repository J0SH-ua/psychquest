"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  FileUp,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { createModule } from "@/actions/modules";
import { invalidateRenderedRoutes, notifyWorking, clearWorking } from "@/components/ui/NavigationFeedback";
import { createClient } from "@/lib/supabase/client";
import { importDocument, originalMimeType, type SupportedDocumentKind } from "@/lib/content/document-import";
import { extractBoldTerms } from "@/lib/content/extract-terms";
import { saveUploadedOriginalFormatRecord } from "@/lib/content/original-format";
import { splitSections } from "@/lib/content/split-sections";
import { slugify } from "@/lib/content/normalize";
import {
  emitModulesMutated,
  savePreviewUploadedModule,
} from "@/lib/preview-store";
import type { DifficultyLevel, ExamPeriod } from "@/types/db";

type ImportStep = "reading" | "storing" | "saving";

const STEP_LABELS: Record<ImportStep, string> = {
  reading: "Converting document to web reading format…",
  storing: "Keeping a private copy of the original file…",
  saving: "Saving the module and extracted sections…",
};

function dataUrlForFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => reject(new Error("Could not read the selected PDF."));
    reader.readAsDataURL(file);
  });
}

async function removeUncommittedFiles(moduleId: string, originalPaths: string[]) {
  const supabase = createClient();
  if (originalPaths.length) {
    await supabase.storage.from("module-originals").remove(originalPaths);
  }
  const { data: images } = await supabase.storage.from("module-images").list(moduleId, { limit: 1000 });
  if (images?.length) {
    await supabase.storage
      .from("module-images")
      .remove(images.map((image) => `${moduleId}/${image.name}`));
  }
}

export function ModuleUploadWizard({
  isPreviewMode = false,
  subjects = [],
  onClose,
  onUploaded,
}: {
  isPreviewMode?: boolean;
  subjects?: { id: string; name: string; categoryName?: string }[];
  onClose?: () => void;
  onUploaded?: () => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState<ImportStep>("reading");
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [progress, setProgress] = useState<{ pages: number; characters: number } | null>(null);

  async function handleFile(file?: File) {
    if (!file || busy) return;
    setBusy(true);
    setError(null);
    setWarnings([]);
    setProgress(null);
    setStep("reading");
    notifyWorking("Converting uploaded document…");

    let moduleId: string | null = null;
    const uploadedOriginalPaths: string[] = [];

    try {
      const imported = await importDocument(file);
      moduleId = imported.moduleId;
      setWarnings(imported.warnings);
      setProgress({ pages: imported.stats.sections, characters: imported.stats.characters });

      const sections = splitSections(imported.doc);
      if (sections.length === 0) {
        throw new Error("No readable sections were found in this document.");
      }
      const extractedTerms = extractBoldTerms(sections).map((term, index) => ({
        id: `${moduleId}-term-${index + 1}`,
        section_id: term.section_id,
        term: term.term,
        normalized: term.normalized,
        definition: term.definition,
        sentence: term.sentence,
      }));

      if (isPreviewMode) {
        const originalFormat =
          imported.kind === "pdf"
            ? { ...imported.originalFormat, pdfDataUrl: await dataUrlForFile(file) }
            : imported.originalFormat;
        const slug = `${slugify(imported.title, 72) || "uploaded-module"}-${moduleId.slice(0, 8)}`;
        const createdAt = new Date().toISOString();
        saveUploadedOriginalFormatRecord({
          id: moduleId,
          slug,
          originalFormat,
        });
        savePreviewUploadedModule({
          id: moduleId,
          slug,
          title: imported.title,
          subtitle: `Imported from ${file.name}`.slice(0, 200),
          subjectName: subjects[0]?.name ?? "Uploaded documents",
          categoryName: subjects[0]?.categoryName ?? "Imported modules",
          difficulty: "intermediate" as DifficultyLevel,
          year_levels: [1],
          exam_periods: ["prelims"] as ExamPeriod[],
          authors: [],
          tags: [imported.kind.toUpperCase()],
          status: "published",
          doc: imported.doc,
          sections: sections.map((section) => ({
            id: section.id,
            position: section.position,
            title: section.title,
            content: section.content,
          })),
          terms: extractedTerms,
          originalFormat,
          created_at: createdAt,
        });
        emitModulesMutated();
        invalidateRenderedRoutes();
        clearWorking("Document imported");
        onUploaded?.();
        router.push(`/study/${slug}`);
        return;
      }

      setStep("storing");
      const supabase = createClient();
      const sourcePath = `${moduleId}/source.${imported.kind}`;
      const { error: sourceError } = await supabase.storage
        .from("module-originals")
        .upload(sourcePath, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: originalMimeType(imported.kind as SupportedDocumentKind),
        });
      if (sourceError) throw new Error("Could not store the original document securely. Please try again.");
      uploadedOriginalPaths.push(sourcePath);

      if (imported.projectionHtml) {
        const projectionPath = `${moduleId}/projection.html`;
        const projectionFile = new File([imported.projectionHtml], "projection.html", {
          type: "text/html",
        });
        const { error: projectionError } = await supabase.storage
          .from("module-originals")
          .upload(projectionPath, projectionFile, {
            cacheControl: "3600",
            upsert: false,
            contentType: "text/html",
          });
        if (projectionError) throw new Error("Could not store the original-format preview. Please try again.");
        uploadedOriginalPaths.push(projectionPath);
      }

      setStep("saving");
      const result = await createModule({
        id: moduleId,
        title: imported.title,
        doc: imported.doc,
        originalFile: {
          fileName: file.name,
          kind: imported.kind,
          size: file.size,
        },
      });
      if (!result.ok) throw new Error(result.message);

      invalidateRenderedRoutes();
      clearWorking("Module imported");
      onUploaded?.();
      router.push(`/admin/modules/${result.data.id}/edit`);
    } catch (cause) {
      clearWorking();
      if (moduleId) {
        try {
          await removeUncommittedFiles(moduleId, uploadedOriginalPaths);
        } catch {
          // Keep the import error primary; a later cleanup can remove any orphaned upload.
        }
      }
      setError(cause instanceof Error ? cause.message : "The document could not be imported.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <section
      aria-label="Upload a study document"
      className="rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card sm:p-7"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EEF3E9] text-[#245A1F]">
            <Upload className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-bold text-[#0F2E12] sm:text-lg">
              Import a document
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-[#606F49] sm:text-sm">
              Choose a Word, PDF, or PowerPoint file. PSY E4 converts readable text automatically and keeps the original for viewing.
            </p>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            aria-label="Close document importer"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#ddead1] bg-[#F8FAF6] text-[#4b6043] transition-colors hover:bg-[#EEF3E9] disabled:opacity-50 cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".docx,.pdf,.pptx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.presentationml.presentation"
        hidden
        onChange={(event) => void handleFile(event.target.files?.[0])}
      />

      <button
        type="button"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void handleFile(event.dataTransfer.files?.[0]);
        }}
        className={`mt-5 flex min-h-40 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-colors disabled:cursor-wait disabled:opacity-75 ${
          dragging
            ? "border-[#3F7A2E] bg-[#EEF3E9]"
            : "border-[#c7ddb5] bg-[#F8FAF6] hover:border-[#87ab69] hover:bg-[#F4F8F0]"
        }`}
      >
        {busy ? (
          <Loader2 className="h-7 w-7 animate-spin text-[#245A1F]" strokeWidth={2} aria-hidden="true" />
        ) : (
          <FileUp className="h-7 w-7 text-[#245A1F]" strokeWidth={1.9} aria-hidden="true" />
        )}
        <span className="mt-2 text-sm font-bold text-[#0F2E12]">
          {busy ? STEP_LABELS[step] : "Drop a document here or choose a file"}
        </span>
        <span className="mt-1 text-xs text-[#606F49]">
          DOCX, PDF, or PPTX · up to 30 MB · conversion starts automatically
        </span>
      </button>

      {busy && progress && (
        <p className="mt-3 text-center text-xs text-[#606F49]">
          Extracted {progress.characters.toLocaleString()} characters across {progress.pages} section{progress.pages === 1 ? "" : "s"}.
        </p>
      )}

      {warnings.length > 0 && (
        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
          <p className="font-semibold">Import notes</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {warnings.map((warning, index) => <li key={`${index}-${warning}`}>{warning}</li>)}
          </ul>
        </div>
      )}

      {error && (
        <div role="alert" className="mt-4 flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs font-medium text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {!busy && !error && (
        <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#606F49]">
          <CheckCircle2 className="h-4 w-4 text-[#3F7A2E]" aria-hidden="true" />
          Original and web-format views will both be available after import.
        </p>
      )}
    </section>
  );
}
