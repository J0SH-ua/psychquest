"use client";

import React, { useEffect, useState } from "react";

export type ToastKind = "success" | "error" | "info";

export type ToastItem = {
  id: string;
  kind: ToastKind;
  message: string;
};

type Listener = (items: ToastItem[]) => void;

let toastsState: ToastItem[] = [];
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) {
    listener(toastsState);
  }
}

function pushToast(kind: ToastKind, message: string, durationMs = 4500) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  toastsState = [...toastsState.slice(-3), { id, kind, message }];
  emit();

  if (typeof window !== "undefined" && durationMs > 0) {
    window.setTimeout(() => {
      dismissToast(id);
    }, durationMs);
  }
}

export function dismissToast(id: string) {
  toastsState = toastsState.filter((item) => item.id !== id);
  emit();
}

export const toast = {
  success: (message: string) => pushToast("success", message),
  error: (message: string) => pushToast("error", message, 5500),
  info: (message: string) => pushToast("info", message),
};

export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    listeners.add(setItems);
    return () => {
      listeners.delete(setItems);
    };
  }, []);

  if (items.length === 0) {
    return (
      <div
        id="pq-toaster"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-20 z-[9999] sm:inset-x-auto sm:bottom-5 sm:right-5"
      />
    );
  }

  return (
    <div
      id="pq-toaster"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-20 z-[9999] flex flex-col gap-2.5 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-96"
    >
      {items.map((item) => {
        const tone =
          item.kind === "error"
            ? "border-red-300 bg-red-950/95 text-red-50 dark:border-red-700"
            : item.kind === "success"
              ? "border-[#87ab69] bg-[#0F2E12]/95 text-[#DCEBCA]"
              : "border-[#658354] bg-[#173D1A]/95 text-white";

        return (
          <div
            key={item.id}
            role="status"
            className={`pointer-events-auto flex items-start justify-between gap-3 rounded-2xl border px-4 py-3.5 text-sm shadow-adjusted backdrop-blur-md transition-all duration-300 ${tone}`}
          >
            <div className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  item.kind === "error"
                    ? "bg-red-500/25 text-red-200"
                    : "bg-[#6E9A47]/30 text-[#A9C78B]"
                }`}
              >
                {item.kind === "error" ? "!" : "✓"}
              </span>
              <p className="leading-snug font-medium">{item.message}</p>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(item.id)}
              aria-label="Dismiss notification"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs opacity-75 hover:bg-white/10 hover:opacity-100 cursor-pointer"
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
}
