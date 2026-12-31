"use client";

import { useEffect, useRef } from "react";
import { getPortfolio } from "../data/portfolio";
import SocialLinks from "./SocialLinks";
import TypedRoles from "./TypedRoles";

/**
 * Giant silver name with the avatar breaking through it.
 * Layered parallax: glow moves most, avatar less, headline least,
 * so following the cursor feels alive instead of the whole block sliding.
 */
export default function HeroSection() {
  const { profile } = getPortfolio();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--mx", x.toFixed(3));
        el.style.setProperty("--my", y.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const layer = (k: number) => ({
    transform: `translate3d(calc(var(--mx, 0) * ${k}px), calc(var(--my, 0) * ${k}px), 0)`,
    transition: "transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1)",
  });

  return (
    <section id="home" ref={ref} className="relative min-h-screen overflow-hidden pt-[96px] pb-14 flex flex-col">
      {/* colour glow behind the avatar */}
      <div aria-hidden className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div
          style={{
            ...layer(-60),
            width: "min(70vw, 900px)",
            height: "min(70vw, 900px)",
            background:
              "radial-gradient(closest-side, rgba(168,85,247,0.35), rgba(236,72,153,0.18) 45%, rgba(249,115,22,0.08) 70%, transparent)",
            filter: "blur(20px)",
          }}
        />
      </div>

      <div className="relative max-w-[1400px] w-full mx-auto px-6 flex-1 grid" style={{ gridTemplateRows: "auto auto 1fr auto" }}>
        <span aria-hidden />

        <div className="relative text-center mt-4 rise" style={{ animationDelay: "160ms" }}>
          <p className="chrome font-semibold uppercase" style={{ fontSize: "clamp(1.6rem, 4.2vw, 3.6rem)", lineHeight: 1 }}>
            Hi, I&apos;m
          </p>
          <h1 className="hero-heading chrome" style={{ ...layer(8), fontSize: "clamp(4.5rem, 20vw, 19rem)" }}>
            {profile.shortName}
            <span className="sr-only"> {profile.name.split(" ").slice(1).join(" ")}</span>
          </h1>
        </div>

        {/* avatar overlaps the bottom of the headline */}
        <div
          className="relative z-10 mx-auto rise"
          style={{ marginTop: "calc(-1 * clamp(1.4rem, 6.4vw, 6rem))", width: "clamp(250px, 30vw, 440px)", animationDelay: "260ms" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatar}
            alt={profile.name}
            width={800}
            height={717}
            className="w-full h-auto block select-none"
            draggable={false}
            style={{
              ...layer(18),
              maskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
            }}
          />
        </div>

        <div className="relative z-20 flex flex-col items-center text-center gap-6 rise" style={{ animationDelay: "360ms" }}>
          <TypedRoles roles={profile.roles} />
          <p className="max-w-xl text-lg sm:text-xl -mt-2" style={{ color: "var(--text-2)" }}>
            {profile.tagline}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#projects" className="btn btn--accent">See my projects</a>
            <a href="#contact" className="btn btn--ghost">Get in touch</a>
          </div>
          <SocialLinks className="justify-center" />
        </div>
      </div>
    </section>
  );
}
