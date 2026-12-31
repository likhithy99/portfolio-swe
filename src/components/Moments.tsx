import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useLayoutEffect, useRef, useState } from 'react';
import config from '../portfolio.config';
import type { Moment } from '../types';
import { Reveal, Rich, SectionLabel, sectionIndex } from '../lib';

const { moments } = config;
const index = sectionIndex('moments');

// Each kind of moment gets its own colour
const KIND_COLORS: Record<string, string> = {
  'Team win': '#f59e0b',
  Leadership: '#8b5cf6',
  Teaching: '#ec4899',
  Mentoring: '#06b6d4',
  Impact: '#2563eb',
  Engineering: '#10b981',
};
const colorOf = (m: Moment) => (m.kind && KIND_COLORS[m.kind]) || 'var(--color-accent)';

function Card({ m, i }: { m: Moment; i: number }) {
  return (
    <div
      style={{ '--c': colorOf(m) } as React.CSSProperties}
      className="moment-card group relative flex h-[360px] w-[78vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl p-6 sm:w-[340px] md:h-[420px] md:w-[380px] md:p-8"
    >
      <div className="moment-card__wash" aria-hidden />
      <div className="relative flex items-center justify-between">
        {m.kind ? (
          <span className="moment-card__kind inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em]">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--c)' }} />
            {m.kind}
          </span>
        ) : (
          <span />
        )}
        <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, '0')}</span>
      </div>
      <div className="relative">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="moment-card__value text-[clamp(3.6rem,8vw,6rem)] font-bold leading-none tracking-[-0.05em]">{m.value}</span>
          {m.unit && <span className="serif-accent text-2xl text-muted md:text-3xl">{m.unit}</span>}
        </div>
        <div className="mt-5 text-xl font-semibold tracking-tight">{m.title}</div>
        <p className="mt-2 leading-relaxed text-muted">{m.detail}</p>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="section-pad flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <SectionLabel index={index} label="Beyond Code" />
        <h2 className="text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
          <Rich text={moments.title} />
        </h2>
        <p className="mt-3 max-w-xl text-muted">{moments.subtitle}</p>
      </div>
      {moments.stats && (
        <div className="glass-bar !flex w-fit !rounded-2xl !p-1.5">
          {moments.stats.map((s) => (
            <div key={s.label} className="px-4 py-2 md:px-5">
              <div className="text-2xl font-bold tracking-tight md:text-3xl">{s.value}</div>
              <div className="max-w-[8.5rem] text-[12px] leading-snug text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function Moments() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [desktop, setDesktop] = useState(false);

  useLayoutEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setDesktop(mq.matches && !reduce);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [reduce]);

  useLayoutEffect(() => {
    if (!desktop) return;
    const measure = () => {
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [desktop]);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  if (!desktop) {
    return (
      <section id="moments" className="py-24">
        <Reveal>
          <Header />
        </Reveal>
        <div ref={track} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 scroll-px-4">
          {moments.items.map((m, i) => (
            <Card key={m.title} m={m} i={i} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="moments" ref={section} style={{ height: `calc(100vh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-10 overflow-hidden">
        <Header />
        <motion.div ref={track} style={{ x }} className="flex w-max gap-5 pl-[clamp(16px,5vw,72px)] pr-[clamp(16px,5vw,72px)]">
          {moments.items.map((m, i) => (
            <Card key={m.title} m={m} i={i} />
          ))}
        </motion.div>
        <div className="section-pad">
          <div className="h-px w-full bg-line">
            <motion.div style={{ width: bar }} className="h-[2px] -translate-y-[0.5px] bg-gradient-to-r from-[#f59e0b] via-[#8b5cf6] to-[#10b981]" />
          </div>
        </div>
      </div>
    </section>
  );
}
