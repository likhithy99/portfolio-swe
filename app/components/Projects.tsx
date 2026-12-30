"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { projects, type Project } from "../data/projects";
import SectionHead from "./SectionHead";

// ─── Categories ───────────────────────────────────────────────────────────────

const CATEGORIES = ["All", "AI & ML", "Cloud & DevOps", "Data"] as const;
type Category = (typeof CATEGORIES)[number];

function categoryOf(p: Project): Exclude<Category, "All"> {
  const l = p.layer.toLowerCase();
  if (l.includes("ai") || l.includes("data science")) return "AI & ML";
  if (l.includes("data")) return "Data";
  return "Cloud & DevOps";
}

// ─── Icons ────────────────────────────────────────────────────────────────────

function GitHubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function Arrow({ dir = "right", size = 16 }: { dir?: "left" | "right"; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {dir === "right" ? <path d="M5 12h14M13 6l6 6-6 6" /> : <path d="M19 12H5M11 6l-6 6 6 6" />}
    </svg>
  );
}

function ExternalIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

// ─── Card preview (screenshot, or a drawn placeholder per category) ──────────

function seeded(id: string, n: number) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 9973;
  return Array.from({ length: n }, (_, i) => 30 + ((h * (i + 3) * 37) % 65));
}

function Preview({ project }: { project: Project }) {
  if (project.screenshots.length > 0) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.screenshots[0]}
        alt=""
        className="w-full h-full object-cover object-top"
        loading="lazy"
      />
    );
  }
  const cat = categoryOf(project);
  const vals = seeded(project.id + project.title, 10);
  return (
    <div className="w-full h-full p-4 flex flex-col" style={{ background: "#fbfcf9" }} aria-hidden>
      <div className="flex gap-1.5 mb-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="w-2 h-2 rounded-full" style={{ background: "rgba(19,23,19,0.12)" }} />
        ))}
      </div>
      <div className="h-2 w-2/5 rounded-full mb-2" style={{ background: "var(--ink)" }} />
      <div className="h-1.5 w-3/5 rounded-full mb-4" style={{ background: "rgba(19,23,19,0.12)" }} />
      <div className="flex-1 relative">
        {cat === "Data" && (
          <svg viewBox="0 0 200 70" className="w-full h-full" preserveAspectRatio="none">
            {["raw", "stage", "marts"].map((t, i) => (
              <g key={t}>
                <rect x={8 + i * 66} y={18} width={50} height={30} rx={6} fill={i === 2 ? "var(--green)" : "var(--green-soft)"} />
                {i < 2 && <line x1={58 + i * 66} y1={33} x2={74 + i * 66} y2={33} stroke="var(--green)" strokeWidth="2" className="flow-line" />}
              </g>
            ))}
          </svg>
        )}
        {cat === "Cloud & DevOps" && (
          <svg viewBox="0 0 200 70" className="w-full h-full" preserveAspectRatio="none">
            <polyline
              fill="none"
              stroke="var(--green)"
              strokeWidth="2"
              points={vals.map((v, i) => `${10 + i * 20},${70 - v * 0.8}`).join(" ")}
            />
            {vals.map((v, i) => (
              <circle key={i} cx={10 + i * 20} cy={70 - v * 0.8} r={2.6} fill="#fff" stroke="var(--green)" strokeWidth="1.6" />
            ))}
          </svg>
        )}
        {cat === "AI & ML" && (
          <div className="flex items-end gap-1.5 h-full">
            {vals.map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-t"
                style={{ height: `${v}%`, background: i === 6 ? "var(--green)" : "rgba(var(--green-rgb),0.18)" }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Small bar chart (used in some stories) ──────────────────────────────────

function BarChart({ chart }: { chart: NonNullable<Project["chart"]> }) {
  const max = Math.max(...chart.bars.map((b) => b.value));
  return (
    <div className="mt-8 rounded-2xl px-6 pt-6 pb-5" style={{ background: "rgba(255,255,255,0.7)", border: "1px solid var(--line)" }}>
      <div className="flex items-end justify-center gap-8 sm:gap-14" style={{ height: 150 }}>
        {chart.bars.map((bar) => (
          <div key={bar.label} className="flex flex-col items-center gap-2 w-24">
            <span className="mono text-xs" style={{ color: "var(--green)" }}>{bar.value} {chart.unit}</span>
            <div style={{ width: 44, height: Math.max(4, Math.round((bar.value / max) * 80)), background: "var(--green)", borderRadius: "6px 6px 0 0" }} />
            <span className="text-xs text-center leading-tight" style={{ color: "var(--muted)" }}>{bar.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-center" style={{ color: "var(--muted)" }}>{chart.caption}</p>
    </div>
  );
}

// ─── Case-study panel ─────────────────────────────────────────────────────────

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [imgIdx, setImgIdx] = useState(0);
  const shots = project.screenshots;
  const labels = project.screenshotLabels ?? shots.map((_, i) => String(i + 1));
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && shots.length) setImgIdx((i) => Math.min(i + 1, shots.length - 1));
      else if (e.key === "ArrowLeft" && shots.length) setImgIdx((i) => Math.max(i - 1, 0));
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, shots.length]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-stretch justify-end"
      style={{ background: "rgba(19, 30, 22, 0.35)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="glass-strong w-full max-w-[860px] h-full overflow-y-auto sm:rounded-l-[32px]"
        style={{ background: "rgba(246, 248, 243, 0.96)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-10 py-5" style={{ background: "rgba(246,248,243,0.92)", borderBottom: "1px solid var(--line)", backdropFilter: "blur(10px)" }}>
          <span className="eyebrow">
            <b>{project.id}</b> {project.kicker}
          </span>
          <button ref={closeRef} onClick={onClose} className="btn btn--ghost btn--icon" aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <div className="px-6 sm:px-10 pt-8 pb-14">
          <h3 className="display" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)" }}>
            {project.title}
          </h3>
          <p className="mt-6 text-lg sm:text-xl leading-relaxed" style={{ color: "var(--ink-2)" }}>
            {project.story}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            <span className="chip">
              <span className="w-2 h-2 rounded-full mr-2" style={{ background: project.status === "completed" ? "var(--green)" : "#d39b1c" }} />
              {project.status === "completed" ? "Completed" : "In progress"}
            </span>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary" style={{ padding: "0.55rem 1.1rem" }}>
                Live demo <ExternalIcon />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost" style={{ padding: "0.55rem 1.1rem" }}>
                <GitHubIcon /> Source
              </a>
            )}
          </div>

          {shots.length > 0 && (
            <div className="mt-10">
              <div className="frame">
                <div className="rounded-2xl overflow-hidden glass">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shots[imgIdx]} alt={`${project.title}: ${labels[imgIdx]}`} className="w-full block" style={{ maxHeight: 440, objectFit: "contain", background: "#fff" }} />
                </div>
              </div>
              {shots.length > 1 && (
                <div className="flex items-center justify-center gap-4 mt-6">
                  <button className="btn btn--ghost btn--icon" disabled={imgIdx === 0} onClick={() => setImgIdx((i) => Math.max(i - 1, 0))} aria-label="Previous screenshot">
                    <Arrow dir="left" />
                  </button>
                  <span className="mono text-xs" style={{ color: "var(--muted)" }}>
                    {labels[imgIdx]} · {imgIdx + 1}/{shots.length}
                  </span>
                  <button className="btn btn--ghost btn--icon" disabled={imgIdx === shots.length - 1} onClick={() => setImgIdx((i) => Math.min(i + 1, shots.length - 1))} aria-label="Next screenshot">
                    <Arrow />
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="mt-12">
            <div className="eyebrow mb-6">What I built and learned</div>
            <ul className="space-y-4 list-none p-0 m-0">
              {project.built.map((b, i) => (
                <li key={i} className="flex gap-4 leading-relaxed" style={{ color: "var(--ink-2)" }}>
                  <span className="mono text-xs pt-1 shrink-0" style={{ color: "var(--green)" }}>{String(i + 1).padStart(2, "0")}</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            {project.chart && <BarChart chart={project.chart} />}
          </div>

          <div className="mt-12 pt-8" style={{ borderTop: "1px solid var(--line)" }}>
            <div className="mono text-[11px] tracking-widest uppercase mb-4" style={{ color: "var(--muted)" }}>
              Built with
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="glass rounded-[26px] p-3 card-lift flex flex-col group">
      <button
        onClick={onOpen}
        className="block w-full rounded-[18px] overflow-hidden text-left"
        style={{ aspectRatio: "16 / 10", border: "1px solid var(--line)" }}
        aria-label={`Read the story: ${project.title}`}
      >
        <Preview project={project} />
      </button>
      <div className="px-3 pt-5 pb-3 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <span className="mono text-[10.5px] tracking-widest uppercase" style={{ color: "var(--green)" }}>
            {project.layer}
          </span>
          <span className="display" style={{ fontSize: "1.9rem", color: "transparent", WebkitTextStroke: "1px rgba(19,23,19,0.25)" }}>
            {project.id}
          </span>
        </div>
        <h3 className="display mt-1" style={{ fontSize: "1.75rem", lineHeight: 0.95 }}>
          <button onClick={onOpen} className="text-left uppercase">
            {project.title}
          </button>
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          {project.hook}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.highlights.map((h) => (
            <span key={h} className="chip" style={{ background: "var(--green-soft)", borderColor: "transparent", color: "var(--green-deep)", fontWeight: 600, fontSize: "0.75rem" }}>{h}</span>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {project.tags.slice(0, 4).map((t) => (
            <span key={t} className="chip chip--mono">{t}</span>
          ))}
          {project.tags.length > 4 && <span className="chip chip--mono">and {project.tags.length - 4} more</span>}
        </div>
        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-xs" style={{ color: "var(--muted)" }}>
            <span className="w-2 h-2 rounded-full" style={{ background: project.status === "completed" ? "var(--green)" : "#d39b1c" }} />
            {project.status === "completed" ? "Completed" : "In progress"}
            {project.liveUrl && " · Live"}
          </span>
          <button onClick={onOpen} className="link-arrow">
            Read the story <Arrow size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function Projects() {
  const [filter, setFilter] = useState<Category>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const railRef = useRef<HTMLDivElement>(null);

  const shown = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => categoryOf(p) === filter)),
    [filter]
  );

  const updateEdges = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    railRef.current?.scrollTo({ left: 0 });
    updateEdges();
  }, [filter, updateEdges]);

  const scrollBy = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 760), behavior: "smooth" });
  };

  return (
    <section id="work" className="py-28">
      <div className="max-w-[1280px] mx-auto px-6">
        <SectionHead
          num="01"
          label="Selected work"
          intro="AI products, cloud setups and data pipelines I built from start to finish. Pick any card to read the story behind it."
        >
          Systems I&apos;ve
          <br />
          built and <em>shipped</em>
        </SectionHead>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4" data-reveal>
          <div className="glass rounded-full p-1.5 flex flex-wrap gap-1" role="tablist" aria-label="Filter projects">
            {CATEGORIES.map((c) => {
              const count = c === "All" ? projects.length : projects.filter((p) => categoryOf(p) === c).length;
              const on = filter === c;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFilter(c)}
                  className="rounded-full px-4 py-2 text-sm font-semibold transition-colors"
                  style={{ background: on ? "var(--green)" : "transparent", color: on ? "#fff" : "var(--ink-2)" }}
                >
                  {c} <span style={{ opacity: 0.6 }}>{count}</span>
                </button>
              );
            })}
          </div>
          <div className="flex gap-2">
            <button className="btn btn--ghost btn--icon" onClick={() => scrollBy(-1)} disabled={edges.start} aria-label="Scroll projects left">
              <Arrow dir="left" />
            </button>
            <button className="btn btn--ghost btn--icon" onClick={() => scrollBy(1)} disabled={edges.end} aria-label="Scroll projects right">
              <Arrow />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        onScroll={updateEdges}
        className="rail mt-8 max-w-[1280px] mx-auto"
        data-reveal
      >
        {shown.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={() => setOpen(p)} />
        ))}
      </div>

      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
