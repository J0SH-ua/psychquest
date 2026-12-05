"use client";

import { Loader2 } from "lucide-react";

export const MODULE_DELETE_ANIMATION_MS = 900;

export function waitForModuleDeleteAnimation(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    window.setTimeout(resolve, MODULE_DELETE_ANIMATION_MS);
  });
}

export function ModuleDeleteProgress({ label }: { label: string }) {
  return (
    <div
      className="pq-module-delete-overlay"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="pq-module-delete-status">
        <Loader2
          className="h-4 w-4 shrink-0 animate-spin"
          strokeWidth={2.2}
          aria-hidden="true"
        />
        <span>{label}</span>
      </span>
    </div>
  );
}
