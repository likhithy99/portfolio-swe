"use client";

import { useEffect, useState } from "react";
import { getPortfolio } from "../data/portfolio";

const items = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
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
    <header
      className="fixed inset-x-0 top-0 z-50 transition-colors duration-300"
      style={{
        background: scrolled || open ? "rgba(12,12,12,0.82)" : "transparent",
        backdropFilter: scrolled || open ? "blur(14px)" : "none",
        borderBottom: `1px solid ${scrolled ? "var(--border)" : "transparent"}`,
      }}
    >
      <nav aria-label="Main" className="max-w-[1400px] mx-auto px-6 h-[72px] flex items-center justify-between">
        <a href="#home" className="text-lg font-semibold tracking-wide">
          <span className="chrome">{profile.shortName.toUpperCase()}</span>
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

        <a
          href={`mailto:${profile.social.email}`}
          className="hidden md:inline-flex btn btn--accent"
          style={{ padding: "0.6rem 1.2rem", fontSize: "0.85rem" }}
        >
          Say hello
        </a>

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
        <ul className="md:hidden list-none m-0 px-6 pb-8 pt-2 flex flex-col gap-5">
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} onClick={() => setOpen(false)} className="chrome text-4xl font-semibold uppercase">
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
