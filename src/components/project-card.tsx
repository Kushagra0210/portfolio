import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectCaseStudy } from "@/types/portfolio";

function repoName(project: ProjectCaseStudy) {
  const match = project.repoUrl.match(/github\.com\/([^/]+)\/([^/?#]+)/i);
  return {
    owner: match?.[1] ?? "Kushagra0210",
    name: (match?.[2] ?? project.slug).replace(/\.git$/, ""),
  };
}

export function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  const repo = repoName(project);
  const caseStudy = `/work/${project.slug}`;

  return (
    <article className="project-card" style={{ "--project-accent": project.accent } as React.CSSProperties}>
      <div className="project-visual">
        <Link className="project-visual-hit" href={caseStudy} aria-label={`Read ${project.title} case study`} />
        {project.liveEnabled && project.liveUrl ? (
          <a className="project-live" href={project.liveUrl} target="_blank" rel="noreferrer">
            Live demo
            <span className="live-arrow" aria-hidden="true">
              <ArrowUpRight className="a1" size={12} />
              <ArrowUpRight className="a2" size={12} />
            </span>
          </a>
        ) : null}
        {project.slug === "dsa-revision-tracker" ? (
          <div className="revision-preview">
            <strong>Revision schedule</strong>
            <ol aria-label="Review intervals in days">
              {[3, 7, 15, 21, 60, 90].map(days => <li key={days}>+{days} days</li>)}
            </ol>
            <small>Due dates follow the learner’s local timezone.</small>
          </div>
        ) : (
          <div className="project-shot">
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              sizes="(max-width: 640px) 86vw, 520px"
            />
          </div>
        )}
      </div>
      <div className="project-band">
        <div className="project-main">
          <h3 className="project-repo">
            <span className="project-repo-mark" aria-hidden="true" />
            <b>{repo.owner}</b><span className="slash">/</span><b>{repo.name}</b>
          </h3>
          <p className="project-summary">{project.summary}</p>
        </div>
        <Link className="project-case" href={caseStudy}>Read case study <ArrowRight size={15} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}
