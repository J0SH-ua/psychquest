import { Suspense } from "react";
import type { Metadata } from "next";
import { PracticeCenterClient } from "@/components/practice/PracticeCenterClient";
import { loadPracticeCenterData } from "@/lib/data/practice";

export const metadata: Metadata = {
  title: "Weak Spots Practice",
};

async function WeakSpotsContent() {
  const data = await loadPracticeCenterData();
  return <PracticeCenterClient data={data} focusWeakSpotsOnly />;
}

export default function WeakSpotsPage() {
  return (
    <Suspense fallback={<div className="min-h-[60dvh] bg-[#FCFDFB]" />}>
      <WeakSpotsContent />
    </Suspense>
  );
}
