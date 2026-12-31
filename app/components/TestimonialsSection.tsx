import { getPortfolio } from "../data/portfolio";
import Section from "./Section";

/** Hidden until real testimonials are added to portfolio.json. */
export default function TestimonialsSection() {
  const { testimonials } = getPortfolio();
  if (testimonials.length === 0) return null;
  return (
    <Section id="testimonials" title="Kind words">
      <ul className="list-none p-0 m-0 grid md:grid-cols-2 gap-10">
        {testimonials.map((t) => (
          <li key={t.id} data-reveal>
            <blockquote className="m-0 text-lg" style={{ color: "var(--text)" }}>&ldquo;{t.quote}&rdquo;</blockquote>
            <p className="mt-4 text-sm" style={{ color: "var(--muted)" }}>{t.name}, {t.role}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
