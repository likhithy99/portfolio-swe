import { getPortfolio } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

export default function ServicesSection() {
  const { services } = getPortfolio();
  return (
    <section id="services" className="py-28 px-6">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader label="03 · What I do" title="What I can build for you" />
        <ol className="mt-14 list-none p-0 m-0" style={{ borderBottom: "1px solid var(--border)" }}>
          {services.map((s, i) => (
            <li
              key={s.title}
              className="group py-9 grid md:grid-cols-[120px_1fr_1.2fr] gap-6 items-start"
              style={{ borderTop: "1px solid var(--border)" }}
              data-reveal
            >
              <div className="accent-text font-semibold" style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)", lineHeight: 1 }}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="chrome font-semibold uppercase" style={{ fontSize: "clamp(1.8rem, 3.4vw, 2.8rem)", lineHeight: 1 }}>
                {s.title}
              </h3>
              <div>
                <p className="text-lg" style={{ color: "var(--text-2)" }}>{s.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {s.items.map((it) => (
                    <span key={it} className="pill">{it}</span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
