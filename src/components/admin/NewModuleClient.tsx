"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Loader2,
  Upload,
} from "lucide-react";
import { createModule } from "@/actions/modules";
import { ModuleUploadWizard } from "@/components/admin/ModuleUploadWizard";
import {
  AnimatedContentSwap,
  GlidingTabs,
} from "@/components/ui/MotionPrimitives";

export function NewModuleClient({
  isPreviewMode,
  initialMode = "upload",
  subjects = [],
}: {
  isPreviewMode: boolean;
  initialMode?: "upload" | "blank";
  subjects?: { id: string; name: string; categoryName?: string }[];
}) {
  const router = useRouter();
  const [mode, setMode] = useState<"upload" | "blank">(initialMode);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleCreateBlank(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setError(null);

    startTransition(async () => {
      if (isPreviewMode) {
        router.push("/admin/modules/00000000-0000-4000-8000-000000001000/edit");
        return;
      }

      const res = await createModule({ title: title.trim() });
      if (!res.ok) {
        setError(res.message);
        return;
      }
      router.push(`/admin/modules/${res.data.id}/edit`);
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/modules"
          className="inline-flex min-h-9 items-center gap-2 text-xs font-semibold text-[#245A1F] hover:underline sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Back to admin workspace</span>
        </Link>

        <GlidingTabs
          ariaLabel="Module creation mode"
          variant="light"
          items={[
            {
              id: "upload" as const,
              label: "Upload module file",
              icon: (
                <Upload className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              ),
            },
            {
              id: "blank" as const,
              label: "Start from scratch",
              icon: (
                <BookOpen
                  className="h-4 w-4"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              ),
            },
          ]}
          value={mode}
          onChange={setMode}
        />
      </div>

      <AnimatedContentSwap swapKey={mode} direction="fade">
        {mode === "upload" ? (
          <ModuleUploadWizard
            isPreviewMode={isPreviewMode}
            subjects={subjects}
          />
        ) : (
          <section className="rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF3E9] text-[#245A1F]">
                <BookOpen
                  className="h-5 w-5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
              <div>
                <h1 className="text-lg font-bold text-[#0F2E12] sm:text-xl">
                  Start from scratch
                </h1>
                <p className="text-xs text-[#606F49] sm:text-sm">
                  Create a structured module with sections and bolded key terms
                  inside the rich-text editor.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleCreateBlank}
              className="mt-6 max-w-xl space-y-4"
            >
              <div>
                <label
                  htmlFor="new-mod-title"
                  className="block text-xs font-semibold text-[#4b6043] sm:text-sm"
                >
                  Module title *
                </label>
                <input
                  id="new-mod-title"
                  type="text"
                  required
                  maxLength={160}
                  placeholder="e.g. Theories of Personality"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[#c7ddb5] bg-white px-3.5 py-2.5 text-sm text-[#0F2E12] focus:border-[#245A1F] focus:outline-none focus:ring-2 focus:ring-[#245A1F]/15"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  <AlertCircle
                    className="h-4 w-4 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={pending || !title.trim()}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#245A1F] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 active:scale-[0.98] hover:bg-[#3F7A2E] disabled:opacity-45 cursor-pointer"
              >
                {pending && (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
                <span>Create draft &amp; open editor</span>
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            </form>
          </section>
        )}
      </AnimatedContentSwap>
    </div>
  );
}
