import { Flame } from "lucide-react";
import { Suspense } from "react";
import { githubBestDaySnapshot, leetcodeSnapshot } from "@/data/activity-snapshots";
import { profile } from "@/data/projects";
import { getGitHubBestDay, getLeetCodePeakRating } from "@/lib/activity";
import type { Platform } from "@/types/portfolio";

const links = [
  { platform: "github", label: "GitHub", record: true },
  { platform: "linkedin", label: "LinkedIn", record: false },
  { platform: "leetcode", label: "LeetCode", record: true },
] as const;

const records = {
  github: { label: "Best day", unit: "contribs", description: "contributions in one day", snapshot: githubBestDaySnapshot, load: getGitHubBestDay },
  leetcode: { label: "Peak rating", unit: "", description: "highest contest rating", snapshot: leetcodeSnapshot.highestContestRating, load: getLeetCodePeakRating },
};

function RecordValue({ platform, value }: { platform: Platform; value: number | undefined }) {
  const { label, unit, description } = records[platform];
  const formatted = value?.toLocaleString("en-US");

  return (
    <>
      <span id={`hero-${platform}-record`} hidden>{formatted ? `${formatted} ${description}` : "Record unavailable"}</span>
      <span className="hero-profile-stat" aria-hidden="true">
        <span>{label}</span>
        <strong>{formatted ?? "—"}{unit && <small>{unit}</small>}</strong>
      </span>
    </>
  );
}

async function LiveRecord({ platform }: { platform: Platform }) {
  return <RecordValue platform={platform} value={await records[platform].load()} />;
}

export function HeroProfiles() {
  return (
    <nav className="hero-profiles" aria-label="Developer profiles">
      {links.map(({ platform, label, record }) => (
        <a
          key={platform}
          className={record ? "hero-profile-link hero-profile-link-record" : "hero-profile-link"}
          data-platform={platform}
          href={profile[platform]}
          target="_blank"
          rel="noreferrer"
          aria-describedby={record ? `hero-${platform}-record` : undefined}
        >
          <span className="hero-profile-name">
            <span className="hero-profile-icon" aria-hidden="true" style={{ maskImage: `url(/icons/${platform}.svg)` }} />
            {label}
          </span>
          {record && (
            <span className="hero-profile-record">
              {platform === "leetcode" && <Flame className="hero-profile-flame" aria-hidden="true" />}
              <Suspense fallback={<RecordValue platform={platform} value={records[platform].snapshot} />}>
                <LiveRecord platform={platform} />
              </Suspense>
            </span>
          )}
        </a>
      ))}
    </nav>
  );
}
