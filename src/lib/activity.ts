import { unstable_cache } from "next/cache";
import { cache } from "react";
import { z } from "zod";
import { githubBestDaySnapshot, githubSnapshot, leetcodeSnapshot } from "@/data/activity-snapshots";
import type { ActivityDay, ActivitySummary } from "@/types/portfolio";

const githubContributionsUrl = "https://github-contributions-api.jogruber.de/v4/Kushagra0210";

const githubResponseSchema = z.object({
  total: z.record(z.string(), z.number()),
  contributions: z.array(z.object({
    date: z.string(),
    count: z.number().nonnegative(),
    level: z.number().min(0).max(4),
  })),
});

const leetcodeResponseSchema = z.object({
  data: z.object({
    userContestRankingHistory: z.array(z.object({ attended: z.boolean(), rating: z.number() })).nullable().optional(),
    matchedUser: z.object({
      userCalendar: z.object({
        streak: z.number(),
        totalActiveDays: z.number(),
        submissionCalendar: z.string(),
      }),
      submitStatsGlobal: z.object({
        acSubmissionNum: z.array(z.object({
          difficulty: z.string(),
          count: z.number(),
          submissions: z.number(),
        })),
      }),
    }),
  }),
});

function levelFor(count: number, max: number): ActivityDay["level"] {
  if (count <= 0 || max <= 0) return 0;
  return Math.min(4, Math.max(1, Math.ceil((count / max) * 4))) as ActivityDay["level"];
}

export function normalizeLeetCodeCalendar(calendar: string): ActivityDay[] {
  const parsed = z.record(z.string(), z.number().nonnegative()).parse(JSON.parse(calendar));
  const entries = Object.entries(parsed);
  const max = Math.max(0, ...entries.map(([, count]) => count));
  return entries.map(([timestamp, count]) => ({
    date: new Date(Number(timestamp) * 1000).toISOString().slice(0, 10),
    count,
    level: levelFor(count, max),
  }));
}

export function normalizeGitHubDays(days: Array<{ date: string; count: number; level: number }>): ActivityDay[] {
  return days.map((day) => ({
    date: day.date,
    count: day.count,
    level: Math.min(4, Math.max(0, day.level)) as ActivityDay["level"],
  }));
}

const fetchGitHub = unstable_cache(async (year: number): Promise<ActivitySummary> => {
  try {
    const response = await fetch(`${githubContributionsUrl}?y=${year}`, { signal: AbortSignal.timeout(6000) });
    if (!response.ok) throw new Error(`GitHub activity returned ${response.status}`);
    const data = githubResponseSchema.parse(await response.json());
    const days = normalizeGitHubDays(data.contributions);
    return {
      ...githubSnapshot,
      year,
      totalLabel: `contributions in ${year}`,
      total: data.total[String(year)] ?? days.reduce((sum, day) => sum + day.count, 0),
      activeDays: days.filter((day) => day.count > 0).length,
      days,
      source: "live",
      updatedAt: new Date().toISOString(),
    };
  } catch {
    return githubSnapshot;
  }
}, ["github-activity"], { revalidate: 3600 });

export async function getGitHubBestDay(): Promise<number> {
  try {
    const response = await fetch(githubContributionsUrl, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return githubBestDaySnapshot;
    const { contributions } = githubResponseSchema.parse(await response.json());
    return contributions.reduce((best, day) => Math.max(best, day.count), githubBestDaySnapshot);
  } catch {
    return githubBestDaySnapshot;
  }
}

const fetchLeetCode = cache(unstable_cache(async (year: number): Promise<ActivitySummary> => {
  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        query: `query userProfileCalendar($username: String!, $year: Int) { matchedUser(username: $username) { userCalendar(year: $year) { streak totalActiveDays submissionCalendar } submitStatsGlobal { acSubmissionNum { difficulty count submissions } } } userContestRankingHistory(username: $username) { attended rating } }`,
        variables: { username: "kushagra0210", year },
      }),
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) throw new Error(`LeetCode returned ${response.status}`);
    const result = leetcodeResponseSchema.parse(await response.json()).data;
    const data = result.matchedUser;
    const ratings = result.userContestRankingHistory?.filter((contest) => contest.attended).map((contest) => contest.rating) ?? [];
    const solved = data.submitStatsGlobal.acSubmissionNum;
    const all = solved.find((item) => item.difficulty === "All");
    return {
      ...leetcodeSnapshot,
      year,
      highestContestRating: ratings.length ? Math.round(Math.max(...ratings)) : undefined,
      total: all?.count ?? leetcodeSnapshot.total,
      activeDays: data.userCalendar.totalActiveDays,
      streak: data.userCalendar.streak,
      breakdown: solved.filter((item) => item.difficulty !== "All").map((item) => ({ label: item.difficulty, value: item.count })),
      days: normalizeLeetCodeCalendar(data.userCalendar.submissionCalendar),
      source: "live",
      updatedAt: new Date().toISOString(),
    };
  } catch {
    return leetcodeSnapshot;
  }
}, ["leetcode-activity"], { revalidate: 3600 }));

export async function getLeetCodePeakRating(): Promise<number | undefined> {
  const activity = await fetchLeetCode(new Date().getUTCFullYear());
  return activity.highestContestRating ?? leetcodeSnapshot.highestContestRating;
}

export async function getActivity(): Promise<[ActivitySummary, ActivitySummary]> {
  const year = new Date().getUTCFullYear();
  return Promise.all([fetchGitHub(year), fetchLeetCode(year)]);
}
