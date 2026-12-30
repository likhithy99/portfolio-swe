"use client";

import { useState } from "react";
import { getPortfolio, type Experience } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

function Row({ e, n }: { e: Experience; n: number }) {
  const [all, setAll] = useState(false);
  const shown = all ? e.highlights : e.highlights.slice(0, 3);
  const current = /present/i.test(e.period);

  return (
    <li className="py-10 grid md:grid-cols-[120px_1fr] gap-6" style={{ borderTop: "1px solid var(--border)" }} data-reveal>
      <div className="accent-text font-semibold" style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)", lineHeight: 1 }}>
        {String(n).padStart(2, "0")}
      </div>
      <div>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            {e.logo && (
              <div className="rounded-xl bg-white p-2 shrink-0" style={{ lineHeight: 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={e.logo} alt="" style={{ height: 28, width: "auto" }} />
              </div>
            )}
            <div>
              <h3 className="text-2xl sm:text-3xl font-medium leading-tight">{e.role}</h3>
              <p className="text-lg" style={{ color: "var(--text-2)" }}>
                {e.company}
                {e.location && <span style={{ color: "var(--muted)" }}> · {e.location}</span>}
              </p>
            </div>
          </div>
          <span className={`pill pill--mono ${current ? "gradient-border" : ""}`} style={current ? { color: "#fff" } : undefined}>
            {current && <span className="live-dot" />}
            {e.period}
          </span>
        </div>

        <p className="mt-5 text-lg max-w-3xl" style={{ color: "var(--text)" }}>{e.summary}</p>

        <ul className="mt-5 space-y-3 list-none p-0 max-w-3xl">
          {shown.map((h) => (
            <li key={h} className="flex gap-3" style={{ color: "var(--text-2)" }}>
              <span className="mt-[0.7rem] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--accent)" }} />
              {h}
            </li>
          ))}
        </ul>
        {e.highlights.length > 3 && (
          <button onClick={() => setAll((a) => !a)} className="mt-4 text-sm accent-text font-medium" aria-expanded={all}>
            {all ? "Show less" : `Show all ${e.highlights.length} points`}
          </button>
        )}

        <div className="flex flex-wrap gap-2 mt-6">
          {e.tags.map((t) => (
            <span key={t} className="pill pill--mono">{t}</span>
          ))}
        </div>
      </div>
    </li>
  );
}

export default function ExperienceSection() {
  const { experience } = getPortfolio();
  return (
    <section id="experience" className="py-28 px-6">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader
          label="02 · Experience"
          title="Where I've worked"
          intro="From backend code at L&T and Infosys, to cloud and DevOps at Globus Medical, to building AI products at Ipser Labs."
        />
        <ol className="mt-14 list-none p-0 m-0" style={{ borderBottom: "1px solid var(--border)" }}>
          {experience.map((e, i) => (
            <Row key={e.company} e={e} n={i + 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
