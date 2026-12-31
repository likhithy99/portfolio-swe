"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { getPortfolio, projectsInGroup, type Project } from "../data/portfolio";
import ProjectStory from "./ProjectStory";
import ProjectTile from "./ProjectTile";

/**
 * Bento layout on a 4 column grid:
 * the first project takes a 2x2 hero tile, the rest fill the 2x2 space beside it,
 * stretching to wide tiles when there are fewer of them.
 */
function sizes(n: number): ("hero" | "wide" | "small")[] {
  const rest = n - 1;
  if (rest <= 0) return ["hero"];
  if (rest === 1) return ["hero", "wide"];
  if (rest === 2) return ["hero", "wide", "wide"];
  if (rest === 3) return ["hero", "wide", "small", "small"];
  return ["hero", ...Array<"small">(rest).fill("small")];
}

const span: Record<string, string> = {
  hero: "md:col-span-2 md:row-span-2",
  wide: "md:col-span-2",
  small: "md:col-span-1",
};

export default function ProjectsSection() {
  const { projectGroups } = getPortfolio();
  const [active, setActive] = useState(projectGroups[0].id);
  const [open, setOpen] = useState<Project | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [thumb, setThumb] = useState({ x: 0, w: 0 });

  const group = projectGroups.find((g) => g.id === active)!;
  const items = projectsInGroup(active);
  const sz = sizes(items.length);

  // slide the glass thumb under the selected tab
  useLayoutEffect(() => {
    const measure = () => {
      const el = tabs.current[projectGroups.findIndex((g) => g.id === active)];
      if (el) setThumb({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, projectGroups]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + projectGroups.length) % projectGroups.length;
    setActive(projectGroups[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section id="projects" className="px-6">
      <div className="max-w-[1180px] mx-auto py-24" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <h2 className="heading text-2xl">Projects</h2>
            <p className="mt-3 max-w-md text-[0.95rem]" style={{ color: "var(--muted)" }}>{group.blurb}</p>
          </div>
          <div className="max-w-full overflow-x-auto">
            <div className="segmented" role="tablist" aria-label="Project groups">
              <span aria-hidden className="segmented__thumb" style={{ width: thumb.w, transform: `translateX(${thumb.x}px)` }} />
              {projectGroups.map((g, i) => (
                <button
                  key={g.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${g.id}`}
                  aria-selected={active === g.id}
                  aria-controls="project-panel"
                  tabIndex={active === g.id ? 0 : -1}
                  onClick={() => setActive(g.id)}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  <span className="sm:hidden">{g.mobile}</span>
                  <span className="hidden sm:inline">{g.short}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          key={active}
          id="project-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[280px]"
        >
          {items.map((p, i) => (
            <div key={p.id} className={`${span[sz[i]]} ${sz[i] === "hero" ? "min-h-[440px] md:min-h-0" : "min-h-[280px] md:min-h-0"}`}>
              <ProjectTile project={p} size={sz[i]} delay={i * 50} onOpen={() => setOpen(p)} />
            </div>
          ))}
        </div>
      </div>
      {open && <ProjectStory project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
