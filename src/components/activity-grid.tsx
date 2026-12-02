import { ArrowUpRight, Crown } from "lucide-react";
import { SiGithub, SiLeetcode } from "react-icons/si";
import { GithubContributionCard } from "@/components/github-contribution";
import type { ActivityDay, ActivitySummary } from "@/types/portfolio";

function longestStreak(days: ActivityDay[]) {
  let best = 0;
  let run = 0;
  let previous: string | null = null;
  for (const day of [...days].sort((a, b) => a.date.localeCompare(b.date))) {
    if (day.count <= 0) {
      run = 0;
      previous = null;
      continue;
    }
    const consecutive = previous !== null && Date.parse(day.date) - Date.parse(previous) === 86_400_000;
    run = consecutive ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day.date;
  }
  return best;
}

export function ActivityGrid({ summary }: { summary: ActivitySummary }) {
  const isGitHub = summary.platform === "github";
  const contributions = summary.days.map(({ date, count }) => ({ date, count }));
  const streak = isGitHub ? longestStreak(summary.days) : summary.streak;

  return (
    <article className={`activity-card ${summary.platform}`}>
      <div className="activity-header">
        <p className="activity-platform">
          <span className="activity-logo" aria-hidden="true">
            {isGitHub ? <SiGithub size={15} /> : <SiLeetcode size={15} />}
          </span>
          <span className="activity-platform-name">{summary.label}</span>
          <span className="activity-platform-year">{summary.year}</span>
        </p>
        <a href={summary.profileUrl} target="_blank" rel="noreferrer" aria-label={`Open ${summary.label} profile`}><ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
      <div className="activity-body">
        <div className="activity-main">
          <GithubContributionCard
            className="activity-contribution max-w-none rounded-none border-0 bg-transparent p-0 shadow-none"
            year={summary.year}
            years={[summary.year]}
            username={isGitHub ? "Kushagra0210" : "kushagra0210"}
            unitLabel={isGitHub ? "contributions" : "submissions"}
            palette={summary.platform}
            contributions={contributions}
          />
          {summary.breakdown?.length ? (
            <dl className="activity-breakdown">
              {summary.breakdown.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
            </dl>
          ) : null}
        </div>
        <aside className="activity-stats" aria-label={`${summary.label} activity summary`}>
          {summary.highestContestRating != null && (
            <p className="activity-stat activity-rating">
              <strong>{summary.highestContestRating.toLocaleString("en-US")}<Crown size={16} aria-hidden="true" /></strong>
              <span>Peak contest rating</span>
            </p>
          )}
          <p className="activity-stat"><strong>{summary.activeDays}</strong><span>active days</span></p>
          {streak ? <p className="activity-stat"><strong>{streak}-day</strong><span>{isGitHub ? "longest streak" : "current streak"}</span></p> : null}
        </aside>
      </div>
    </article>
  );
}
