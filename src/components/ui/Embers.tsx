import { useEffect, useRef } from "react";
import { theme } from "../../content";

/**
 * Where embers are born, as fractions of the canvas (0 = left/top, 1 = right/bottom).
 * `x` on wide screens, `phoneX` under 760 px; `y` for a new ember, `warmY` for the
 * first ones, which start part-way through their life so the canvas is never empty.
 */
export type EmberField = {
  x: [number, number];
  phoneX: [number, number];
  y: [number, number];
  warmY: [number, number];
};

/** The first screen: a column of sparks over the coals, in front of the headline. */
export const HERO_FIELD: EmberField = { x: [0.16, 0.6], phoneX: [0.15, 0.85], y: [0.66, 0.78], warmY: [0.16, 0.74] };
/** A low bed across the width: embers rising through a closing line. */
export const LOW_FIELD: EmberField = { x: [0.03, 0.72], phoneX: [0.05, 0.95], y: [0.8, 0.98], warmY: [0.2, 0.98] };

type Ember = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  age: number;
  size: number;
  wob: number;
  hot: number;
};

type EmbersProps = {
  count: number;
  field?: EmberField;
  className?: string;
};

/**
 * Glowing embers that drift up and fade (ported from the approved mockup's
 * "1. embers" script). Each ember is a short streak along its path with a
 * soft orange glow. It only draws while on screen; people who ask for less
 * motion get one still frame.
 */
export function Embers({ count, field = HERO_FIELD, className }: EmbersProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const x = c?.getContext("2d");
    if (!c || !x) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { hot, cool, glow } = theme.embers;

    const fit = () => {
      const r = c.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      if (c.width !== Math.round(r.width * d) || c.height !== Math.round(r.height * d)) {
        c.width = Math.round(r.width * d);
        c.height = Math.round(r.height * d);
      }
      return { w: r.width, h: r.height, d };
    };

    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const born = (p: Ember, w: number, h: number, warm: boolean) => {
      const [x0, x1] = w < 760 ? field.phoneX : field.x;
      const [y0, y1] = warm ? field.warmY : field.y;
      p.x = rnd(x0, x1) * w;
      p.y = rnd(y0, y1) * h;
      p.vx = rnd(-0.14, 0.2);
      p.vy = -rnd(0.25, 1.05);
      p.life = rnd(2.4, 6.5);
      p.age = warm ? rnd(0, p.life) : 0;
      p.size = rnd(1, 2.7);
      p.wob = rnd(0, 6.28);
      p.hot = Math.random();
      return p;
    };

    let ps: Ember[] | null = null;
    const draw = (dt: number) => {
      const { w, h, d } = fit();
      if (!ps) ps = Array.from({ length: count }, () => born({} as Ember, w, h, true));
      x.setTransform(d, 0, 0, d, 0, 0);
      x.clearRect(0, 0, w, h);
      x.globalCompositeOperation = "source-over";
      x.lineCap = "round";
      x.shadowColor = glow;
      x.shadowBlur = 9;
      for (const p of ps) {
        p.age += dt;
        if (p.age > p.life || p.y < -10) born(p, w, h, false);
        p.wob += dt * 1.7;
        p.vx += Math.sin(p.wob) * 0.012;
        p.vy *= 0.9985;
        const ox = p.x;
        const oy = p.y;
        p.x += p.vx * 60 * dt;
        p.y += p.vy * 60 * dt;
        const k = p.age / p.life;
        const a = Math.sin(Math.min(1, k * 1.25) * Math.PI) * (0.55 + 0.45 * Math.sin(p.wob * 3.1));
        if (a <= 0) continue;
        const heat = p.hot * (1 - k);
        const g = Math.round(cool[1] + (hot[1] - cool[1]) * heat);
        const b = Math.round(cool[2] + (hot[2] - cool[2]) * heat);
        const r = Math.round(cool[0] + (hot[0] - cool[0]) * heat);
        x.strokeStyle = `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
        x.lineWidth = p.size;
        x.beginPath();
        x.moveTo(ox - p.vx * 7, oy - p.vy * 7);
        x.lineTo(p.x, p.y);
        x.stroke();
      }
    };

    // Less motion: one still frame, drawn again when the window changes size.
    if (still) {
      const once = () => {
        ps = null;
        draw(0);
      };
      once();
      window.addEventListener("resize", once);
      return () => window.removeEventListener("resize", once);
    }

    let seen = false;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.02 });
    io.observe(c);

    let raf = 0;
    let last = 0;
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!seen || document.hidden) {
        last = t;
        return;
      }
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      last = t;
      draw(dt);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [count, field]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
