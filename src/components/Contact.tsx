import { useState, useSyncExternalStore } from 'react';
import config from '../portfolio.config';
import { asset, linkProps, Reveal, Rich } from '../lib';

const { contact, site, about, hero } = config;
const fact = (label: string) => about.facts.find((f) => f.label === label)?.value;

// Live local time in Boston, so people know when a reply is likely
const tick = (cb: () => void) => {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
};
const bostonTime = () =>
  new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' }).format(new Date());
const TEMPLATE_URL = 'https://github.com/vnigam1985/cloud-portfolio-template';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.open(`mailto:${contact.email}`, '_self');
    }
  };

  const time = useSyncExternalStore(tick, bostonTime, () => '');

  return (
    <section id="contact" className="section-pad relative overflow-hidden bg-ink pb-10 pt-24 text-paper md:pt-36">
      <Reveal>
        <div className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/50">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>Contact</span>
        </div>
        <h2 className="text-[clamp(3.2rem,11vw,10rem)] font-bold leading-[0.88] tracking-[-0.055em]">
          <Rich text={contact.title} />
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-start">
        <Reveal delay={0.1}>
          <p className="max-w-lg text-xl leading-relaxed text-paper/70">{contact.text}</p>

          <div className="mt-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/45">Write to me</div>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={`mailto:${contact.email}`}
                className="text-[clamp(1.7rem,4.4vw,3.4rem)] font-bold tracking-[-0.03em] underline decoration-paper/25 decoration-2 underline-offset-[0.18em] transition-colors hover:decoration-accent"
              >
                {contact.email}
              </a>
              <button
                onClick={copy}
                aria-live="polite"
                className="rounded-full border border-paper/20 px-4 py-2 text-sm font-semibold transition-colors hover:border-paper"
              >
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {contact.links.map((l) => (
              <li key={l.label}>
                <a
                  {...linkProps(l.href)}
                  className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-paper/15 p-5 transition-colors hover:border-paper/50 hover:bg-paper/[0.04]"
                >
                  <span className="flex items-center justify-between text-lg font-semibold tracking-tight">
                    {l.label}
                    <span className="text-paper/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                      ↗
                    </span>
                  </span>
                  {l.note && <span className="text-sm text-paper/55">{l.note}</span>}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.18}>
          {/* A small digital business card */}
          <div className="rounded-3xl border border-paper/15 bg-paper/[0.03] p-6 md:p-7">
            <div className="flex items-center gap-4">
              {about.badge.photo && (
                <img
                  src={asset(about.badge.photo)}
                  alt={site.logo}
                  className="h-16 w-16 rounded-2xl object-cover"
                  loading="lazy"
                />
              )}
              <div>
                <div className="text-xl font-bold tracking-tight">{site.logo}</div>
                <div className="text-sm text-paper/60">{hero.eyebrow}</div>
              </div>
            </div>
            <dl className="mt-6 divide-y divide-paper/10 border-t border-paper/10 text-[15px]">
              {fact('Based in') && (
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-paper/50">Based in</dt>
                  <dd>{fact('Based in')}</dd>
                </div>
              )}
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-paper/50">Local time</dt>
                <dd className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#30d158]" />
                  {time || '...'}
                </dd>
              </div>
              {fact('Currently') && (
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-paper/50">Currently</dt>
                  <dd className="text-right">{fact('Currently')}</dd>
                </div>
              )}
              {fact('Focus') && (
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-paper/50">Focus</dt>
                  <dd className="text-right">{fact('Focus')}</dd>
                </div>
              )}
            </dl>
            <a
              href={`mailto:${contact.email}`}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.02]"
            >
              Send me an email →
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="mt-24 flex flex-col gap-3 border-t border-paper/10 pt-6 font-mono text-[11px] uppercase tracking-[0.15em] text-paper/40 sm:flex-row sm:justify-between">
        <span>
          © {new Date().getFullYear()} {site.logo}
        </span>
        {site.showCredit ? (
          <a {...linkProps(TEMPLATE_URL)} className="hover:text-paper">
            Template by Vishal Nigam
          </a>
        ) : (
          <a href="#home" className="hover:text-paper">
            Back to top ↑
          </a>
        )}
      </footer>
    </section>
  );
}
