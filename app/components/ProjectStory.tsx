"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "../data/portfolio";
import { ArrowIcon, GitHubIcon } from "./Icons";
import ProjectImage from "./ProjectImage";

function Chart({ chart }: { chart: NonNullable<Project["chart"]> }) {
  const max = Math.max(...chart.bars.map((b) => b.value));
  return (
    <div className="surface rounded-2xl mt-8 px-6 pt-6 pb-5">
      <div className="flex items-end justify-center gap-8 sm:gap-14" style={{ height: 150 }}>
        {chart.bars.map((b) => (
          <div key={b.label} className="flex flex-col items-center gap-2 w-24">
            <span className="mono text-xs" style={{ color: "var(--text)" }}>{b.value} {chart.unit}</span>
            <div style={{ width: 44, height: Math.max(4, Math.round((b.value / max) * 80)), background: "var(--link)", borderRadius: "6px 6px 0 0" }} />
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
  const [closing, setClosing] = useState(false);
  const [drag, setDrag] = useState(0);
  const imgs = project.images;
  const closeRef = useRef<HTMLButtonElement>(null);
  const startY = useRef<number | null>(null);

  // play the closing animation, then unmount
  const close = useCallback(() => {
    if (closing) return;
    setClosing(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(onClose, reduce ? 0 : 320);
  }, [closing, onClose]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setIdx((i) => Math.min(i + 1, imgs.length - 1));
      if (e.key === "ArrowLeft") setIdx((i) => Math.max(i - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [close, imgs.length]);

  // swipe down on the handle to dismiss, like an iOS sheet
  const onTouchStart = (e: React.TouchEvent) => (startY.current = e.touches[0].clientY);
  const onTouchMove = (e: React.TouchEvent) => {
    if (startY.current !== null) setDrag(Math.max(0, e.touches[0].clientY - startY.current));
  };
  const onTouchEnd = () => {
    if (drag > 110) close();
    else setDrag(0);
    startY.current = null;
  };

  return (
    <div
      className={`sheet-backdrop fixed inset-0 z-[60] flex items-end md:items-center justify-center md:p-8 ${closing ? "is-closing" : ""}`}
      style={{ background: "rgba(0,0,0,0.6)" }}
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className={`sheet surface w-full md:max-w-[960px] h-[94vh] md:h-auto md:max-h-[90vh] overflow-y-auto rounded-t-[32px] md:rounded-[32px] overscroll-contain ${closing ? "is-closing" : ""}`}
        style={drag ? { transform: `translateY(${drag}px)`, transition: "none" } : undefined}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sticky top-0 z-10 px-6 sm:px-10 pt-3 pb-4"
          style={{ background: "rgba(23,24,27,0.92)", backdropFilter: "saturate(180%) blur(20px)", WebkitBackdropFilter: "saturate(180%) blur(20px)", borderBottom: "1px solid var(--line)" }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div aria-hidden className="md:hidden mx-auto mb-3 w-10 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.3)" }} />
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm" style={{ color: "var(--muted)" }}>{project.kicker}</span>
            <button ref={closeRef} onClick={close} className="btn btn--secondary btn--icon" style={{ width: 34, height: 34 }} aria-label="Close">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
        </div>

        <div className="px-6 sm:px-10 pt-8 pb-16">
          <h2 className="heading" style={{ fontSize: "clamp(2.2rem, 5vw, 3.4rem)", letterSpacing: "-0.035em" }}>
            {project.title}
          </h2>

          {imgs.length > 0 && (
            <figure className="mt-8 m-0">
              <div className="overflow-hidden rounded-[22px]" style={{ aspectRatio: "16 / 10", border: "1px solid var(--line)" }}>
                <ProjectImage img={imgs[idx]} title={project.title} eager />
              </div>
              <figcaption className="flex items-center justify-between gap-4 mt-4">
                <span className="text-sm" style={{ color: "var(--text-2)" }}>{imgs[idx].caption}</span>
                {imgs.length > 1 && (
                  <span className="flex items-center gap-2 shrink-0">
                    <button className="btn btn--secondary btn--icon" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)} aria-label="Previous image"><ArrowIcon dir="left" /></button>
                    <span className="mono text-xs" style={{ color: "var(--muted)" }}>{idx + 1} / {imgs.length}</span>
                    <button className="btn btn--secondary btn--icon" disabled={idx === imgs.length - 1} onClick={() => setIdx((i) => i + 1)} aria-label="Next image"><ArrowIcon /></button>
                  </span>
                )}
              </figcaption>
              {imgs.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                  {imgs.map((im, i) => (
                    <button
                      key={im.src}
                      onClick={() => setIdx(i)}
                      className="shrink-0 w-28 h-[70px] rounded-xl overflow-hidden"
                      style={i === idx ? { outline: "2px solid var(--link)", outlineOffset: 2 } : { border: "1px solid var(--line)", opacity: 0.55 }}
                      aria-label={`Show image ${i + 1}: ${im.caption}`}
                    >
                      <div className="w-full h-full rounded-[10px] overflow-hidden"><ProjectImage img={im} title="" /></div>
                    </button>
                  ))}
                </div>
              )}
            </figure>
          )}

          <p className="mt-10 text-xl leading-relaxed" style={{ color: "var(--text)" }}>{project.story}</p>

          <div className="flex flex-wrap gap-3 mt-8">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                Live project <ArrowIcon dir="up-right" />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
                <GitHubIcon /> Source code
              </a>
            )}
          </div>

          <div className="mt-12">
            <h3 className="heading text-lg mb-5">What I built and learned</h3>
            <ol className="list-none p-0 m-0 space-y-5">
              {project.built.map((b, i) => (
                <li key={i} className="grid grid-cols-[40px_1fr] gap-2 text-lg" style={{ color: "var(--text-2)" }}>
                  <span className="mono text-sm pt-1" style={{ color: "var(--muted)" }}>{String(i + 1).padStart(2, "0")}</span>
                  <span>{b}</span>
                </li>
              ))}
            </ol>
            {project.chart && <Chart chart={project.chart} />}
          </div>

          <div className="mt-12 pt-8" style={{ borderTop: "1px solid var(--line)" }}>
            <h3 className="heading text-lg mb-3">Built with</h3>
            <div className="flex flex-wrap gap-2">
              <p className="m-0" style={{ color: "var(--text-2)" }}>{project.tags.join(", ")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
