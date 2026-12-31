import type { Project } from "../data/portfolio";
import { ArrowIcon } from "./Icons";
import ProjectImage from "./ProjectImage";

/**
 * One project in the bento grid.
 * "hero" tiles are the large featured tile in each group and show more detail.
 */
export default function ProjectTile({
  project,
  size,
  delay,
  onOpen,
}: {
  project: Project;
  size: "hero" | "wide" | "small";
  delay: number;
  onOpen: () => void;
}) {
  const hero = size === "hero";
  return (
    <button
      onClick={onOpen}
      className="tile glass tile-in group w-full h-full flex flex-col"
      style={{ animationDelay: `${delay}ms` }}
      aria-label={`Open ${project.title}: ${project.hook}`}
    >
      {/* image */}
      <div className={`relative flex-1 ${size === "wide" ? "min-h-[110px]" : "min-h-[160px]"} overflow-hidden m-2 mb-0 rounded-[22px]`}>
        <div className="tile__media">
          <ProjectImage img={project.images[0]} title={project.title} zoom={!hero} />
        </div>
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, transparent 55%, rgba(12,12,12,0.55))" }}
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {project.liveUrl && (
            <span className="pill" style={{ color: "#fff", fontSize: "0.72rem", padding: "0.3rem 0.7rem", background: "rgba(20,20,22,0.72)", borderColor: "rgba(255,255,255,0.14)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
              <span className="live-dot" style={{ width: 6, height: 6 }} /> Live
            </span>
          )}
          {project.status === "in-progress" && (
            <span className="pill" style={{ color: "#fff", fontSize: "0.72rem", padding: "0.3rem 0.7rem", background: "rgba(20,20,22,0.72)", borderColor: "rgba(255,255,255,0.14)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
              In progress
            </span>
          )}
        </div>
      </div>

      {/* text */}
      <div className={`${size === "wide" ? "px-5 pt-4 pb-5" : "p-5"} ${hero ? "sm:p-7" : ""} w-full`}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow" style={{ fontSize: "0.66rem" }}>{project.kicker}</p>
            <h3
              className={`font-semibold mt-1.5 leading-tight ${hero ? "text-3xl sm:text-4xl" : "text-xl"}`}
              style={{ color: "#fff" }}
            >
              {project.title}
            </h3>
          </div>
          <span
            aria-hidden
            className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center glass-strong transition-transform duration-500 group-hover:translate-x-1"
            style={{ transitionTimingFunction: "var(--ease-ios)" }}
          >
            <ArrowIcon size={16} />
          </span>
        </div>
        {(hero || size === "wide") && (
          <p className={`mt-3 ${hero ? "text-lg" : "text-[0.95rem] line-clamp-2"} leading-relaxed`} style={{ color: "var(--text-2)" }}>
            {project.hook}
          </p>
        )}
        {hero && (
          <div className="flex flex-wrap gap-2 mt-4">
            {project.highlights.map((h) => (
              <span key={h} className="pill" style={{ color: "#fff" }}>{h}</span>
            ))}
            {project.tags.slice(0, 3).map((t) => (
              <span key={t} className="pill pill--mono">{t}</span>
            ))}
          </div>
        )}
      </div>
    </button>
  );
}
