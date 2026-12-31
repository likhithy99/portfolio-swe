import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import config from '../portfolio.config';
import { allProjects, subscribeGithub } from '../github';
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

const CARD_COLORS = ['#2563eb', '#8b5cf6', '#ec4899', '#06b6d4', '#10b981', '#f59e0b'];
const STATUS_COLORS: Record<string, string> = { Live: '#10b981', 'Open source': '#8b5cf6', 'In progress': '#f59e0b', New: '#06b6d4' };

export function Work() {
  const projects = useSyncExternalStore(subscribeGithub, allProjects, () => config.projects);
  const [active, setActive] = useState(0);
  const [img, setImg] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  // When new GitHub projects arrive, start the row at the newest one
  useEffect(() => {
    rail.current?.scrollTo({ left: 0 });
  }, [projects.length]);
  const p = projects[active] ?? projects[0];
  const imgs = p.images ?? [];
  const shown = imgs[Math.min(img, imgs.length - 1)];

  const select = (i: number, focus = false) => {
    const next = (i + projects.length) % projects.length;
    setActive(next);
    setImg(0);
    const el = tabs.current[next];
    if (focus) el?.focus();
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      select(i + (e.key === 'ArrowRight' ? 1 : -1), true);
    }
  };

  return (
    <section id="work" className="section-pad py-24 md:py-32">
      <SectionLabel index={sectionIndex('work')} label="Work" />
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <h2 className="text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
            <Rich text="Built to *understand.*" />
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            Most of these started with one question: how does this actually work? So I built it to find out. Tap any card
            to read its story.
          </p>
        </Reveal>
        <div className="hidden gap-2 md:flex">
          <button
            onClick={() => select(active - 1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card hover:border-ink"
            aria-label="Previous project"
          >
            ←
          </button>
          <button
            onClick={() => select(active + 1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card hover:border-ink"
            aria-label="Next project"
          >
            →
          </button>
        </div>
      </div>

      {/* Pick a project */}
      <div
        ref={rail}
        role="tablist"
        aria-label="Projects"
        className="glass-row no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 pt-1 md:-mx-0 md:px-0"
      >
        {projects.map((proj, i) => {
          const on = i === active;
          return (
            <button
              key={proj.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`proj-tab-${i}`}
              aria-selected={on}
              aria-controls="proj-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
              style={{ '--c': CARD_COLORS[i % CARD_COLORS.length] } as React.CSSProperties}
              className="glass-card proj-card group relative flex w-[264px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl text-left"
            >
              <div className="relative m-2 mb-0 aspect-[16/9] overflow-hidden rounded-xl border border-line bg-white">
                {proj.images?.[0] && (
                  <img
                    src={asset(proj.images[0].src)}
                    alt=""
                    loading="lazy"
                    onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.06] ${
                      proj.images[0].fit === 'contain' ? 'object-contain p-1.5' : 'object-cover object-top'
                    }`}
                  />
                )}
                <span className="proj-card__status absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em]">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: STATUS_COLORS[proj.status ?? ''] ?? 'var(--c)' }} />
                  {proj.status}
                </span>
                <span className="absolute right-2 top-2 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
                <div className="line-clamp-2 min-h-[2.6em] text-[17px] font-bold leading-[1.3] tracking-tight">{proj.title}</div>
                <div className="serif-accent mt-0.5 line-clamp-1 text-[14.5px] text-muted">{proj.tagline}</div>
                <div className="proj-card__cta mt-3 flex items-center gap-1.5 text-[13px] font-semibold">
                  {on ? (
                    <>
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: 'var(--c)' }} />
                      Reading now
                    </>
                  ) : (
                    <>
                      Read the story <span className="transition-transform group-hover:translate-x-1">→</span>
                    </>
                  )}
                </div>
              </div>
              {on && <motion.span layoutId="proj-bar" className="absolute inset-x-0 bottom-0 h-1" style={{ background: 'var(--c)' }} />}
            </button>
          );
        })}
      </div>
      <p className="mt-2 font-mono text-[11px] text-muted md:hidden">Swipe for more · {active + 1} of {projects.length}</p>

      {/* The chosen project's story */}
      <div className="glow-wrap mt-6">
        <div key={active} className="glow-wrap__aura" aria-hidden />
        <div id="proj-panel" role="tabpanel" aria-labelledby={`proj-tab-${active}`} className="glow-panel overflow-hidden rounded-3xl">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease }}
            className="p-6 md:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
              <div className="order-2 lg:order-1">
                {shown && (
                  <figure>
                    <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-white">
                      <img
                        src={asset(shown.src)}
                        alt={shown.caption}
                        onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
                        className={`h-full w-full ${shown.fit === 'contain' ? 'object-contain p-2' : 'object-cover object-top'}`}
                      />
                    </div>
                    <figcaption className="mt-3 flex items-center justify-between gap-3 text-sm text-muted">
                      <span>{shown.caption}</span>
                      {imgs.length > 1 && (
                        <span className="flex shrink-0 gap-1.5">
                          {imgs.map((im, n) => (
                            <button
                              key={im.src}
                              onClick={() => setImg(n)}
                              className={`h-2 rounded-full transition-all ${n === img ? 'w-6 bg-ink' : 'w-2 bg-line hover:bg-muted'}`}
                              aria-label={`Show image ${n + 1}: ${im.caption}`}
                            />
                          ))}
                        </span>
                      )}
                    </figcaption>
                  </figure>
                )}
              </div>

              <div className="order-1 lg:order-2">
                <h3 className="text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[0.95] tracking-[-0.04em]">{p.title}</h3>
                <p className="serif-accent mt-2 text-xl text-muted">{p.tagline}</p>
                {p.story && <p className="mt-6 text-[17px] leading-relaxed">{p.story}</p>}
                <div className="mt-7 flex flex-wrap gap-3">
                  {p.link && (
                    <a {...linkProps(p.link.href)} className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper hover:opacity-90">
                      {p.link.label} ↗
                    </a>
                  )}
                  {p.github && p.github !== p.link?.href && (
                    <a {...linkProps(p.github)} className="rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold hover:border-ink">
                      Source code ↗
                    </a>
                  )}
                </div>
              </div>
            </div>

            {(p.built?.length || p.stack.length) && (
              <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
                {p.built && p.built.length > 0 && (
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">What I built and learned</div>
                    <ol className="mt-4 space-y-3">
                      {p.built.map((b, n) => (
                        <li key={n} className="grid grid-cols-[28px_1fr] gap-2 leading-relaxed text-muted">
                          <span className="font-mono text-[12px] text-ink/50">{String(n + 1).padStart(2, '0')}</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Built with</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <span key={t} className="rounded-full bg-paper px-3 py-1.5 text-[12.5px] font-medium ring-1 ring-line">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      </div>
    </section>
  );
}
