import Link from "next/link";
import type { LeaderboardRow } from "@/lib/data/quiz";

function formatDuration(ms: number) {
  const totalSeconds = Math.max(1, Math.round(ms / 1000));
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

export function LeaderboardTable({
  rows,
  weeklyRank,
}: {
  rows: LeaderboardRow[];
  weeklyRank: { rank: number; score: number } | null;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#c7ddb5] bg-[#FAFDF8] dark:border-[#4b6043]/70 dark:bg-[#163019]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ddead1] bg-[#DCEBCA]/55 px-5 py-3.5 dark:border-[#245A1F] dark:bg-[#0F2E12]/60">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#245A1F] text-xs font-extrabold text-[#DCEBCA]">
            {weeklyRank ? `#${weeklyRank.rank}` : "—"}
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#245A1F] dark:text-[#A9C78B]">
              Your Weekly Rank
            </p>
            <p className="text-xs text-[#4b6043] dark:text-[#CFE1B9]">
              {weeklyRank
                ? `${weeklyRank.score} pts recorded this week`
                : "Complete an active challenge to place on this week's board"}
            </p>
          </div>
        </div>
        <Link
          href="/challenge/leaderboard"
          className="rounded-full border border-[#658354] bg-white px-3.5 py-1.5 text-xs font-bold text-[#245A1F] transition-colors hover:bg-[#245A1F] hover:text-white dark:bg-[#132A15] dark:text-[#CFE1B9] dark:hover:bg-[#3F7A2E]"
        >
          Full Leaderboard →
        </Link>
      </div>

      {rows.length === 0 ? (
        <div className="px-5 py-8 text-center text-sm text-[#606F49] dark:text-[#A6B98B]">
          No timed challenge scores posted yet this week. Be the first on the board!
        </div>
      ) : (
        <ul className="divide-y divide-[#ddead1] dark:divide-[#245A1F]">
          {rows.map((row) => (
            <li
              key={`${row.rank}-${row.user_id}`}
              className={`flex items-center justify-between gap-4 px-5 py-3 text-sm transition-colors ${
                row.is_me
                  ? "bg-[#ddead1]/75 font-bold text-[#0F2E12] dark:bg-[#245A1F]/70 dark:text-white"
                  : "hover:bg-[#DCEBCA]/40 dark:hover:bg-[#245A1F]/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold ${
                    row.rank === 1
                      ? "bg-[#245A1F] text-white"
                      : row.rank === 2
                        ? "bg-[#3F7A2E] text-white"
                        : row.rank === 3
                          ? "bg-[#6E9A47] text-white"
                          : "bg-[#ddead1] text-[#4b6043] dark:bg-[#0F2E12] dark:text-[#B5C99A]"
                  }`}
                >
                  {row.rank}
                </span>
                <div>
                  <span className="font-semibold">
                    {row.name}
                    {row.is_me ? " (You)" : ""}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="text-[#606F49] dark:text-[#A6B98B]">
                  {formatDuration(row.duration_ms)}
                </span>
                <span className="rounded-full bg-[#245A1F]/10 px-2.5 py-1 font-extrabold text-[#245A1F] dark:bg-[#A9C78B]/15 dark:text-[#A9C78B]">
                  {row.score} pts
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
