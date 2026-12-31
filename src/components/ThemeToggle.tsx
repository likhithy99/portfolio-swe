import { useState } from 'react';

const Sun = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
  </svg>
);
const Moon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a.6.6 0 0 0-.8-.7A9.6 9.6 0 1 0 21.2 15.4a.6.6 0 0 0-.7-.8z" />
  </svg>
);

/**
 * iOS style glass switch for light and dark mode.
 * Remembers the choice; the first visit follows the device setting.
 */
export function ThemeToggle() {
  const [dark, setDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark'),
  );

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#0f0f0e' : '#f7f6f2');
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      /* private mode: the choice just isn't remembered */
    }
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className={`theme-switch ${dark ? 'is-dark' : ''}`}
    >
      <span className="theme-switch__icon theme-switch__icon--sun">
        <Sun />
      </span>
      <span className="theme-switch__icon theme-switch__icon--moon">
        <Moon />
      </span>
      {/* twinkling stars, only visible in dark mode */}
      <span className="theme-switch__star" style={{ left: 14, top: 9 }} />
      <span className="theme-switch__star" style={{ left: 22, top: 20, animationDelay: '0.6s' }} />
      <span className="theme-switch__star" style={{ left: 9, top: 22, animationDelay: '1.2s' }} />
      <span className="theme-switch__knob">{dark ? <Moon size={12} /> : <Sun size={13} />}</span>
    </button>
  );
}
