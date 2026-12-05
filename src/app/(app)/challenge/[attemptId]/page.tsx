import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { QuizPlayHost } from "@/components/quiz/QuizPlayer";
import { PsychQuestLogoLoader } from "@/components/ui/PsychQuestLogo";
import { loadQuizPlayData } from "@/lib/data/practice";

export const metadata: Metadata = {
  title: "Timed Challenge",
};

async function ChallengeAttemptContent({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;
  const data = await loadQuizPlayData(attemptId, "challenge");

  if (data.serverPlay?.attempt.status === "finished") {
    redirect(`/challenge/${attemptId}/results`);
  }

  return (
    <QuizPlayHost
      attemptId={data.attemptId}
      expectedMode="challenge"
      serverPlay={data.serverPlay}
      isPreviewMode={data.isPreviewMode}
      previewTerms={data.previewTerms}
    />
  );
}

export default function ChallengeAttemptPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[75dvh] bg-[#0B220E]">
          <PsychQuestLogoLoader
            dark
            label="Starting Timed Challenge"
            sublabel="Synchronizing timer and topic questions"
          />
        </div>
      }
    >
      <ChallengeAttemptContent params={params} />
    </Suspense>
  );
}
