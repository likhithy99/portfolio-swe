import { getPortfolio } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

export default function AboutSection() {
  const { profile, projects, certifications, education } = getPortfolio();
  const stats = [
    { value: profile.yearsOfExperience, label: "years building software at real companies" },
    { value: String(projects.length), label: "projects you can open and explore" },
    { value: String(certifications.length), label: "cloud and engineering certifications" },
  ];

  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[1.3fr_1fr] gap-14">
        <div>
          <SectionHeader label="01 · About" title="About me" />
          <p
            className="mt-8 text-xl sm:text-2xl leading-relaxed"
            style={{ color: "var(--text)", wordBreak: "normal", overflowWrap: "normal" }}
            data-reveal
          >
            {profile.bio}
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:pt-24">
          <div className="card p-7 grid grid-cols-3 gap-4" data-reveal>
            {stats.map((s) => (
              <div key={s.label}>
                <div className="accent-text font-semibold" style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", lineHeight: 1 }}>
                  {s.value}
                </div>
                <div className="text-sm mt-2" style={{ color: "var(--muted)" }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div className="card p-7" data-reveal>
            <p className="eyebrow mb-5">Education</p>
            <ul className="list-none m-0 p-0 space-y-5">
              {education.map((e, i) => (
                <li key={e.school} style={i ? { borderTop: "1px solid var(--border)", paddingTop: "1.25rem" } : undefined}>
                  <div className="text-lg font-medium">{e.school}</div>
                  <div style={{ color: "var(--text-2)" }}>{e.degree}</div>
                  <div className="mono text-xs mt-1" style={{ color: "var(--muted)" }}>
                    {e.period} · {e.location}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
