"use client";

import { useState } from "react";
import { orderedProjects, type Project } from "../data/portfolio";
import ProjectCard from "./ProjectCard";
import ProjectStory from "./ProjectStory";
import SectionHeader from "./SectionHeader";

export default function ProjectsSection() {
  const projects = orderedProjects();
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-28 px-4 sm:px-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="px-2 sm:px-0">
          <SectionHeader
            label="04 · Projects"
            title="Things I've built"
            intro="Each one started with a question I wanted to answer. Open any card for the story, screenshots and what I learned."
          />
        </div>

        <ol className="mt-14 list-none p-0 m-0 flex flex-col gap-8">
          {projects.map((p, i) => (
            <li key={p.id} className="stack-card" style={{ "--i": Math.min(i, 6) } as React.CSSProperties}>
              <ProjectCard project={p} n={i + 1} onOpen={() => setOpen(p)} />
            </li>
          ))}
        </ol>
      </div>
      {open && <ProjectStory project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
