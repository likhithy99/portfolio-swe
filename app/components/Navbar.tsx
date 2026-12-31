"use client";

import { useEffect, useState } from "react";
import { getPortfolio } from "../data/portfolio";

const items = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Beyond work", id: "beyond" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const { profile } = getPortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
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
        background: scrolled || open ? "rgba(15,16,18,0.82)" : "transparent",
        backdropFilter: scrolled || open ? "saturate(180%) blur(20px)" : "none",
        WebkitBackdropFilter: scrolled || open ? "saturate(180%) blur(20px)" : "none",
        borderBottom: `1px solid ${scrolled ? "var(--line)" : "transparent"}`,
      }}
    >
      <nav aria-label="Main" className="max-w-[1180px] mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#top" className="font-semibold tracking-tight">{profile.name}</a>

        <ul className="hidden md:flex items-center gap-7 list-none m-0 p-0 text-sm">
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                className="quiet-link"
                style={active === i.id ? { color: "var(--text)" } : undefined}
                aria-current={active === i.id ? "true" : undefined}
              >
                {i.label}
              </a>
            </li>
          ))}
          {profile.social.resume && (
            <li>
              <a href={profile.social.resume} target="_blank" rel="noopener noreferrer" className="link">
                Resume ↗
              </a>
            </li>
          )}
        </ul>

        <button
          className="md:hidden text-sm"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <ul className="md:hidden list-none m-0 px-6 pb-6 pt-2 flex flex-col gap-4 text-lg">
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} onClick={() => setOpen(false)}>{i.label}</a>
            </li>
          ))}
          {profile.social.resume && (
            <li>
              <a href={profile.social.resume} target="_blank" rel="noopener noreferrer" className="link">Resume ↗</a>
            </li>
          )}
        </ul>
      )}
    </header>
  );
}
