import type { ReactNode } from "react";

export default function SectionHeader({ label, title, intro }: { label: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div data-reveal>
      <p className="eyebrow">{label}</p>
      <h2 className="section-title chrome mt-4">{title}</h2>
      {intro && (
        <p className="mt-6 max-w-2xl text-lg" style={{ color: "var(--text-2)" }}>
          {intro}
        </p>
      )}
    </div>
  );
}
