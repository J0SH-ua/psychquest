import { Suspense } from "react";
import type { Metadata } from "next";
import { Deck } from "@/components/flashcards/Deck";
import { PsychQuestLogoLoader } from "@/components/ui/PsychQuestLogo";
import { loadFlashcardsPageData } from "@/lib/data/practice";

export const metadata: Metadata = {
  title: "Flashcards",
};

async function FlashcardsContent({
  searchParams,
}: {
  searchParams: Promise<{ module?: string; learning?: string }>;
}) {
  const params = await searchParams;
  const stillLearningOnly = params.learning === "1" || params.learning === "true";
  const data = await loadFlashcardsPageData({
    moduleSlugOrId: params.module,
    stillLearningOnly,
  });

  const activeModule = data.selectedModuleId
    ? data.modules.find((m) => m.id === data.selectedModuleId)
    : undefined;

  return (
    <Deck
      key={`${activeModule?.slug ?? "all"}-${stillLearningOnly ? "learning" : "all"}`}
      cards={data.cards}
      deckTitle={data.selectedTitle}
      modules={data.modules}
      selectedModuleSlugOrAll={activeModule?.slug ?? "all"}
      stillLearningOnly={data.stillLearningOnly}
      isPreviewMode={data.isPreviewMode}
    />
  );
}

export default function FlashcardsPage({
  searchParams,
}: {
  searchParams: Promise<{ module?: string; learning?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[75dvh] bg-[#0B220E]">
          <PsychQuestLogoLoader
            dark
            label="Shuffling Flashcard Deck"
            sublabel="Loading Leitner spaced-repetition boxes"
          />
        </div>
      }
    >
      <FlashcardsContent searchParams={searchParams} />
    </Suspense>
  );
}
