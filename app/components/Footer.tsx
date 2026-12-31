"use client";

import { useState, useSyncExternalStore } from "react";
import { getPortfolio } from "../data/portfolio";

/** Live clock for the city in profile.location, so visitors know if it's a good time to reach out. */
const subscribeMinute = (cb: () => void) => {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
};

function LocalTime({ timeZone }: { timeZone: string }) {
  const now = useSyncExternalStore(
    subscribeMinute,
    () => new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone }).format(new Date()),
    () => ""
  );
  if (!now) return null;
  return <>{now} local time</>;
}

export default function Footer() {
  const { profile } = getPortfolio();
  const { social } = profile;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(`mailto:${social.email}`, "_self");
    }
  };

  const links = [
    { label: "LinkedIn", href: social.linkedin },
    { label: "GitHub", href: social.github },
    { label: "Resume", href: social.resume },
  ].filter((l) => l.href);

  return (
    <footer>
      <section id="contact" className="px-6">
        <div className="max-w-[1180px] mx-auto py-24 grid lg:grid-cols-[240px_1fr] gap-x-16 gap-y-10" style={{ borderTop: "1px solid var(--line)" }}>
          <h2 className="heading text-2xl" data-reveal>Contact</h2>
          <div data-reveal>
            <p className="max-w-2xl text-2xl sm:text-3xl leading-snug" style={{ color: "var(--text)" }}>
              Hiring, building something, or stuck on a hard problem? I&apos;d like to hear about it.
            </p>

            <div className="mt-10 flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <a
                href={`mailto:${social.email}`}
                className="contact-email font-semibold"
                style={{ fontSize: "clamp(1.8rem, 5vw, 3.75rem)", lineHeight: 1.1, letterSpacing: "-0.03em" }}
              >
                {social.email}
              </a>
              <button onClick={copy} className="text-sm link" aria-live="polite">{copied ? "Copied" : "Copy"}</button>
            </div>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
              <ul className="list-none m-0 p-0 flex flex-wrap gap-x-8 gap-y-2 text-lg">
                {links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="quiet-link">{l.label} ↗</a>
                  </li>
                ))}
              </ul>
              <p className="m-0 text-sm" style={{ color: "var(--muted)" }}>
                {profile.location} · <LocalTime timeZone="America/New_York" />
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="px-6">
        <div className="max-w-[1180px] mx-auto py-8 flex flex-col sm:flex-row justify-between gap-3 text-sm" style={{ borderTop: "1px solid var(--line)", color: "var(--muted)" }}>
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top" className="quiet-link">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
