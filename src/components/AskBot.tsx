import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { answer, firstMessage, type BotReply } from '../chatbot';
import config from '../portfolio.config';
import { asset, linkProps } from '../lib';

type Msg = { from: 'me' | 'bot'; reply: BotReply };

const photo = config.about.badge.photo;

export function AskBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>(() => [{ from: 'bot', reply: firstMessage() }]);
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  // Show the start of each new answer, not its end
  useEffect(() => {
    const box = list.current;
    if (!box) return;
    const lastEl = box.querySelector<HTMLElement>('[data-msg]:last-of-type');
    const top = !typing && lastEl && msgs.length > 1 ? lastEl.offsetTop - 12 : box.scrollHeight;
    box.scrollTo({ top, behavior: 'smooth' });
  }, [msgs, typing]);

  useEffect(() => {
    if (!open) return;
    if (window.matchMedia('(pointer: fine)').matches) input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ask = (q: string) => {
    const clean = q.trim();
    if (!clean || typing) return;
    setMsgs((m) => [...m, { from: 'me', reply: { text: clean } }]);
    setText('');
    setTyping(true);
    window.setTimeout(() => {
      setMsgs((m) => [...m, { from: 'bot', reply: answer(clean) }]);
      setTyping(false);
    }, 450 + Math.random() * 350);
  };

  const last = msgs[msgs.length - 1];
  const chips = !typing && last.from === 'bot' ? last.reply.suggest ?? [] : [];

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={`Ask about ${config.site.logo}`}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="askbot fixed bottom-[4.75rem] right-4 z-[60] flex h-[min(560px,calc(100svh-8rem))] w-[min(380px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl md:bottom-24 md:right-6"
          >
            <header className="flex items-center gap-3 border-b border-line px-4 py-3">
              {photo && <img src={asset(photo)} alt="" className="h-9 w-9 rounded-full object-cover ring-2 ring-white/70" />}
              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-semibold leading-tight">Ask about {config.site.logo.split(' ')[0]}</div>
                <div className="flex items-center gap-1.5 text-[11.5px] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Answers only from this site
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-ink/5 hover:text-ink"
                aria-label="Close chat"
              >
                ✕
              </button>
            </header>

            <div ref={list} className="relative flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {msgs.map((m, i) =>
                m.from === 'me' ? (
                  <div key={i} data-msg className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2 text-[14px] text-paper">
                    {m.reply.text}
                  </div>
                ) : (
                  <div key={i} data-msg className="askbot__bubble max-w-[92%] rounded-2xl rounded-bl-md px-3.5 py-2.5 text-[14px] leading-relaxed">
                    <p>{m.reply.text}</p>
                    {m.reply.bullets && (
                      <ul className="mt-2 space-y-1.5">
                        {m.reply.bullets.map((b) => (
                          <li key={b} className="grid grid-cols-[10px_1fr] gap-1.5 text-[13.5px]">
                            <span className="mt-[9px] h-1 w-1 rounded-full bg-accent" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {m.reply.links && m.reply.links.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {m.reply.links.map((l) => (
                          <a
                            key={l.href}
                            {...linkProps(l.href)}
                            className="rounded-full bg-ink px-3 py-1.5 text-[12.5px] font-semibold text-paper hover:opacity-90"
                          >
                            {l.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ),
              )}
              {typing && (
                <div className="askbot__bubble flex w-14 items-center justify-center gap-1 rounded-2xl rounded-bl-md py-3" aria-label="Typing">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="askbot__dot h-1.5 w-1.5 rounded-full bg-muted" style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </div>
              )}
            </div>

            {chips.length > 0 && (
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-2">
                {chips.map((c) => (
                  <button
                    key={c}
                    onClick={() => ask(c)}
                    className="shrink-0 rounded-full border border-line bg-card px-3 py-1.5 text-[12.5px] font-medium hover:border-accent hover:text-accent"
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(text);
              }}
              className="flex items-center gap-2 border-t border-line p-3"
            >
              <input
                ref={input}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Ask about work, projects, skills..."
                aria-label="Your question"
                maxLength={200}
                className="min-w-0 flex-1 rounded-full border border-line bg-card px-4 py-2.5 text-[14px] outline-none placeholder:text-muted focus:border-accent"
              />
              <button
                type="submit"
                disabled={!text.trim() || typing}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-white transition-opacity disabled:opacity-40"
                aria-label="Send"
              >
                ↑
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((o) => !o)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
        className="askbot__orb group fixed bottom-5 right-5 z-[60] grid h-12 w-12 place-items-center rounded-full text-white md:bottom-6 md:h-14 md:w-14 md:right-6"
        aria-expanded={open}
        aria-label={open ? 'Close chat' : `Chat: ask about ${config.site.logo}`}
        title={open ? 'Close chat' : 'Ask about me'}
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
            <path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2L4.2 21.3c-.1.4.3.7.7.5l3.9-1.9c1 .3 2.1.4 3.2.4 5.5 0 10-3.9 10-8.8S17.5 3 12 3z" />
            <circle cx="8" cy="11.8" r="1.3" fill="#fff" opacity=".9" />
            <circle cx="12" cy="11.8" r="1.3" fill="#fff" opacity=".9" />
            <circle cx="16" cy="11.8" r="1.3" fill="#fff" opacity=".9" />
          </svg>
        )}
        {!open && <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />}
      </motion.button>
    </>
  );
}
