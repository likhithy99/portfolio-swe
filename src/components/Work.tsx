import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import config from '../portfolio.config';
import type { Project } from '../types';
import { asset, ease, linkProps, Reveal, Rich, SectionLabel, sectionIndex } from '../lib';

export function Certifications() {
  if (!config.certifications.length) return null;
  return (
    <section id="certs" className="section-pad py-24 md:py-32">
      <SectionLabel index={sectionIndex('certs')} label="Certifications" />
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <h2 className="text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
            <Rich text="Proof on *paper.*" />
          </h2>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {config.certifications.map((c, i) => (
            <Reveal key={c.name} delay={0.05 * i}>
              <a
                {...(c.href ? linkProps(c.href) : {})}
                className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-line bg-card p-5 transition-colors hover:border-ink"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                  <span>{c.issuer}</span>
                  <span>{c.year}</span>
                </div>
                <div className="text-lg font-semibold leading-snug tracking-tight">{c.name}</div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ p, i, onOpen }: { p: Project; i: number; onOpen: () => void }) {
  const img = p.images?.[0];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.25)]">
      <button type="button" onClick={onOpen} className="block text-left" aria-label={`Read the story of ${p.title}`}>
        {img && (
          <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-paper">
            <img
              src={asset(img.src)}
              alt=""
              loading="lazy"
              className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.03] ${
                img.fit === 'contain' ? 'object-contain bg-white' : 'object-cover object-top'
              }`}
            />
          </div>
        )}
        <div className="p-6 md:p-7">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, '0')}</span>
            <span className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {p.status}
            </span>
          </div>
          <h3 className="mt-5 text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-tight tracking-[-0.03em]">{p.title}</h3>
          <p className="serif-accent mt-1 text-lg text-muted">{p.tagline}</p>
          <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
        </div>
      </button>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 px-6 pb-6 md:px-7">
        <div className="flex flex-wrap gap-1.5">
          {p.stack.slice(0, 4).map((s) => (
            <span key={s} className="rounded-full bg-paper px-2.5 py-1 text-[11.5px] font-medium">
              {s}
            </span>
          ))}
        </div>
        <button type="button" onClick={onOpen} className="flex items-center gap-2 text-sm font-semibold">
          Read the story <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>
    </article>
  );
}

function Story({ p, onClose }: { p: Project; onClose: () => void }) {
  const [idx, setIdx] = useState(0);
  const imgs = p.images ?? [];
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIdx((n) => Math.min(n + 1, imgs.length - 1));
      if (e.key === 'ArrowLeft') setIdx((n) => Math.max(n - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, imgs.length]);

  const img = imgs[idx];
  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/50 backdrop-blur-sm md:items-center md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
    >
      <motion.div
        data-lenis-prevent
        className="h-[94svh] w-full max-w-[960px] overflow-y-auto overscroll-contain rounded-t-[28px] bg-paper md:h-auto md:max-h-[90vh] md:rounded-[28px]"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.5, ease }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper/90 px-6 py-4 backdrop-blur md:px-10">
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {p.status}
          </span>
          <button
            ref={closeRef}
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-lg leading-none hover:border-ink"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="px-6 pb-12 pt-8 md:px-10">
          <h2 className="text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[0.95] tracking-[-0.045em]">{p.title}</h2>
          <p className="serif-accent mt-2 text-2xl text-muted">{p.tagline}</p>

          {img && (
            <figure className="mt-8">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-white">
                <img
                  src={asset(img.src)}
                  alt={img.caption}
                  className={`h-full w-full ${img.fit === 'contain' ? 'object-contain p-2' : 'object-cover object-top'}`}
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-muted">
                <span>{img.caption}</span>
                {imgs.length > 1 && (
                  <span className="flex shrink-0 items-center gap-2">
                    <button
                      onClick={() => setIdx((n) => Math.max(n - 1, 0))}
                      disabled={idx === 0}
                      className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card disabled:opacity-30"
                      aria-label="Previous image"
                    >
                      ←
                    </button>
                    <span className="font-mono text-xs">
                      {idx + 1}/{imgs.length}
                    </span>
                    <button
                      onClick={() => setIdx((n) => Math.min(n + 1, imgs.length - 1))}
                      disabled={idx === imgs.length - 1}
                      className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card disabled:opacity-30"
                      aria-label="Next image"
                    >
                      →
                    </button>
                  </span>
                )}
              </figcaption>
            </figure>
          )}

          {p.story && <p className="mt-10 text-xl leading-relaxed">{p.story}</p>}

          <div className="mt-8 flex flex-wrap gap-3">
            {p.link && (
              <a {...linkProps(p.link.href)} className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper hover:opacity-90">
                {p.link.label} ↗
              </a>
            )}
            {p.github && p.github !== p.link?.href && (
              <a {...linkProps(p.github)} className="rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold hover:border-ink">
                Source code ↗
              </a>
            )}
          </div>

          {p.built && p.built.length > 0 && (
            <div className="mt-12">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">What I built and learned</div>
              <ol className="mt-5 space-y-4">
                {p.built.map((b, n) => (
                  <li key={n} className="grid grid-cols-[32px_1fr] gap-2 text-[17px] leading-relaxed">
                    <span className="font-mono text-sm text-muted">{String(n + 1).padStart(2, '0')}</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-12 border-t border-line pt-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Built with</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="rounded-full border border-line bg-card px-3 py-1.5 text-[12.5px] font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <section id="work" className="section-pad py-24 md:py-32">
      <SectionLabel index={sectionIndex('work')} label="Work" />
      <Reveal>
        <h2 className="text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
          <Rich text="Built to *understand.*" />
        </h2>
        <p className="mt-3 max-w-xl text-muted">
          Most of these started with one question: how does this actually work? So I built it to find out. Open any of
          them for the full story.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {config.projects.map((p, i) => (
          <Reveal key={p.title} delay={0.05 * (i % 3)} className="h-full">
            <Card p={p} i={i} onOpen={() => setOpen(p)} />
          </Reveal>
        ))}
      </div>
      <AnimatePresence>{open && <Story key={open.title} p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
