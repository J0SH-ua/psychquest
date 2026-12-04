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
      className={`min-h-[calc(100vh-4rem)] bg-[#F3F6F0] text-[#0F2E12] ${className}`}
    >
      {children}
    </main>
  );
}
