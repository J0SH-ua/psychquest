"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, Upload, X } from "lucide-react";

export function ModuleUploadWizard({
  onClose,
}: {
  isPreviewMode?: boolean;
  subjects?: { id: string; name: string; categoryName?: string }[];
  onClose?: () => void;
  onUploaded?: () => void;
}) {
  return (
    <section
      aria-label="Document upload disabled"
      className="rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card sm:p-8"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EEF3E9] text-[#606F49]">
            <Upload className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#0F2E12] sm:text-lg">
              Document upload is temporarily disabled
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-[#606F49] sm:text-sm">
              Uploading external documents is paused for now. Create and edit
              modules directly in the module editor instead.
            </p>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notice"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#ddead1] bg-[#F8FAF6] text-[#4b6043] transition-colors hover:bg-[#EEF3E9] cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <input type="file" disabled className="hidden" aria-hidden="true" />
        <Link
          href="/admin/modules/new?mode=blank"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#245A1F] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#3F7A2E] sm:text-sm"
        >
          <BookOpen className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Create module from scratch</span>
        </Link>
      </div>
    </section>
  );
}
