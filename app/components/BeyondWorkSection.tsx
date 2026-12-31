import { getPortfolio } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

/** Leadership, community work and hobbies. Renders nothing until portfolio.json has real entries. */
export default function BeyondWorkSection() {
  const { beyondWork: b } = getPortfolio();
  if (!b.intro && b.leadership.length === 0 && b.hobbies.length === 0) return null;

  return (
    <section id="beyond" className="py-28 px-6">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader label="Beyond work" title="Outside the code" intro={b.intro || undefined} />

        {b.leadership.length > 0 && (
          <div className="mt-14">
            <p className="eyebrow mb-5" data-reveal>Leadership and community</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {b.leadership.map((l) => (
                <article key={l.title + l.org} className={`card p-7 ${l.highlight ? "gradient-border" : ""}`} data-reveal>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      {l.highlight && <p className="eyebrow accent-text mb-1">Award</p>}
                      <h3 className="text-xl font-medium">{l.title}</h3>
                      {l.org && <p style={{ color: "var(--text-2)" }}>{l.org}</p>}
                    </div>
                    {l.period && <span className="pill pill--mono">{l.period}</span>}
                  </div>
                  {l.points.length === 1 ? (
                    <p className="mt-5" style={{ color: "var(--text-2)" }}>{l.points[0]}</p>
                  ) : (
                    <ul className="mt-5 space-y-3 list-none p-0">
                      {l.points.map((pt) => (
                        <li key={pt} className="flex gap-3" style={{ color: "var(--text-2)" }}>
                          <span className="mt-[0.7rem] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--accent)" }} />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}

        {b.hobbies.length > 0 && (
          <div className="mt-12">
            <p className="eyebrow mb-5" data-reveal>When I&apos;m not working</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {b.hobbies.map((h) => (
                <div key={h.title} className="card p-6" data-reveal>
                  <h3 className="text-lg font-medium">{h.title}</h3>
                  <p className="mt-2" style={{ color: "var(--text-2)" }}>{h.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
