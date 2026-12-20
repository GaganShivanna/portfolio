"use client";

import { useEffect, useRef } from "react";

/**
 * Cobalt's ground: characters on an 8 by 16 cell. Requests arrive as noise on the left and
 * leave as ordered, replicated columns on the right: raw traffic in, served traffic out.
 * The area under the hero text stays sparse so no type sits on dense cells.
 */
const RAMP = " .:-=+*#%@";

export default function AsciiField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const st = getComputedStyle(c);
    const tint = ["--color-glyph-1", "--color-glyph-2", "--color-glyph-3", "--color-glyph-4", "--color-accent-deep"].map((n) => st.getPropertyValue(n).trim());
    const mono = st.getPropertyValue("--font-mono").trim();
    const CW = 8, CH = 16;
    let W = 0, H = 0, cols = 0, rows = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * dpr; c.height = H * dpr;
      cols = Math.ceil(W / CW); rows = Math.ceil(H / CH);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    let mx = -1e4, my = -1e4;
    const onMove = (e: PointerEvent) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    addEventListener("pointermove", onMove, { passive: true });

    const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
    const noise = (x: number, y: number) => {
      const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      const a = hash(xi, yi), b = hash(xi + 1, yi), cc = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
      return a + (b - a) * u + (cc - a) * v + (a - b - cc + d) * u * v;
    };

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.font = `400 12px ${mono}`;
      ctx.textBaseline = "top";
      const buckets: [number, number, string][][] = tint.map(() => []);
      const textR = Math.min(W * 0.5, 720); // the hero text column stays quiet
      for (let j = 0; j < rows; j++) {
        const ny = j / rows;
        for (let i = 0; i < cols; i++) {
          const nx = i / cols;
          const px = i * CW, py = j * CH;
          // a band of traffic running across the middle
          const band = Math.exp(-Math.pow((ny - 0.55 - Math.sin(nx * 3 + t * 0.2) * 0.08) / 0.22, 2));
          let v: number;
          if (nx < 0.62) {
            v = noise(i * 0.12 - t * 1.4, j * 0.25) * band * (0.4 + nx);
          } else {
            // resolved: three replica columns, steady
            const lane = Math.floor((nx - 0.62) / 0.38 * 9);
            v = (lane % 3 === 0 ? 0.25 : 0.85) * band * (0.75 + 0.25 * noise(j * 0.3 + t * 2, lane));
          }
          if (px < textR && py < H * 0.85) v *= 0.35;
          const d = Math.hypot(px - mx, py - my);
          if (d < 90) v += (1 - d / 90) * 0.35;
          if (v < 0.12) continue;
          const ch = RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))];
          const k = Math.min(4, Math.floor(v * 5));
          buckets[k].push([px, py, ch]);
        }
      }
      buckets.forEach((b, k) => { ctx.fillStyle = tint[k]; for (const [x, y, ch] of b) ctx.fillText(ch, x, y); });
    };

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, last = 0, on = false;
    const t0 = performance.now();
    const loop = (now: number) => {
      if (now - last > 33) { draw((now - t0) / 1000); last = now; }
      raf = requestAnimationFrame(loop);
    };
    const play = () => { if (!on && !reduce.matches) { on = true; raf = requestAnimationFrame(loop); } };
    const stop = () => { on = false; cancelAnimationFrame(raf); };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()));
    io.observe(c);
    draw(2);
    document.fonts?.ready.then(() => !on && draw(2));
    return () => { stop(); io.disconnect(); ro.disconnect(); removeEventListener("pointermove", onMove); };
  }, []);
  return <canvas ref={ref} className="c-field" aria-hidden="true" />;
}
