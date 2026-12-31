import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import config from '../portfolio.config';
import { asset, ease, Reveal, Rich, SectionLabel, sectionIndex } from '../lib';

const isCurrent = (end: string) => /present|now|current/i.test(end);

export function Experience() {
  const exp = config.experience;
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  if (!exp?.jobs.length) return null;

  const jobs = exp.jobs;
  const job = jobs[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + jobs.length) % jobs.length;
    setActive(next);
    tabs.current[next]?.focus();
    tabs.current[next]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <section id="experience" className="section-pad py-24 md:py-32">
      <SectionLabel index={sectionIndex('experience')} label="Experience" />
      <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <h2 className="text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
            <Rich text={exp.title} />
          </h2>
          {exp.subtitle && <p className="mt-3 max-w-xl text-muted">{exp.subtitle}</p>}
        </Reveal>
        {config.site.resumePdf && (
          <Reveal delay={0.1}>
            <a
              href={asset(config.site.resumePdf)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-transform hover:scale-[1.03]"
            >
              Download resume
            </a>
          </Reveal>
        )}
      </div>

      {/* Education first */}
      {exp.education && exp.education.length > 0 && (
        <Reveal>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Education</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {exp.education.map((e) => (
              <li key={e.degree} className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-card p-5 md:p-6">
                <div className="min-w-0">
                  <div className="text-lg font-semibold tracking-tight">{e.degree}</div>
                  <div className="serif-accent mt-0.5 text-lg text-muted">{e.school}</div>
                </div>
                <span className="shrink-0 font-mono text-[12px] text-muted [font-variant-numeric:tabular-nums]">{e.years}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      {/* Work experience: pick a role, see the details */}
      <Reveal delay={0.05}>
        <div className="mt-14 flex items-end justify-between gap-4">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Work experience</h3>
          <span className="font-mono text-[11px] text-muted md:hidden">Swipe for more</span>
        </div>
        <div
          role="tablist"
          aria-label="Work experience"
          className="no-scrollbar -mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:overflow-visible md:px-0"
          style={{ gridTemplateColumns: `repeat(${jobs.length}, minmax(0, 1fr))` }}
        >
          {jobs.map((j, i) => {
            const on = i === active;
            return (
              <button
                key={`${j.company}-${j.start}`}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`job-tab-${i}`}
                aria-selected={on}
                aria-controls="job-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`relative min-w-[72%] shrink-0 snap-start overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-300 sm:min-w-[45%] md:min-w-0 ${
                  on ? 'border-ink bg-ink text-paper' : 'border-line bg-card hover:border-ink'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`font-mono text-[11px] ${on ? 'text-paper/60' : 'text-muted'}`}>{String(i + 1).padStart(2, '0')}</span>
                  {isCurrent(j.end) && (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                        on ? 'border-paper/25 text-paper/80' : 'border-line text-muted'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      Now
                    </span>
                  )}
                </div>
                <div className="mt-6 text-xl font-bold tracking-tight">{j.company}</div>
                <div className={`mt-0.5 text-sm ${on ? 'text-paper/75' : 'text-muted'}`}>{j.role}</div>
                <div className={`mt-4 font-mono text-[11px] uppercase tracking-[0.1em] [font-variant-numeric:tabular-nums] ${on ? 'text-paper/60' : 'text-muted'}`}>
                  {j.start} to {j.end}
                </div>
                {on && <motion.span layoutId="job-bar" className="absolute inset-x-0 bottom-0 h-1 bg-accent" />}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div id="job-panel" role="tabpanel" aria-labelledby={`job-tab-${active}`} className="mt-6 overflow-hidden rounded-3xl border border-line bg-card">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease }}
            className="grid gap-8 p-6 md:grid-cols-[1fr_1.4fr] md:gap-12 md:p-10"
          >
            <div>
              <h4 className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight tracking-[-0.03em]">{job.role}</h4>
              <p className="serif-accent mt-1 text-2xl text-muted">{job.company}</p>
              <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.1em] text-muted">
                {job.start} to {job.end}
                {job.location ? ` · ${job.location}` : ''}
              </p>
              {job.summary && <p className="mt-6 text-lg leading-relaxed">{job.summary}</p>}
              {job.stack && job.stack.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <span key={s} className="rounded-full bg-paper px-3 py-1.5 text-[12px] font-medium ring-1 ring-line">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <ul className="space-y-4">
              {job.highlights.map((h, n) => (
                <li key={h} className="grid grid-cols-[28px_1fr] gap-2 leading-relaxed text-muted">
                  <span className="font-mono text-[12px] text-ink/50">{String(n + 1).padStart(2, '0')}</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>

      {exp.earlier && exp.earlier.length > 0 && (
        <Reveal>
          <h3 className="mt-12 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Earlier career</h3>
          <ul className="mt-4 divide-y divide-line">
            {exp.earlier.map((e) => (
              <li key={e.role + e.company} className="flex items-baseline justify-between gap-4 py-3">
                <span className="min-w-0">
                  <span className="font-medium">{e.role}</span>
                  <span className="text-muted">, {e.company}</span>
                </span>
                <span className="shrink-0 font-mono text-[12px] text-muted">{e.years}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </section>
  );
}
