"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

// Observe individual items so adjacent cards can enter at different times.
const targets = [
  ".proof-item",
  ".section-heading", ".project-card", ".project-tools h2", ".tool-stage",
  ".activity-card:not(.skeleton)", ".workbench-card", ".timeline-card",
  ".capability-grid > div", ".closing-link", ".footer-bar > small", ".footer-bar nav a",
  ".case-prose > :is(h2, p, ul, figure, aside)",
  ".decision-grid > article", ".case-links", ".next-project > *",
].join(", ");

const threshold = 0.17;
const staggerMs = 150;

export function EntranceMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = scope.current;
    if (!root || !window.IntersectionObserver) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const registered = new Set<HTMLElement>();
    const observer = new IntersectionObserver((entries) => {
      // Only stagger siblings entering together. Offscreen items never wait for earlier rows.
      const counts = new Map<Element | null, number>();
      for (const entry of entries) {
        if (entry.intersectionRatio < threshold) continue;
        const element = entry.target as HTMLElement;
        const parent = element.parentElement;
        const index = counts.get(parent) ?? 0;
        counts.set(parent, index + 1);
        element.style.setProperty("--reveal-delay", `${index * staggerMs}ms`);
        element.dataset.reveal = "entered";
        observer.unobserve(element);
      }
    }, { threshold });

    function register(element: HTMLElement) {
      if (registered.has(element)) return;
      registered.add(element);
      observer.observe(element);
      element.dataset.reveal = "pending";
    }

    function scan(element: Element) {
      if (element instanceof HTMLElement && element.matches(targets)) register(element);
      element.querySelectorAll<HTMLElement>(targets).forEach(register);
    }

    // Suspense can insert the activity cards after the initial DOM has been scanned.
    const additions = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) if (node instanceof Element) scan(node);
      }
    });

    function reset() {
      additions.disconnect();
      observer.disconnect();
      for (const element of registered) {
        delete element.dataset.reveal;
        element.style.removeProperty("--reveal-delay");
      }
      registered.clear();
    }

    function sync() {
      reset();
      if (root && !preference.matches) {
        scan(root);
        additions.observe(root, { childList: true, subtree: true });
      }
    }

    sync();
    preference.addEventListener("change", sync);
    return () => {
      preference.removeEventListener("change", sync);
      reset();
    };
  }, [pathname]);

  return <div ref={scope} style={{ display: "contents" }}>{children}</div>;
}
