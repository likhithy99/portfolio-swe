import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import config from '../portfolio.config';
import type { Element } from '../types';
import { Reveal, Rich, SectionLabel, sectionIndex } from '../lib';

const { skills } = config;
const numbered = skills.elements.map((e, i) => ({ ...e, n: i + 1 }));
type Numbered = Element & { n: number };
const groupLabel = (id: string) => skills.groups.find((g) => g.id === id)?.label ?? id;

// One colour per group, so the table reads at a glance
const PALETTE = ['#8b5cf6', '#ec4899', '#2563eb', '#06b6d4', '#14b8a6', '#f59e0b', '#22c55e', '#f97316'];
const GROUP_COLOR: Record<string, string> = Object.fromEntries(skills.groups.map((g, i) => [g.id, PALETTE[i % PALETTE.length]]));
const colorOf = (el: Element) => GROUP_COLOR[el.group] ?? PALETTE[0];

// Where each tool shows up on this page: jobs first, then projects
const ALIASES: Record<string, string[]> = {
  LLMs: ['llm'],
  'AI Agents': ['agent'],
  'Node.js': ['node.js', 'node'],
  'Next.js': ['next.js'],
  'GitHub Actions': ['github actions'],
  sklearn: ['sklearn', 'scikit'],
  Kubernetes: ['kubernetes', 'k8s'],
  PostgreSQL: ['postgresql', 'postgres'],
};
const escape = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function usedIn(el: Element): string[] {
  const terms = ALIASES[el.name] ?? [el.name.toLowerCase()];
  const inStack = (stack?: string[]) => !!stack?.some((s) => s.toLowerCase() === el.name.toLowerCase());
  const inText = (text: string) =>
    el.name.length > 2 && terms.some((t) => new RegExp(`(^|[^a-z0-9])${escape(t)}([^a-z0-9]|$)`, 'i').test(text));
  const jobs = (config.experience?.jobs ?? [])
    .filter((j) => inStack(j.stack) || inText([j.summary ?? '', ...j.highlights].join(' ')))
    .map((j) => j.company);
  const projects = config.projects
    .filter((p) => inStack(p.stack) || inText([p.description, p.story ?? '', ...(p.built ?? [])].join(' ')))
    .map((p) => p.title);
  return [...new Set([...jobs, ...(el.usedAt ?? []), ...projects])];
}
const USAGE = Object.fromEntries(numbered.map((e) => [e.symbol, usedIn(e)]));

function Tile({ el, dim, on, onPick }: { el: Numbered; dim: boolean; on: boolean; onPick: (e: Numbered) => void }) {
  return (
    <motion.button
      type="button"
      layout
      onMouseEnter={() => onPick(el)}
      onFocus={() => onPick(el)}
      onClick={() => onPick(el)}
      animate={{ opacity: dim ? 0.16 : 1, scale: dim ? 0.95 : 1 }}
      transition={{ duration: 0.35 }}
      style={{ '--g': colorOf(el) } as React.CSSProperties}
      className={`skill-tile group relative flex aspect-square w-full flex-col justify-between overflow-hidden rounded-xl p-2 text-left md:aspect-auto md:h-[104px] md:p-2.5 ${on ? 'is-on' : ''}`}
      aria-pressed={on}
      aria-label={`${el.name}, ${groupLabel(el.group)}`}
    >
      <span className="skill-tile__strip" aria-hidden />
      <span className="font-mono text-[9px] text-muted md:text-[10px]">{el.n}</span>
      <span className="skill-tile__symbol text-[clamp(1.1rem,2.2vw,1.9rem)] font-bold leading-none tracking-tight">{el.symbol}</span>
      <span className="truncate text-[9px] text-muted md:text-[10.5px]">{el.name}</span>
    </motion.button>
  );
}

