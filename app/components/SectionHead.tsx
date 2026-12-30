import type { ReactNode } from "react";

export default function SectionHead({
  num,
  label,
  children,
  intro,
  className = "",
}: {
  num: string;
  label: string;
  children: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className} data-reveal>
      <div className="eyebrow mb-6">
        <b>{num}</b> {label}
      </div>
      <h2
        className="display"
        style={{ fontSize: "clamp(3rem, 8.5vw, 7.5rem)" }}
      >
        {children}
      </h2>
      {intro && (
        <p
          className="mt-6 max-w-xl text-lg leading-relaxed"
          style={{ color: "var(--ink-2)" }}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
