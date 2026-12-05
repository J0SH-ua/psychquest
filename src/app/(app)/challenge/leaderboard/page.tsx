import { Suspense } from "react";
import type { Metadata } from "next";
import { ChallengeCenterClient } from "@/components/challenge/ChallengeCenterClient";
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
    <Suspense fallback={<div className="min-h-[70dvh] bg-[#FCFDFB]" />}>
      <LeaderboardPageContent searchParams={searchParams} />
    </Suspense>
  );
}
