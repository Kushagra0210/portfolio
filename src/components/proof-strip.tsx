import { ArrowUpRight } from "lucide-react";
import { proofMetrics } from "@/data/projects";
import { getActivity } from "@/lib/activity";

export async function ProofStrip() {
  const [github, leetcode] = await getActivity();
  const metrics = proofMetrics.map((metric) => {
    if (metric.label === "GitHub") return {
      ...metric,
      value: github.total,
      detail: `${github.activeDays} active days in ${github.year}`,
    };
    if (metric.label === "LeetCode") return {
      ...metric,
      value: leetcode.total,
      detail: leetcode.highestContestRating ? `Peak contest rating ${leetcode.highestContestRating}` : metric.detail,
    };
    return metric;
  });
  return (
    <div className="proof-strip" role="group" aria-label="Quick proof points">
      {metrics.map((metric) => {
        const content = (
          <>
            <span className="proof-label">{metric.label}</span>
            <span className="proof-value"><strong>{metric.value}</strong>{" "}<span>{metric.unit}</span></span>
            {metric.detail && <small>{metric.detail}</small>}
            {metric.href && <ArrowUpRight size={14} aria-hidden="true" />}
          </>
        );
        return metric.href ? (
          <a key={metric.label} href={metric.href} target="_blank" rel="noreferrer" className="proof-item">
            {content}
          </a>
        ) : (
          <div key={metric.label} className="proof-item">{content}</div>
        );
      })}
    </div>
  );
}
