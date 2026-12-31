import { getPortfolio } from "../data/portfolio";
import Section from "./Section";

/** Leadership, community work and hobbies. Renders nothing until portfolio.json has real entries. */
export default function BeyondWorkSection() {
  const { beyondWork: b } = getPortfolio();
  if (!b.intro && b.leadership.length === 0 && b.hobbies.length === 0) return null;

  return (
    <Section id="beyond" title="Beyond work">
      {b.intro && (
        <p className="text-xl leading-relaxed max-w-3xl" style={{ color: "var(--text)" }} data-reveal>{b.intro}</p>
      )}

      {b.leadership.length > 0 && (
        <>
          <h3 className="heading text-lg mt-14">Teaching, leadership and community</h3>
          <ul className="list-none p-0 m-0 mt-4">
            {b.leadership.map((l) => (
              <li key={l.title} className="py-6 grid sm:grid-cols-[1fr_auto] gap-x-8 gap-y-1" style={{ borderBottom: "1px solid var(--line)" }} data-reveal>
                <div>
                  <p className="m-0 font-medium" style={{ color: "var(--text)" }}>{l.title}</p>
                  {l.org && <p className="m-0 text-[0.95rem]" style={{ color: "var(--muted)" }}>{l.org}</p>}
                  {l.points.map((pt) => (
                    <p key={pt} className="m-0 mt-2 max-w-2xl" style={{ color: "var(--text-2)" }}>{pt}</p>
                  ))}
                </div>
                {l.period && <p className="m-0 text-sm sm:text-right" style={{ color: "var(--muted)" }}>{l.period}</p>}
              </li>
            ))}
          </ul>
        </>
      )}

      {b.hobbies.length > 0 && (
        <>
          <h3 className="heading text-lg mt-14">When I&apos;m not working</h3>
          <dl className="m-0 mt-4 grid sm:grid-cols-2 gap-x-12 gap-y-6" data-reveal>
            {b.hobbies.map((h) => (
              <div key={h.title}>
                <dt className="font-medium" style={{ color: "var(--text)" }}>{h.title}</dt>
                <dd className="m-0 mt-1" style={{ color: "var(--text-2)" }}>{h.text}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </Section>
  );
}
