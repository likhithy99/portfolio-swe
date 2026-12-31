import { getPortfolio } from "../data/portfolio";
import Section from "./Section";

export default function AboutSection() {
  const { profile, experience, education, certifications } = getPortfolio();
  const [current, ...previous] = experience;

  const facts = [
    { k: "Currently", v: [`${current.role}, ${current.company}`] },
    { k: "Previously", v: previous.map((e) => e.company) },
    { k: "Education", v: education.map((e) => `${e.degree}, ${e.school}`) },
    { k: "Certifications", v: certifications },
  ];

  return (
    <Section id="about" title="About">
      <p className="text-xl sm:text-2xl leading-relaxed max-w-3xl" style={{ color: "var(--text)" }} data-reveal>
        {profile.bio}
      </p>

      <dl className="mt-14 grid sm:grid-cols-2 gap-x-12 gap-y-8 m-0" data-reveal>
        {facts.map((f) => (
          <div key={f.k}>
            <dt className="text-sm" style={{ color: "var(--muted)" }}>{f.k}</dt>
            <dd className="m-0 mt-1.5">
              {f.v.map((line) => (
                <span key={line} className="block" style={{ color: "var(--text)" }}>{line}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
