import { Suspense } from "react";
import type { Metadata } from "next";
import { ChallengeCenterClient } from "@/components/challenge/ChallengeCenterClient";
import { ChallengeAnimatedSkeleton } from "@/components/ui/AnimatedSkeleton";
import { loadChallengeCenterData } from "@/lib/data/practice";

export const metadata: Metadata = {
  title: "Leaderboard",
};

async function LeaderboardPageContent({
  searchParams,
}: {
  searchParams: Promise<{ challenge?: string }>;
}) {
  const [params, data] = await Promise.all([
    searchParams,
    loadChallengeCenterData(),
  ]);

  return (
    <ChallengeCenterClient
      data={data}
      initialChallengeId={params.challenge}
      leaderboardOnly
    />
  );
}

export default function LeaderboardPage({
  searchParams,
}: {
  searchParams: Promise<{ challenge?: string }>;
}) {
  return (
    <Suspense fallback={<ChallengeAnimatedSkeleton />}>
      <LeaderboardPageContent searchParams={searchParams} />
    </Suspense>
  );
}
