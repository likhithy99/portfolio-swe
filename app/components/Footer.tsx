"use client";

import { useState } from "react";
import { getPortfolio } from "../data/portfolio";
import SocialLinks from "./SocialLinks";

const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Beyond work", href: "#beyond" },
];

export default function Footer() {
  const { profile } = getPortfolio();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.social.email}`;
    }
  };

  return (
    <footer id="contact" className="px-6 pt-28 pb-10 relative overflow-hidden" style={{ borderTop: "1px solid var(--border)" }}>
      <div aria-hidden className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(closest-side, rgba(236,72,153,0.18), transparent)" }} />
      <div className="relative max-w-[1400px] mx-auto">
        <p className="eyebrow" data-reveal>Contact</p>
        <h2 className="chrome font-semibold uppercase mt-4" style={{ fontSize: "clamp(3.2rem, 11vw, 10rem)", lineHeight: 0.88 }} data-reveal>
          Let&apos;s talk
        </h2>
        <p className="mt-6 max-w-xl text-lg" style={{ color: "var(--text-2)" }} data-reveal>
          Whether it&apos;s a job, a project idea or just an interesting problem, I&apos;d love to hear about it.
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-12">
          <div>
            <p className="chrome text-3xl font-semibold uppercase">{profile.name}</p>
            <p className="mt-3" style={{ color: "var(--text-2)" }}>{profile.specialization}</p>
            <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{profile.location}</p>
          </div>
          <div>
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="list-none p-0 m-0 space-y-3">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="nav-link">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-5">Reach out</p>
            <div className="flex flex-wrap items-center gap-2">
              <a href={`mailto:${profile.social.email}`} className="text-lg hover:text-white" style={{ color: "var(--text)" }}>
                {profile.social.email}
              </a>
              <button onClick={copy} className="pill" aria-live="polite">{copied ? "Copied ✓" : "Copy"}</button>
            </div>
            {profile.social.phone && (
              <a href={`tel:${profile.social.phone.replace(/\s/g, "")}`} className="block mt-2" style={{ color: "var(--text-2)" }}>
                {profile.social.phone}
              </a>
            )}
            <SocialLinks className="mt-5" />
          </div>
        </div>

        <div className="divider mt-16" />
        <div className="flex flex-wrap justify-between gap-4 pt-6 text-sm" style={{ color: "var(--muted)" }}>
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Designed and built by {profile.shortName} with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
