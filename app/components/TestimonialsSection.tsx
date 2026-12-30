import { getPortfolio } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

/** Hidden until real testimonials are added to portfolio.json. */
export default function TestimonialsSection() {
  const { testimonials } = getPortfolio();
  if (testimonials.length === 0) return null;
  const loop = [...testimonials, ...testimonials];
  return (
    <section id="testimonials" className="py-28">
      <div className="max-w-[1400px] mx-auto px-6">
        <SectionHeader label="06 · Kind words" title="What people say" />
      </div>
      <div className="marquee mt-14">
        <ul className="marquee__track list-none p-0 m-0">
          {loop.map((t, i) => (
            <li key={`${t.id}-${i}`} className="card p-7 w-[360px] shrink-0" aria-hidden={i >= testimonials.length}>
              <p className="italic text-lg">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 mt-6">
                <span className="w-10 h-10 rounded-full flex items-center justify-center font-semibold" style={{ background: t.avatarColor }}>
                  {t.name[0]}
                </span>
                <span>
                  <span className="block uppercase tracking-wider text-sm font-medium">{t.name}</span>
                  <span className="block text-sm" style={{ color: "var(--muted)" }}>{t.role}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
