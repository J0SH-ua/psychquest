"use client";

import React, { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileUp,
  Loader2,
} from "lucide-react";
import { createModule } from "@/actions/modules";
import type { DocxImportResult } from "@/lib/content/docx-import";
import {
  buildDocxOriginalFormat,
  saveUploadedOriginalFormatRecord,
} from "@/lib/content/original-format";

export function DocxImport({
  isPreviewMode = false,
}: {
  isPreviewMode?: boolean;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<DocxImportResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  async function onFile(file: File) {
    setError(null);
    setResult(null);
    setBusy(true);
    try {
      const { importDocx } = await import("@/lib/content/docx-import");
      const imported = await importDocx(file);
      saveUploadedOriginalFormatRecord({
        id: imported.moduleId,
        originalFormat: buildDocxOriginalFormat({
          title: imported.title,
          fileName: file.name,
          originalHtml: imported.originalHtml,
        }),
      });
      setResult(imported);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Word import failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <input
        ref={fileRef}
        type="file"
        hidden
        accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        disabled={busy}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void onFile(f);
          e.target.value = "";
        }}
      />

      <button
        type="button"
        disabled={busy}
        onClick={() => fileRef.current?.click()}
        className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#b3cf99] bg-[#FAFDF8] px-4 py-7 text-center transition-colors hover:border-[#245A1F] hover:bg-[#EEF3E9]/60 cursor-pointer"
      >
        {busy ? (
          <Loader2
            className="h-6 w-6 animate-spin text-[#245A1F]"
            strokeWidth={2}
            aria-hidden="true"
          />
        ) : (
          <FileUp
            className="h-6 w-6 text-[#245A1F]"
            strokeWidth={2}
            aria-hidden="true"
          />
        )}
        <span className="text-sm font-semibold text-[#0F2E12]">
          {busy ? "Converting Word document..." : "Choose a .docx file (max 30 MB)"}
        </span>
        <span className="text-xs text-[#606F49]">
          Embedded figures are compressed and uploaded automatically
        </span>
      </button>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="space-y-3 rounded-2xl border border-[#b3cf99] bg-[#EEF3E9]/70 p-4">
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[#245A1F]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div className="min-w-0 text-xs sm:text-sm">
              <p className="font-bold text-[#0F2E12]">{result.title}</p>
              <p className="mt-0.5 text-[#4b6043]">
                {result.stats.sections} section(s) · {result.stats.images}{" "}
                image(s) · {result.stats.terms} bold key term(s)
              </p>
            </div>
          </div>

          {result.warnings.length > 0 && (
            <ul className="list-disc space-y-1 rounded-xl bg-amber-50/90 py-2.5 pl-7 pr-3 text-xs text-amber-900">
              {result.warnings.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          )}

          <button
            type="button"
            disabled={pending}
            onClick={() =>
              startTransition(async () => {
                if (isPreviewMode) {
                  router.push("/admin/modules/theories-of-personality/edit");
                  return;
                }
                const res = await createModule({
                  id: result.moduleId,
                  title: result.title,
                  doc: result.doc,
                });
                if (res.ok) router.push(`/admin/modules/${res.data.id}/edit`);
                else setError(res.message);
              })
            }
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#245A1F] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#3F7A2E] sm:text-sm cursor-pointer"
          >
            {pending && (
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} aria-hidden="true" />
            )}
            <span>Create draft &amp; edit</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
