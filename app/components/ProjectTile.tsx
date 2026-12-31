import type { Project } from "../data/portfolio";
import ProjectImage from "./ProjectImage";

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
      className="tile surface tile-in w-full h-full flex flex-col"
      style={{ animationDelay: `${delay}ms` }}
      aria-label={`Open ${project.title}`}
    >
      <div className={`relative flex-1 ${size === "wide" ? "min-h-[110px]" : "min-h-[160px]"} overflow-hidden`} style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="tile__media">
          <ProjectImage img={project.images[0]} title={project.title} zoom={!hero} />
        </div>
      </div>

      <div className={`w-full ${hero ? "p-6 sm:p-7" : "px-5 py-4"}`}>
        <div className="flex items-center gap-3 text-sm" style={{ color: "var(--muted)" }}>
          <span>{project.layer}</span>
          {project.liveUrl && (
            <span className="flex items-center gap-1.5" style={{ color: "var(--text-2)" }}>
              <span className="dot" /> Live
            </span>
          )}
          {project.status === "in-progress" && <span>In progress</span>}
        </div>
        <h3 className={`heading mt-1.5 ${hero ? "text-3xl" : "text-lg"}`}>{project.title}</h3>
        {(hero || size === "wide") && (
          <p className={`mt-2 ${hero ? "text-lg" : "text-[0.95rem] line-clamp-2"}`} style={{ color: "var(--text-2)" }}>
            {project.hook}
          </p>
        )}
        {hero && <p className="tag mt-4">{project.tags.slice(0, 6).join(" · ")}</p>}
      </div>
    </button>
  );
}
