"use client";

import Image from "next/image";
import { ArrowLeftRight, GitFork } from "lucide-react";
import { CylinderCarousel } from "@/components/motion/cylinder-carousel";

// Icons only - the tools speak for themselves. The names stay in the
// accessible label and never render visually.
const tools: { name: string; file: string | null }[] = [
  { name: "TypeScript", file: "typescript.svg" },
  { name: "Python", file: "python.svg" },
  { name: "React", file: "react.svg" },
  { name: "PostgreSQL", file: "postgresql.svg" },
  { name: "Next.js", file: "nextjs.svg" },
  { name: "C++", file: "cplusplus.svg" },
  { name: "Prisma", file: "prisma.svg" },
  { name: "Playwright", file: "playwright.svg" },
  { name: "pandas", file: "pandas.svg" },
  { name: "CSS", file: "css3.svg" },
  { name: "Streamlit", file: "streamlit.svg" },
  { name: "Vitest", file: "vitest.svg" },
  { name: "HTML", file: "html5.svg" },
  { name: "scikit-learn", file: "scikitlearn.svg" },
  { name: "Auth.js", file: "authjs.webp" },
  { name: "Zod", file: "zod.webp" },
  { name: "XGBoost", file: null },
];

export function ProjectTools() {
  return (
    <section id="tools" className="project-tools shell" aria-labelledby="tools-title">
      <div className="tools-head">
        <div>
          <h2 id="tools-title">Tools behind <em>my apps.</em></h2>
        </div>
        <p className="tools-hint">
          <ArrowLeftRight size={14} aria-hidden="true" />
          Drag, scroll or use arrow keys to roll
        </p>
      </div>
      <div className="tool-stage">
        <CylinderCarousel
          variant="convex"
          itemSize={130}
          visibleItems={4}
          minScale={0.45}
          defaultIndex={2}
          autoRotate
          autoRotateInterval={2500}
          roleDescription="carousel of tool icons"
          className="tool-cylinder"
        >
          {tools.map(({ name, file }) => (
            <div className="tool-disc" key={name} role="img" aria-label={name}>
              {file ? (
                <Image
                  src={`/icons/tools/${file}`}
                  alt=""
                  width={58}
                  height={58}
                  unoptimized
                  draggable={false}
                />
              ) : (
                <GitFork size={46} aria-hidden="true" />
              )}
            </div>
          ))}
        </CylinderCarousel>
      </div>
    </section>
  );
}
