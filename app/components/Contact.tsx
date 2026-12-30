"use client";

import { useState } from "react";
import { EMAIL, GITHUB, LINKEDIN, RESUME_URL } from "../data/site";

const links = [
  { label: "LinkedIn", sub: "linkedin.com/in/likhithy99", href: LINKEDIN },
  { label: "GitHub", sub: "github.com/likhithy99", href: GITHUB },
  { label: "Résumé", sub: "PDF on Google Drive", href: RESUME_URL },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6">
      <div
        className="max-w-[1320px] mx-auto rounded-[36px] px-6 sm:px-12 py-16 sm:py-20 relative overflow-hidden"
        style={{ background: "#102016", color: "#eef3ea" }}
        data-reveal
      >
        <div aria-hidden className="absolute -right-32 -top-32 w-[520px] h-[520px] rounded-full" style={{ background: "rgba(var(--green-rgb),0.55)", filter: "blur(110px)" }} />
        <div aria-hidden className="absolute -left-20 -bottom-40 w-[420px] h-[420px] rounded-full" style={{ background: "rgba(var(--lime-rgb),0.25)", filter: "blur(110px)" }} />

        <div className="relative">
          <div className="eyebrow" style={{ color: "rgba(238,243,234,0.6)" }}>
            <b style={{ color: "#eef3ea" }}>05</b> Contact
          </div>
          <h2 className="display mt-6" style={{ fontSize: "clamp(3.2rem, 9vw, 8rem)", color: "#eef3ea" }}>
            Let&apos;s build
            <br />
            something <em style={{ color: "#9fe07a" }}>reliable.</em>
          </h2>

          <div className="mt-10 grid lg:grid-cols-[1.1fr_1fr] gap-10 items-end">
            <div>
              <p className="text-lg leading-relaxed max-w-lg" style={{ color: "rgba(238,243,234,0.78)" }}>
                Always happy to talk about AI systems, cloud infrastructure,
                platform engineering and DevOps — whether it&apos;s a role, a
                collaboration or just an interesting problem.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${EMAIL}`} className="btn" style={{ background: "#9fe07a", color: "#102016" }}>
                  {EMAIL}
                </a>
                <button onClick={copy} className="btn" style={{ border: "1px solid rgba(238,243,234,0.25)", color: "#eef3ea" }}>
                  {copied ? "Copied ✓" : "Copy email"}
                </button>
              </div>
            </div>

            <ul className="list-none m-0 p-0">
              {links.map((l) => (
                <li key={l.label} style={{ borderTop: "1px solid rgba(238,243,234,0.14)" }}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-4">
                    <span>
                      <span className="display block" style={{ fontSize: "2rem", color: "#eef3ea" }}>{l.label}</span>
                      <span className="mono text-xs" style={{ color: "rgba(238,243,234,0.55)" }}>{l.sub}</span>
                    </span>
                    <svg className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9fe07a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M7 17L17 7M8 7h9v9" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
