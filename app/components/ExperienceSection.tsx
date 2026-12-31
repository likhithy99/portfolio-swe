"use client";

import { useState } from "react";
import { getPortfolio, type Experience } from "../data/portfolio";
import Section from "./Section";

function Role({ e }: { e: Experience }) {
  const [all, setAll] = useState(false);
  const shown = all ? e.highlights : e.highlights.slice(0, 3);
  const current = /present/i.test(e.period);

  return (
    <li className="py-10 first:pt-0 grid sm:grid-cols-[170px_1fr] gap-x-10 gap-y-3" style={{ borderBottom: "1px solid var(--line)" }} data-reveal>
      <div className="text-sm" style={{ color: "var(--muted)" }}>
        <p className="m-0">{e.period}</p>
        {e.location && <p className="m-0">{e.location}</p>}
        {current && (
          <p className="m-0 mt-2 flex items-center gap-2" style={{ color: "var(--text-2)" }}>
            <span className="dot" /> Current
          </p>
        )}
      </div>
      <div>
        <h3 className="heading text-xl">{e.role}</h3>
        <p className="mt-0.5" style={{ color: "var(--text-2)" }}>{e.company}</p>
        <p className="mt-4 max-w-2xl" style={{ color: "var(--text)" }}>{e.summary}</p>
        <ul className="mt-4 space-y-2.5 max-w-2xl pl-5 list-disc marker:text-[var(--muted)]" style={{ color: "var(--text-2)" }}>
          {shown.map((h) => <li key={h}>{h}</li>)}
        </ul>
        {e.highlights.length > 3 && (
          <button onClick={() => setAll((a) => !a)} className="link mt-3 text-[0.95rem]" aria-expanded={all}>
            {all ? "Show less" : `Show all ${e.highlights.length}`}
          </button>
        )}
        <p className="tag mt-5">{e.tags.join(" · ")}</p>
      </div>
    </li>
  );
}

export default function ExperienceSection() {
  const { experience } = getPortfolio();
  return (
    <Section id="experience" title="Experience">
      <ol className="list-none p-0 m-0">
        {experience.map((e) => <Role key={e.company} e={e} />)}
      </ol>
    </Section>
  );
}
