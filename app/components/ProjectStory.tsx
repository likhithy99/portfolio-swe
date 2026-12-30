"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "../data/portfolio";
import { ArrowIcon, GitHubIcon } from "./Icons";
import ProjectImage from "./ProjectImage";

function Chart({ chart }: { chart: NonNullable<Project["chart"]> }) {
  const max = Math.max(...chart.bars.map((b) => b.value));
  return (
    <div className="card mt-8 px-6 pt-6 pb-5">
      <div className="flex items-end justify-center gap-8 sm:gap-14" style={{ height: 150 }}>
        {chart.bars.map((b) => (
          <div key={b.label} className="flex flex-col items-center gap-2 w-24">
            <span className="mono text-xs accent-text">{b.value} {chart.unit}</span>
            <div style={{ width: 44, height: Math.max(4, Math.round((b.value / max) * 80)), background: "var(--accent)", borderRadius: "6px 6px 0 0" }} />
            <span className="text-xs text-center leading-tight" style={{ color: "var(--muted)" }}>{b.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-center" style={{ color: "var(--muted)" }}>{chart.caption}</p>
    </div>
  );
}

export default function ProjectStory({ project, onClose }: { project: Project; onClose: () => void }) {
  const [idx, setIdx] = useState(0);
  const imgs = project.images;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIdx((i) => Math.min(i + 1, imgs.length - 1));
      if (e.key === "ArrowLeft") setIdx((i) => Math.max(i - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, imgs.length]);

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end"
      style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="w-full max-w-[920px] h-full overflow-y-auto sm:rounded-l-[32px]"
        style={{ background: "#101010", borderLeft: "1px solid var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-10 py-5" style={{ background: "rgba(16,16,16,0.92)", backdropFilter: "blur(10px)", borderBottom: "1px solid var(--border)" }}>
          <span className="eyebrow">{project.kicker}</span>
          <button ref={closeRef} onClick={onClose} className="btn btn--ghost btn--icon" aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <div className="px-6 sm:px-10 pt-8 pb-16">
          <h2 className="chrome font-semibold uppercase" style={{ fontSize: "clamp(2.6rem, 6vw, 4.6rem)", lineHeight: 0.92 }}>
            {project.title}
          </h2>

          {imgs.length > 0 && (
            <figure className="mt-8 m-0">
              <div className="card overflow-hidden" style={{ aspectRatio: "16 / 10" }}>
                <ProjectImage img={imgs[idx]} title={project.title} eager />
              </div>
              <figcaption className="flex items-center justify-between gap-4 mt-4">
                <span className="text-sm" style={{ color: "var(--text-2)" }}>{imgs[idx].caption}</span>
                {imgs.length > 1 && (
                  <span className="flex items-center gap-2 shrink-0">
                    <button className="btn btn--ghost btn--icon" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)} aria-label="Previous image"><ArrowIcon dir="left" /></button>
                    <span className="mono text-xs" style={{ color: "var(--muted)" }}>{idx + 1} / {imgs.length}</span>
                    <button className="btn btn--ghost btn--icon" disabled={idx === imgs.length - 1} onClick={() => setIdx((i) => i + 1)} aria-label="Next image"><ArrowIcon /></button>
                  </span>
                )}
              </figcaption>
              {imgs.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                  {imgs.map((im, i) => (
                    <button
                      key={im.src}
                      onClick={() => setIdx(i)}
                      className={`shrink-0 w-28 h-[70px] rounded-xl overflow-hidden ${i === idx ? "gradient-border" : ""}`}
                      style={i === idx ? { padding: 2 } : { border: "1px solid var(--border)", opacity: 0.6 }}
                      aria-label={`Show image ${i + 1}: ${im.caption}`}
                    >
                      <div className="w-full h-full rounded-[10px] overflow-hidden"><ProjectImage img={im} title="" /></div>
                    </button>
                  ))}
                </div>
              )}
            </figure>
          )}

          <p className="mt-10 text-xl leading-relaxed">{project.story}</p>

          <div className="flex flex-wrap gap-3 mt-8">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--accent">
                <span className="live-dot" /> Live project <ArrowIcon dir="up-right" />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                <GitHubIcon /> Source code
              </a>
            )}
          </div>

          <div className="mt-12">
            <p className="eyebrow mb-6">What I built and learned</p>
            <ol className="list-none p-0 m-0 space-y-5">
              {project.built.map((b, i) => (
                <li key={i} className="grid grid-cols-[40px_1fr] gap-2 text-lg" style={{ color: "var(--text-2)" }}>
                  <span className="accent-text font-semibold">{String(i + 1).padStart(2, "0")}</span>
                  <span>{b}</span>
                </li>
              ))}
            </ol>
            {project.chart && <Chart chart={project.chart} />}
          </div>

          <div className="mt-12 pt-8" style={{ borderTop: "1px solid var(--border)" }}>
            <p className="eyebrow mb-4">Built with</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => <span key={t} className="pill">{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
