"use client";

import React, { useEffect, useRef } from "react";
import { initScrollReveal } from "@/lib/scroll-reveal";

export function PageShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = initScrollReveal(mainRef.current);
    return () => cleanup();
  }, []);

  return (
    <main
      ref={mainRef}
      className={`min-h-[calc(100vh-4.25rem)] bg-[#F4F7F1] text-[#0F2E12] transition-colors duration-500 dark:bg-[#0B1F0D] dark:text-[#DCEBCA] ${className}`}
    >
      {children}
    </main>
  );
}
