"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/**
 * Types each role out, pauses, deletes it, then types the next one.
 * With reduced motion it simply shows every role at once.
 */
export default function TypedRoles({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const still = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);

  useEffect(() => {
    if (still || roles.length === 0) return;
    const full = roles[i % roles.length];
    let delay = deleting ? 45 : 85;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 350;

    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((n) => (n + 1) % roles.length);
      } else setText(full.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, roles, still]);

  const shown = still ? roles.join(" · ") : text;

  return (
    <p className="mt-4 font-medium" style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.2rem)", lineHeight: 1.2, minHeight: "1.2em", letterSpacing: "-0.02em", color: "var(--text-2)" }}>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden style={{ color: "var(--text)" }}>{shown}</span>
      {!still && (
        <span
          aria-hidden
          className="inline-block align-[-0.12em] ml-1 w-[3px] h-[1em] rounded-full"
          style={{ background: "var(--link)", animation: "blink 1s steps(1) infinite" }}
        />
      )}
    </p>
  );
}
