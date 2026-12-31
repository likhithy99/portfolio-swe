import type { ReactNode } from "react";

/** Editorial section: title on the left, content on the right, separated by a thin line. */
export default function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="px-6">
      <div className="max-w-[1180px] mx-auto py-24 grid lg:grid-cols-[240px_1fr] gap-x-16 gap-y-10" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="lg:sticky lg:top-24 self-start" data-reveal>
          <h2 className="heading text-2xl">{title}</h2>
          {intro && <p className="mt-3 text-[0.95rem]" style={{ color: "var(--muted)" }}>{intro}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
