import { useEffect, useRef } from 'react';
import { asset } from '../lib';

/*
  The hero drawing with a yo-yo in the dangling hand.
  The yo-yo throws and climbs on its own, spins, and can be grabbed and flung.
  Coordinates use a 1500 x 2000 box that matches the 3:4 drawing.
*/

const W = 1500;
const H = 2000;
const REST = 250; // string length when the yo-yo hangs
const MAX = 620; // how far you can pull it

export function HeroFigure({ src, alt, anchor }: { src: string; alt: string; anchor: [number, number] }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const stringRef = useRef<SVGLineElement>(null);
  const yoyoRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const ax = anchor[0] * W;
    const ay = anchor[1] * H;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const s = { x: ax, y: ay + REST, vx: 0, vy: 0, spin: 0, dragging: false, px: 0, py: 0 };
    let raf = 0;
    let last = performance.now();
    const born = last;

    const draw = () => {
      stringRef.current?.setAttribute('x2', String(s.x));
      stringRef.current?.setAttribute('y2', String(s.y));
      yoyoRef.current?.setAttribute('transform', `translate(${s.x} ${s.y}) rotate(${s.spin})`);
    };

    const toBox = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
    };

    const step = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const t = (now - born) / 1000;

      if (s.dragging) {
        const dx = s.px - ax;
        const dy = s.py - ay;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, MAX / d);
        const nx = ax + dx * k;
        const ny = ay + dy * k;
        s.vx = (nx - s.x) / Math.max(dt, 0.001);
        s.vy = (ny - s.y) / Math.max(dt, 0.001);
        s.x = nx;
        s.y = ny;
        s.spin += dt * 900;
      } else {
        // a throw every few seconds: the yo-yo drops, sleeps, and climbs back
        const cycle = t % 4.2;
        const throwLen = cycle < 0.45 ? REST + 230 * Math.sin((cycle / 0.45) * (Math.PI / 2)) : cycle < 1.1 ? REST + 230 : cycle < 1.6 ? REST + 230 * Math.cos(((cycle - 1.1) / 0.5) * (Math.PI / 2)) : REST;
        const tx = ax;
        const ty = ay + throwLen;
        // springy string pulling it back to where it should hang, with some swing
        const ax2 = 70 * (tx - s.x) - 5 * s.vx;
        const ay2 = 70 * (ty - s.y) - 5 * s.vy;
        s.vx += ax2 * dt;
        s.vy += ay2 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const spinning = cycle < 1.6 ? 1400 : 220;
        s.spin += dt * (spinning + Math.hypot(s.vx, s.vy) * 0.6);
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    const down = (e: PointerEvent) => {
      if (!(e.target as Element).closest('[data-yoyo]')) return;
      e.preventDefault();
      s.dragging = true;
      const p = toBox(e);
      s.px = p.x;
      s.py = p.y;
      svg.setPointerCapture(e.pointerId);
      svg.style.cursor = 'grabbing';
    };
    const move = (e: PointerEvent) => {
      if (!s.dragging) return;
      const p = toBox(e);
      s.px = p.x;
      s.py = p.y;
    };
    const up = (e: PointerEvent) => {
      if (!s.dragging) return;
      s.dragging = false;
      svg.releasePointerCapture?.(e.pointerId);
      svg.style.cursor = '';
    };

    draw();
    svg.addEventListener('pointerdown', down);
    svg.addEventListener('pointermove', move);
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);
    if (!reduce) raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      svg.removeEventListener('pointerdown', down);
      svg.removeEventListener('pointermove', move);
      svg.removeEventListener('pointerup', up);
      svg.removeEventListener('pointercancel', up);
    };
  }, [anchor]);

  const ax = anchor[0] * W;
  const ay = anchor[1] * H;
  return (
    <div className="relative aspect-[3/4] w-full">
      <img src={asset(src)} alt={alt} className="absolute inset-0 h-full w-full select-none object-contain" draggable={false} />
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-ink"
        style={{ touchAction: 'none' }}
        aria-hidden
      >
        <line ref={stringRef} x1={ax} y1={ay} x2={ax} y2={ay + REST} stroke="currentColor" strokeWidth={6} strokeLinecap="round" opacity={0.9} />
        <g ref={yoyoRef} transform={`translate(${ax} ${ay + REST})`} data-yoyo className="pointer-events-auto cursor-grab">
          {/* larger invisible hit area so it is easy to grab */}
          <circle r={70} fill="transparent" />
          <circle r={36} fill="#2563EB" stroke="#0e0e0e" strokeWidth={5} />
          <circle r={24} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.85} />
          <path d="M-24 0H24M0 -24V24" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.9} />
          <circle r={8} fill="#0e0e0e" />
        </g>
      </svg>
    </div>
  );
}
