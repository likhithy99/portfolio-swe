import fs from "node:fs";
import path from "node:path";
import { projects } from "../data/projects";
import { RESUME_URL } from "../data/site";

/** Drop a portrait at public/me.png (transparent background looks best), me.webp or me.jpg. */
function findPortrait(): string | null {
  for (const name of ["me.png", "me.webp", "me.jpg", "me.jpeg"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", name))) return `/${name}`;
  }
  return null;
}

export const heroStats = [
  { value: "3+", label: "years building software at real companies" },
  { value: String(projects.length), label: "projects you can explore below" },
  { value: "3", label: "cloud and engineering certifications" },
];

/** Shown when there is no portrait: a small animated deploy pipeline. */
function PipelinePanel() {
  const stages = [
    { x: 40, label: "commit" },
    { x: 150, label: "CI" },
    { x: 260, label: "image" },
    { x: 370, label: "k8s" },
  ];
  const bars = [38, 52, 44, 61, 49, 70, 58, 76, 66, 83, 72, 90];
  return (
    <div className="frame w-full max-w-[520px] ml-auto">
      <div className="glass-strong rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <span className="mono text-[11px] tracking-widest" style={{ color: "var(--muted)" }}>
            PIPELINE · MAIN
          </span>
          <span className="flex items-center gap-2 mono text-[11px]" style={{ color: "var(--green)" }}>
            <span className="live-dot" /> healthy
          </span>
        </div>
        <svg viewBox="0 0 410 90" className="w-full" aria-hidden>
          {stages.slice(0, -1).map((s, i) => (
            <line
              key={s.label}
              x1={s.x + 22}
              y1={34}
              x2={stages[i + 1].x - 22}
              y2={34}
              stroke="var(--green)"
              strokeWidth="2"
              className="flow-line"
            />
          ))}
          {stages.map((s, i) => (
            <g key={s.label}>
              <circle
                cx={s.x}
                cy={34}
                r={20}
                fill={i === stages.length - 1 ? "var(--green)" : "#fff"}
                stroke="var(--green)"
                strokeWidth="2"
              />
              <path
                d={`M${s.x - 7} 34 l5 5 l9 -10`}
                fill="none"
                stroke={i === stages.length - 1 ? "#fff" : "var(--green)"}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x={s.x}
                y={78}
                textAnchor="middle"
                fontSize="12"
                fontFamily="var(--font-mono-face)"
                fill="var(--ink-2)"
              >
                {s.label}
              </text>
            </g>
          ))}
        </svg>
        <div className="mt-6 rounded-xl p-4" style={{ background: "rgba(255,255,255,0.7)", border: "1px solid var(--line)" }}>
          <div className="flex items-baseline justify-between mb-3">
            <span className="text-sm font-semibold">Requests / min</span>
            <span className="mono text-[11px]" style={{ color: "var(--muted)" }}>p95 · 41 ms</span>
          </div>
          <div className="flex items-end gap-1.5 h-24">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t"
                style={{
                  height: `${h}%`,
                  background:
                    i === bars.length - 1 ? "var(--green)" : "rgba(var(--green-rgb), 0.18)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const portrait = findPortrait();

  return (
    <section id="top" className="relative min-h-screen px-6 pt-32 pb-10 flex flex-col">
      <div className="max-w-[1280px] mx-auto w-full flex-1 grid lg:grid-cols-[1.25fr_1fr] gap-10 items-center">
        <div>
          <div className="eyebrow rise" style={{ animationDelay: "60ms" }}>
            AI Software Engineer · Cloud and DevOps
          </div>
          <p
            className="display mt-6 rise"
            style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.8rem)", color: "var(--green)", animationDelay: "120ms" }}
          >
            Hi, I&apos;m
          </p>
          <h1
            className="display rise"
            style={{ fontSize: "clamp(4.5rem, 13vw, 11.5rem)", animationDelay: "180ms" }}
          >
            Likhith
            <br />
            Yogesh.
          </h1>
          <p
            className="display mt-8 rise"
            style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)", lineHeight: 0.98, animationDelay: "260ms" }}
          >
            I build systems that
            <br />
            ship fast and <em>stay up.</em>
          </p>
        </div>

        <div className="rise relative" style={{ animationDelay: "320ms" }}>
          {portrait ? (
            <div className="frame w-full max-w-[460px] ml-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={portrait}
                alt="Likhith Yogesh"
                className="w-full h-auto block rounded-[28px]"
                style={{
                  aspectRatio: "4 / 5",
                  objectFit: "cover",
                  objectPosition: "top",
                  background: portrait.endsWith(".png")
                    ? "transparent"
                    : "rgba(255,255,255,0.5)",
                  boxShadow: portrait.endsWith(".png") ? "none" : "var(--shadow)",
                }}
              />
            </div>
          ) : (
            <PipelinePanel />
          )}
        </div>
      </div>

      <div
        className="max-w-[1280px] mx-auto w-full mt-12 grid md:grid-cols-[1fr_auto] gap-8 items-end rise"
        style={{ animationDelay: "400ms" }}
      >
        <p className="max-w-lg text-lg leading-relaxed" style={{ color: "var(--ink-2)" }}>
          I&apos;m an AI Software Engineer at <strong>Ipser Labs</strong>. Before
          that I spent over two years at Infosys, did cloud and DevOps work at
          Globus Medical, and earned my master&apos;s at Northeastern. I like
          taking an idea all the way to something people can actually use.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#work" className="btn btn--primary">
            See my work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            Résumé
          </a>
        </div>
      </div>

      <div
        className="max-w-[1280px] mx-auto w-full mt-10 pt-6 grid grid-cols-3 gap-6 rise"
        style={{ borderTop: "1px solid var(--line)", animationDelay: "480ms" }}
      >
        {heroStats.map((s) => (
          <div key={s.label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
            <span className="display" style={{ fontSize: "clamp(2.4rem, 4vw, 3.4rem)" }}>
              {s.value}
            </span>
            <span className="text-sm leading-snug max-w-[180px]" style={{ color: "var(--muted)" }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
