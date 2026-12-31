"use client";

import { useEffect, useState } from "react";
import { getPortfolio } from "../data/portfolio";

const items = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Beyond", id: "beyond" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const { profile } = getPortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-5 pt-3">
      <nav
        aria-label="Main"
        className={`mx-auto h-[60px] px-5 flex items-center justify-between rounded-full transition-all duration-500 ${scrolled || open ? "glass-strong" : ""}`}
        style={{
          maxWidth: scrolled ? 1100 : 1400,
          transitionTimingFunction: "var(--ease-ios)",
          border: scrolled || open ? undefined : "1px solid transparent",
        }}
      >
        <a href="#home" className="text-lg font-semibold tracking-wide">
          <span className="chrome">{profile.name.toUpperCase()}</span>
          <span className="accent-text">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} className="nav-link" aria-current={active === i.id ? "true" : undefined}>
                {i.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2">
          {profile.social.resume && (
            <a
              href={profile.social.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
              style={{ padding: "0.55rem 1.1rem", fontSize: "0.85rem" }}
            >
              Résumé
            </a>
          )}
          <a
            href={`mailto:${profile.social.email}`}
            className="btn btn--accent"
            style={{ padding: "0.55rem 1.1rem", fontSize: "0.85rem" }}
          >
            Say hello
          </a>
        </div>

        <button
          className="md:hidden btn btn--ghost btn--icon"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <ul className="md:hidden glass-strong tile-in list-none m-0 mt-2 mx-auto px-7 py-7 rounded-[28px] flex flex-col gap-5">
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} onClick={() => setOpen(false)} className="chrome text-4xl font-semibold uppercase">
                {i.label}
              </a>
            </li>
          ))}
          {profile.social.resume && (
            <li>
              <a href={profile.social.resume} target="_blank" rel="noopener noreferrer" className="btn btn--accent">
                Résumé
              </a>
            </li>
          )}
        </ul>
      )}
    </header>
  );
}
