import type { Project } from "../data/portfolio";
import { ArrowIcon, GitHubIcon } from "./Icons";
import ProjectImage from "./ProjectImage";

export default function ProjectCard({ project, n, onOpen }: { project: Project; n: number; onOpen: () => void }) {
  return (
    <article
      className={`card overflow-hidden grid lg:grid-cols-[1fr_1.15fr] ${project.highlight ? "gradient-border" : ""}`}
      style={{ boxShadow: "0 -20px 60px -30px rgba(0,0,0,0.9)" }}
    >
      <div className="p-7 sm:p-10 flex flex-col order-2 lg:order-1">
        <div className="flex items-center justify-between gap-4">
          <span className="eyebrow">{project.layer}</span>
          <span className="accent-text font-semibold text-3xl leading-none">{String(n).padStart(2, "0")}</span>
        </div>

        <h3 className="chrome font-semibold uppercase mt-5" style={{ fontSize: "clamp(2rem, 3.6vw, 3.2rem)", lineHeight: 0.95 }}>
          <button onClick={onOpen} className="text-left uppercase">{project.title}</button>
        </h3>
        {project.highlight && (
          <span className="pill gradient-border mt-4 self-start" style={{ color: "#fff", fontSize: "0.72rem" }}>
            Featured
          </span>
        )}

        <p className="mt-5 text-lg" style={{ color: "var(--text-2)" }}>{project.hook}</p>

        <div className="flex flex-wrap gap-2 mt-5">
          {project.highlights.map((h) => (
            <span key={h} className="pill" style={{ color: "#fff", borderColor: "rgba(236,72,153,0.45)", background: "rgba(236,72,153,0.08)" }}>
              {h}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {project.tags.slice(0, 5).map((t) => (
            <span key={t} className="pill pill--mono">{t}</span>
          ))}
        </div>

        <div className="mt-auto pt-8 flex flex-wrap items-center gap-3">
          <button onClick={onOpen} className="btn btn--accent">
            Read the story <ArrowIcon />
          </button>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              <span className="live-dot" /> Live project
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--icon" aria-label={`${project.title} on GitHub`}>
              <GitHubIcon size={18} />
            </a>
          )}
        </div>
        <p className="mono text-xs mt-6" style={{ color: "var(--muted)" }}>
          {project.role} · {project.status === "completed" ? "Completed" : "In progress"}
          {project.images.length > 1 && ` · ${project.images.length} images`}
        </p>
      </div>

      <button
        onClick={onOpen}
        className="relative order-1 lg:order-2 min-h-[240px] lg:min-h-[520px] overflow-hidden"
        style={{ borderLeft: "1px solid var(--border)" }}
        aria-label={`Open ${project.title}`}
      >
        <div className="absolute inset-0 transition-transform duration-700 hover:scale-[1.03]">
          <ProjectImage img={project.images[0]} title={project.title} />
        </div>
      </button>
    </article>
  );
}
