import { getPortfolio } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

export default function SkillsSection() {
  const { skills, certifications } = getPortfolio();
  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader label="Skills" title="Skills" intro="Everything here is something I've used in a job or a project on this page." />
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.categories.map((c) => (
            <div key={c.name} className="card p-7" data-reveal>
              <h3 className="text-xl font-medium">{c.name}</h3>
              <div className="flex flex-wrap gap-2 mt-5">
                {c.items.map((s) => <span key={s} className="pill">{s}</span>)}
              </div>
            </div>
          ))}
          <div className="card p-7 gradient-border" data-reveal>
            <h3 className="text-xl font-medium">Certified in</h3>
            <ul className="list-none p-0 m-0 mt-5 space-y-3">
              {certifications.map((c) => (
                <li key={c} className="flex gap-3" style={{ color: "var(--text-2)" }}>
                  <span className="accent-text">✦</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
