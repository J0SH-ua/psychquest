"use client";

import React, { useMemo, useState, useSyncExternalStore, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Clock,
  List,
  Loader2,
  Trophy,
} from "lucide-react";
import { startAttempt } from "@/actions/quiz";
import type { ChallengeCenterPayload } from "@/lib/data/practice";
import type { LeaderboardRow } from "@/lib/data/quiz";
import {
  createPreviewAttempt,
  getPreviewAttempts,
  getPreviewProfileOverrides,
} from "@/lib/preview-store";
import type { QuestionType } from "@/types/db";

function formatTimerLabel(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function formatQuestionTypesList(types: QuestionType[]) {
  const labels: Record<QuestionType, string> = {
    multiple_choice: "Multiple choice",
    identification: "Identification",
    true_false: "True or false",
  };
  return types.map((t) => labels[t] ?? t).join(", ");
}

const noopSub = () => () => {};
function useHydrated() {
  return useSyncExternalStore(
    noopSub,
    () => true,
    () => false,
  );
}

export function ChallengeCenterClient({
  data,
  initialChallengeId,
  leaderboardOnly = false,
}: {
  data: ChallengeCenterPayload;
  initialChallengeId?: string;
  leaderboardOnly?: boolean;
}) {
  const router = useRouter();
  const hydrated = useHydrated();
  const [pending, startTransition] = useTransition();

  const [selectedId, setSelectedId] = useState<string>(() => {
    if (
      initialChallengeId &&
      data.challenges.some((c) => c.id === initialChallengeId)
    ) {
      return initialChallengeId;
    }
    return data.challenges[0]?.id ?? "";
  });

  const [activeTab, setActiveTab] = useState<"overall" | "selected" | "weekly">(
    "overall",
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedChallenge = useMemo(
    () =>
      data.challenges.find((c) => c.id === selectedId) ??
      data.challenges[0] ??
      null,
    [data.challenges, selectedId],
  );

  // Merge local preview challenge scores into leaderboard standings when in preview mode
  const activeBoardRows: LeaderboardRow[] = useMemo(() => {
    const base =
      activeTab === "overall"
        ? data.overallBoard
        : activeTab === "weekly"
          ? data.weeklyBoard
          : selectedChallenge
            ? (data.challengeBoards[selectedChallenge.id] ?? data.overallBoard)
            : data.overallBoard;

    if (!data.isPreviewMode || !hydrated) return base;

    const finishedChallenges = getPreviewAttempts().filter(
      (a) =>
        a.mode === "challenge" &&
        a.status === "finished" &&
        (activeTab !== "selected" ||
          !selectedChallenge ||
          a.challenge_id === selectedChallenge.id),
    );
    if (finishedChallenges.length === 0) return base;

    const targetAttempt =
      activeTab === "weekly"
        ? finishedChallenges[finishedChallenges.length - 1]
        : [...finishedChallenges].sort(
            (a, b) => b.score - a.score || (a.duration_ms ?? 0) - (b.duration_ms ?? 0),
          )[0];

    if (!targetAttempt) return base;

    const overrides = getPreviewProfileOverrides();
    const myName = overrides.username || "asantos";

    const merged = [
      ...base.filter((r) => !r.is_me),
      {
        rank: 0,
        user_id: "preview-me",
        name: myName,
        avatar_url: overrides.avatar_url ?? null,
        score: targetAttempt.score,
        duration_ms: targetAttempt.duration_ms ?? 60_000,
        is_me: true,
      },
    ].sort((a, b) => b.score - a.score || a.duration_ms - b.duration_ms);

    return merged.map((r, i) => ({ ...r, rank: i + 1 }));
  }, [
    activeTab,
    data.challengeBoards,
    data.isPreviewMode,
    data.overallBoard,
    data.weeklyBoard,
    hydrated,
    selectedChallenge,
  ]);

  const myRow = useMemo(
    () => activeBoardRows.find((r) => r.is_me) ?? null,
    [activeBoardRows],
  );

  function handleStartChallenge() {
    if (!selectedChallenge) return;
    setErrorMsg(null);

    startTransition(async () => {
      if (data.isPreviewMode) {
        const modIds = selectedChallenge.moduleIds.length
          ? selectedChallenge.moduleIds
          : Array.from(new Set(data.previewTerms.map((t) => t.module_id)));

        const created = createPreviewAttempt({
          mode: "challenge",
          moduleIds: modIds,
          types: selectedChallenge.question_types as QuestionType[],
          count: selectedChallenge.question_count,
          terms: data.previewTerms,
          timeLimitSeconds: selectedChallenge.time_limit_seconds,
          challengeId: selectedChallenge.id,
          challengeTitle: selectedChallenge.title,
        });
        if (!created.ok) {
          setErrorMsg(created.message);
          return;
        }
        router.push(`/challenge/${created.attemptId}`);
        return;
      }

      const res = await startAttempt({
        mode: "challenge",
        challengeId: selectedChallenge.id,
      });
      if (!res.ok) {
        setErrorMsg(res.message);
        return;
      }
      router.push(`/challenge/${res.data.attemptId}`);
    });
  }

  return (
    <div className="w-full max-w-full overflow-x-clip">
      {/* CHALLENGE CENTER HERO (Challenge Center.png top dark-moss->forest card + Pattern 6 Parallax) */}
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-12 pt-6 text-white sm:px-6 sm:pb-18 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          data-sr-parallax="0.26"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 25%, rgba(169,199,139,0.22) 0%, transparent 48%), linear-gradient(135deg, #0F2E12 0%, #1C4A1E 58%, #2E6B27 100%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl" data-sr="up">
          {leaderboardOnly && (
            <div className="mb-3">
              <Link
                href="/challenge"
                className="inline-flex min-h-9 items-center gap-2 text-xs font-semibold text-[#A9C78B] transition-colors hover:text-white sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Back to Challenge Center</span>
              </Link>
            </div>
          )}

          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A9C78B] sm:text-xs">
            Challenge Center
          </p>
          <h1 className="mt-2 text-2xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.5rem]">
            {leaderboardOnly ? "Class Leaderboard" : "Ready for the clock?"}
          </h1>
          <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#DCEBCA] sm:text-sm">
            {leaderboardOnly
              ? "Compare overall, module-specific, and weekly sprint standings."
              : "Test what you've learned under exam-like pressure."}
          </p>
        </div>
      </section>

      {/* ELEVATED WORKSPACE SHEET */}
      <div className="relative z-10 -mt-5 w-full max-w-full rounded-t-[26px] border-t border-[#ddead1] bg-[#FCFDFB] px-4 pb-12 pt-5 shadow-sheet sm:mx-auto sm:-mt-10 sm:max-w-7xl sm:rounded-none sm:border-0 sm:bg-transparent sm:px-6 sm:pt-0 sm:shadow-none lg:px-8">
        {errorMsg && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50/95 px-4 py-3 text-xs font-medium text-red-800 sm:text-sm"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div
          className={
            leaderboardOnly
              ? "mx-auto max-w-4xl"
              : "grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6"
          }
        >
          {/* TIMED CHALLENGE LAUNCHER CARD (Challenge Center.png middle card) */}
          {!leaderboardOnly && (
            <section
              data-sr="up"
              aria-labelledby="timed-challenge-heading"
              className="min-w-0 rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card sm:p-7 lg:sticky lg:top-22 lg:col-span-5"
            >
              <div className="flex items-center gap-2.5">
                <Clock
                  className="h-5 w-5 shrink-0 text-[#245A1F]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <h2
                  id="timed-challenge-heading"
                  className="text-lg font-bold text-[#0F2E12] sm:text-xl"
                >
                  Timed challenge
                </h2>
              </div>

              {data.challenges.length === 0 ? (
                <div className="mt-5 rounded-2xl border border-[#ddead1] bg-[#F8FAF6] p-5 text-center text-xs text-[#606F49] sm:text-sm">
                  No active timed challenges are scheduled right now. Check back
                  soon or practice anytime in the Practice Center.
                </div>
              ) : (
                <>
                  <div className="mt-5">
                    <label
                      htmlFor="challenge-topic-select"
                      className="block text-xs font-semibold text-[#4b6043] sm:text-sm"
                    >
                      Challenge topic
                    </label>
                    <div className="relative mt-2">
                      <select
                        id="challenge-topic-select"
                        value={selectedChallenge?.id ?? ""}
                        onChange={(e) => setSelectedId(e.target.value)}
                        className="min-h-11 w-full appearance-none rounded-xl border border-[#c7ddb5] bg-white py-2.5 pl-3.5 pr-9 text-sm font-medium text-[#0F2E12] focus:border-[#245A1F] focus:outline-none focus:ring-2 focus:ring-[#245A1F]/15"
                      >
                        {data.challenges.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.topicLabel}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#606F49]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {selectedChallenge && (
                    <div className="mt-4 rounded-2xl border border-[#b3cf99] bg-[#E8F1E3]/80 p-4">
                      <div className="flex flex-wrap items-center gap-4 text-sm text-[#0F2E12]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock
                            className="h-4 w-4 text-[#245A1F]"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-bold">
                              {formatTimerLabel(
                                selectedChallenge.time_limit_seconds,
                              )}
                            </strong>{" "}
                            timer
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <List
                            className="h-4 w-4 text-[#245A1F]"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-bold">
                              {selectedChallenge.question_count}
                            </strong>{" "}
                            questions
                          </span>
                        </span>
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-[#4b6043]">
                        Question types:{" "}
                        {formatQuestionTypesList(
                          selectedChallenge.question_types as QuestionType[],
                        )}
                        .
                      </p>

                      {selectedChallenge.best && (
                        <p className="mt-2 text-xs font-semibold text-[#245A1F]">
                          Personal best: {selectedChallenge.best.score} pts
                          {selectedChallenge.playedThisWeek
                            ? " · Weekly entry recorded"
                            : ""}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="mt-5">
                    <button
                      type="button"
                      disabled={pending || !selectedChallenge}
                      onClick={handleStartChallenge}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#245A1F] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 active:scale-[0.98] hover:bg-[#3F7A2E] disabled:opacity-45 cursor-pointer"
                    >
                      {pending && (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      )}
                      <span>Start challenge</span>
                      <ArrowRight
                        className="h-4 w-4"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#606F49]">
                    Unanswered questions count as wrong. Your best score appears
                    on the main board; only your first attempt each week counts
                    on the weekly board.
                  </p>
                </>
              )}
            </section>
          )}

          {/* LEADERBOARD CARD (Challenge Center.png bottom card) */}
          <section
            data-sr="up"
            aria-labelledby="leaderboard-card-heading"
            className={`min-w-0 rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card sm:p-7 ${
              leaderboardOnly ? "" : "lg:col-span-7"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Trophy
                  className="h-5 w-5 shrink-0 text-[#245A1F]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <h2
                  id="leaderboard-card-heading"
                  className="text-lg font-bold text-[#0F2E12] sm:text-xl"
                >
                  Leaderboard
                </h2>
              </div>

              {!leaderboardOnly && (
                <Link
                  href="/challenge/leaderboard"
                  className="text-xs font-semibold text-[#245A1F] hover:underline"
                >
                  Full board
                </Link>
              )}
            </div>

            {/* Tabs: Overall | Selected module | This week */}
            <div
              role="tablist"
              aria-label="Leaderboard view"
              className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-b border-[#E5EDE0]"
            >
              {(
                [
                  { id: "overall", label: "Overall" },
                  { id: "selected", label: "Selected module" },
                  { id: "weekly", label: "This week" },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-10 border-b-2 pb-2.5 pt-1 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                      active
                        ? "border-[#245A1F] text-[#0F2E12]"
                        : "border-transparent text-[#606F49] hover:text-[#0F2E12]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {leaderboardOnly && data.challenges.length > 0 && activeTab === "selected" && (
              <div className="mt-4 max-w-xs">
                <div className="relative">
                  <select
                    aria-label="Choose challenge topic"
                    value={selectedChallenge?.id ?? ""}
                    onChange={(e) => setSelectedId(e.target.value)}
                    className="min-h-10 w-full appearance-none rounded-xl border border-[#c7ddb5] bg-[#F8FAF6] py-2 pl-3 pr-8 text-xs font-semibold text-[#0F2E12] sm:text-sm"
                  >
                    {data.challenges.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.topicLabel}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#606F49]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
              </div>
            )}

            {data.isPreviewMode && (
              <p className="mt-3.5 text-xs leading-relaxed text-[#606F49]">
                Demo standings include sample students. Your own scores are saved
                only on this device.
              </p>
            )}

            {activeBoardRows.length === 0 ? (
              <div className="py-10 text-center text-xs text-[#606F49] sm:text-sm">
                No timed challenge scores posted on this board yet. Be the first!
              </div>
            ) : (
              <ol className="mt-3 divide-y divide-[#EEF3E9]">
                {activeBoardRows.map((row) => {
                  const initial = (row.name || "?").trim().charAt(0).toUpperCase();
                  return (
                    <li
                      key={`${row.rank}-${row.user_id}`}
                      className={`flex items-center justify-between gap-3 py-3.5 text-sm ${
                        row.is_me
                          ? "-mx-3 rounded-2xl bg-[#EEF3E9] px-3 font-semibold"
                          : ""
                      }`}
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <span className="w-7 shrink-0 text-xs font-bold text-[#606F49] sm:text-sm">
                          #{row.rank}
                        </span>

                        {row.avatar_url ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={row.avatar_url}
                            alt=""
                            className="h-8 w-8 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A6B98B] text-xs font-bold text-[#0F2E12]">
                            {initial}
                          </span>
                        )}

                        <span className="min-w-0 flex-1 break-words font-bold text-[#0F2E12]">
                          {row.name}
                          {row.is_me ? " (You)" : ""}
                        </span>
                      </div>

                      <span className="shrink-0 font-bold text-[#245A1F]">
                        {row.score} pts
                      </span>
                    </li>
                  );
                })}
              </ol>
            )}

            <p className="mt-4 border-t border-[#EEF3E9] pt-3.5 text-xs text-[#606F49]">
              {myRow
                ? `Your rank: #${myRow.rank} with ${myRow.score} pts.`
                : "Finish a challenge to see your rank here."}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
