import { getPortfolio } from "../data/portfolio";
import Section from "./Section";

export default function SkillsSection() {
  const { skills } = getPortfolio();
  return (
    <Section id="skills" title="Skills" intro="Everything here shows up in a job or project on this page.">
      <dl className="m-0" data-reveal>
        {skills.categories.map((c) => (
          <div key={c.name} className="grid sm:grid-cols-[200px_1fr] gap-x-10 gap-y-1 py-5 first:pt-0" style={{ borderBottom: "1px solid var(--line)" }}>
            <dt style={{ color: "var(--text)" }} className="font-medium">{c.name}</dt>
            <dd className="m-0" style={{ color: "var(--text-2)" }}>{c.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
