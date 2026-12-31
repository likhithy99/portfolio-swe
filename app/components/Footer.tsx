"use client";

import { useState, useSyncExternalStore } from "react";
import { getPortfolio } from "../data/portfolio";
import { ArrowIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Beyond work", href: "#beyond" },
];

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
  return <>, where it&apos;s {now} right now</>;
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

  const tiles = [
    social.linkedin && { label: "Connect on LinkedIn", sub: social.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: social.linkedin, icon: <LinkedInIcon size={20} /> },
    social.github && { label: "Browse my code", sub: social.github.replace(/^https?:\/\/(www\.)?/, ""), href: social.github, icon: <GitHubIcon size={20} /> },
    social.resume && { label: "Grab my résumé", sub: "PDF on Google Drive", href: social.resume, icon: <FileIcon size={20} /> },
  ].filter(Boolean) as { label: string; sub: string; href: string; icon: React.ReactNode }[];

  return (
    <footer className="px-4 sm:px-6 pt-20 pb-10">
      <section id="contact" className="max-w-[1400px] mx-auto">
        <div className="glow-border rounded-[40px]" data-reveal>
          <div
            className="relative overflow-hidden rounded-[39px] px-6 py-14 sm:px-14 sm:py-20"
            style={{ background: "linear-gradient(180deg, #1c1b20, #121114)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)" }}
          >
            {/* soft colour inside the card */}
            <div aria-hidden className="absolute -top-40 -right-32 w-[560px] h-[560px] rounded-full pointer-events-none" style={{ background: "radial-gradient(closest-side, rgba(236,72,153,0.35), transparent)", filter: "blur(20px)" }} />
            <div aria-hidden className="absolute -bottom-48 -left-32 w-[520px] h-[520px] rounded-full pointer-events-none" style={{ background: "radial-gradient(closest-side, rgba(168,85,247,0.35), transparent)", filter: "blur(20px)" }} />

            <div className="relative grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-end">
              <div>
                <p className="eyebrow flex items-center gap-2">
                  <span className="live-dot" /> Contact
                </p>
                <h2 className="font-semibold mt-5" style={{ fontSize: "clamp(2.8rem, 7.5vw, 6.5rem)", lineHeight: 0.92, letterSpacing: "-0.03em" }}>
                  <span className="chrome">Let&apos;s build</span>
                  <br />
                  <span className="accent-text">something good.</span>
                </h2>
                <p className="mt-7 max-w-lg text-lg sm:text-xl" style={{ color: "var(--text-2)" }}>
                  Whether it&apos;s a role, a project idea or just an interesting problem, I&apos;d love to hear about it.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a href={`mailto:${social.email}`} className="btn btn--accent" style={{ padding: "1.05rem 1.7rem", fontSize: "1.05rem" }}>
                    <MailIcon size={18} /> Email me
                  </a>
                  <button onClick={copy} className="btn btn--ghost" style={{ padding: "1.05rem 1.4rem" }} aria-live="polite">
                    {copied ? "Copied ✓" : social.email}
                  </button>
                </div>

                <p className="mt-6 text-sm" style={{ color: "var(--muted)" }}>
                  Based in {profile.location}
                  <LocalTime timeZone="America/New_York" />.
                </p>
              </div>

              <ul className="list-none m-0 p-0 grid gap-3">
                {tiles.map((t) => (
                  <li key={t.label}>
                    <a
                      href={t.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tile glass group flex items-center gap-4 p-4 sm:p-5"
                      style={{ borderRadius: 22 }}
                    >
                      <span className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "var(--accent)", color: "#fff" }}>
                        {t.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-lg font-medium text-white">{t.label}</span>
                        <span className="block text-sm truncate" style={{ color: "var(--muted)" }}>{t.sub}</span>
                      </span>
                      <span className="shrink-0 w-10 h-10 rounded-full glass-strong flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" style={{ transitionTimingFunction: "var(--ease-ios)" }}>
                        <ArrowIcon dir="up-right" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto mt-10 px-2 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
        <a href="#home" className="font-semibold tracking-wide">
          <span className="chrome">{profile.name.toUpperCase()}</span>
          <span className="accent-text">.</span>
        </a>
        <nav aria-label="Footer">
          <ul className="list-none m-0 p-0 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="nav-link" style={{ fontSize: "0.75rem" }}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <span style={{ color: "var(--muted)" }}>© {new Date().getFullYear()} {profile.name}</span>
      </div>
    </footer>
  );
}