export function Skills() {
  const [filter, setFilter] = useState('all');
  const [focus, setFocus] = useState<Numbered>(numbered[0]);
  const [touched, setTouched] = useState(false);
  const section = useRef<HTMLElement>(null);
  const paused = useRef(false);
  const isDim = (el: Element) => filter !== 'all' && el.group !== filter;
  const visible = numbered.filter((e) => !isDim(e));

  const pick = (el: Numbered) => {
    setFocus(el);
    setTouched(true);
  };

  // Spotlight: while nobody is touching the table, walk through the tools on its own
  useEffect(() => {
    if (touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let inView = false;
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.3 });
    if (section.current) io.observe(section.current);
    const id = setInterval(() => {
      if (!inView || paused.current) return;
      setFocus((cur) => {
        const i = visible.findIndex((e) => e.symbol === cur.symbol);
        return visible[(i + 1) % visible.length] ?? cur;
      });
    }, 2600);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [touched, filter]); // eslint-disable-line react-hooks/exhaustive-deps

  const color = colorOf(focus);
  const usage = USAGE[focus.symbol] ?? [];

  return (
    <section
      id="skills"
      ref={section}
      className="section-pad relative py-24 md:py-32"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <SectionLabel index={sectionIndex('skills')} label="Skills" />
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <h2 className="text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
            <Rich text={skills.title} />
          </h2>
          <p className="mt-3 text-muted">{skills.subtitle}</p>
        </Reveal>

        {/* Detail card, tinted with the tool's group colour */}
        <Reveal delay={0.1} className="w-full lg:w-[420px]">
          <div className="skill-card rounded-2xl p-4" style={{ '--g': color } as React.CSSProperties} aria-live="polite">
            <div className="flex items-center gap-5">
              <div className="skill-card__symbol relative grid h-24 w-24 shrink-0 place-items-center rounded-xl text-white">
                <span className="absolute left-2 top-1.5 font-mono text-[10px] text-white/70">{focus.n}</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={focus.symbol}
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.9 }}
                    transition={{ duration: 0.22 }}
                    className="text-4xl font-bold tracking-tight"
                  >
                    {focus.symbol}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color }}>
                  {groupLabel(focus.group)}
                </div>
                <div className="mt-1 text-xl font-bold tracking-tight">{focus.name}</div>
                <div className="mt-1 text-[14px] leading-snug text-muted">{focus.note}</div>
              </div>
            </div>
            {usage.length > 0 && (
              <div className="mt-4 border-t border-line pt-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Where I used it</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {usage.slice(0, 5).map((u) => (
                    <span key={u} className="skill-chip rounded-full px-2.5 py-1 text-[12px] font-medium">
                      {u}
                    </span>
                  ))}
                  {usage.length > 5 && <span className="px-1 py-1 text-[12px] text-muted">and {usage.length - 5} more</span>}
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      {/* Filter tabs: a glass bar with a sliding glass thumb */}
      <div className="glass-row no-scrollbar -mx-4 mt-10 overflow-x-auto px-4 py-2 md:mx-0 md:px-0">
        <div className="glass-bar" role="tablist" aria-label="Skill groups">
          {[{ id: 'all', label: 'All' }, ...skills.groups].map((g) => {
            const on = filter === g.id;
            return (
              <button
                key={g.id}
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setFilter(g.id);
                  const first = numbered.find((e) => g.id === 'all' || e.group === g.id);
                  if (first) setFocus(first);
                }}
                className={`relative shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  on ? 'text-ink font-semibold' : 'text-muted hover:text-ink'
                }`}
              >
                {on && (
                  <motion.span layoutId="skill-thumb" className="glass-bar__thumb" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                )}
                <span className="relative flex items-center gap-2">
                  {g.id !== 'all' && <span className="h-2 w-2 rounded-full" style={{ background: GROUP_COLOR[g.id] }} aria-hidden />}
                  {g.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* What the selected group means, in one sentence */}
      <p className="mt-5 min-h-[1.6em] max-w-2xl text-[15px] text-muted" aria-live="polite">
        {filter === 'all'
          ? 'Eight groups, from the brains to the dashboards. Pick one to see what it covers.'
          : skills.groups.find((g) => g.id === filter)?.blurb}
      </p>

      {/* Desktop: one column per group, like the groups of a periodic table */}
      <div className="mt-8 hidden gap-2 md:grid" style={{ gridTemplateColumns: `repeat(${skills.groups.length}, minmax(0, 1fr))` }}>
        {skills.groups.map((g, gi) => (
          <div key={g.id} className="flex flex-col gap-2">
            <div className="mb-1 flex items-center gap-1.5 truncate font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: GROUP_COLOR[g.id] }} aria-hidden />
              {String(gi + 1).padStart(2, '0')} {g.label}
            </div>
            {numbered
              .filter((e) => e.group === g.id)
              .map((el, i) => (
                <Reveal key={el.symbol} delay={0.03 * (gi + i)} y={14}>
                  <Tile el={el} dim={isDim(el)} on={el.symbol === focus.symbol} onPick={pick} />
                </Reveal>
              ))}
          </div>
        ))}
      </div>

      {/* Mobile: compact grid */}
      <div className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-6 md:hidden">
        {numbered.map((el) => (
          <Tile key={el.symbol} el={el} dim={isDim(el)} on={el.symbol === focus.symbol} onPick={pick} />
        ))}
      </div>

      {/* Always visible summary, so nobody has to hover to understand it */}
      <Reveal>
        <div className="mt-14 border-t border-line pt-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">In plain English</div>
          <dl className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {skills.groups.map((g) => (
              <div key={g.id}>
                <dt className="flex items-center gap-2 font-semibold tracking-tight">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: GROUP_COLOR[g.id] }} aria-hidden />
                  {g.label}
                </dt>
                {g.blurb && <dd className="mt-1 text-[15px] text-muted">{g.blurb}</dd>}
                <dd className="mt-1.5 text-[14px]">
                  {skills.elements.filter((e) => e.group === g.id).map((e) => e.name).join(', ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
