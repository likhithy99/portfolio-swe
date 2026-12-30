"use client";

import { useEffect, useState } from "react";
import { EMAIL, RESUME_URL } from "../data/site";

const navItems = [
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

export function Monogram({ size = 36 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="inline-flex items-center justify-center shrink-0"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.32,
        background: "var(--green)",
        color: "#fff",
        fontFamily: "var(--font-display-face)",
        fontStretch: "68%",
        fontWeight: 800,
        fontSize: size * 0.5,
        letterSpacing: "-0.02em",
        boxShadow: "0 6px 16px -8px rgba(var(--green-rgb), 0.9)",
      }}
    >
      LY
    </span>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
      <nav
        aria-label="Main"
        className="glass-strong mx-auto flex items-center justify-between rounded-full transition-all duration-500"
        style={{
          maxWidth: scrolled ? 860 : 1280,
          padding: scrolled ? "8px 8px 8px 14px" : "12px 12px 12px 22px",
        }}
      >
        <a href="#top" className="flex items-center gap-3" aria-label="Back to top">
          <Monogram size={scrolled ? 32 : 38} />
          <span
            className="display hidden sm:inline transition-all duration-500"
            style={{
              fontSize: "1.55rem",
              lineHeight: 1,
              maxWidth: scrolled ? 0 : 260,
              opacity: scrolled ? 0 : 1,
              overflow: "hidden",
              whiteSpace: "nowrap",
            }}
          >
            Likhith Yogesh
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7 list-none m-0 p-0">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="nav-link"
                aria-current={active === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link font-semibold"
            style={{
              color: "var(--ink)",
              display: scrolled ? "none" : undefined,
            }}
          >
            Résumé
          </a>
          <a href={`mailto:${EMAIL}`} className="btn btn--primary" style={{ padding: "0.7rem 1.3rem" }}>
            Email me
          </a>
        </div>

        <button
          className="md:hidden btn btn--ghost btn--icon"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden glass-strong mx-auto mt-3 rounded-3xl p-6" style={{ maxWidth: 1280 }}>
          <ul className="flex flex-col gap-4 list-none m-0 p-0">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="display block"
                  style={{ fontSize: "2.2rem" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href={`mailto:${EMAIL}`} className="btn btn--primary">Email me</a>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              Résumé ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
