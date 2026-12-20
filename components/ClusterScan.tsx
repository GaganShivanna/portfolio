"use client";

import { useEffect, useRef } from "react";

/**
 * The hero's signature: four racks of training workers drawn as measured points.
 * A health sweep passes through; on the first pass it finds a lost worker (lime),
 * on the second the job is back from its checkpoint and the worker returns to steel.
 * It is a diagram of what Aegis does, not a recording of a real cluster.
 */

type P = { x: number; y: number; z: number; node: number; t: number };

const RACKS = 4;
const NODES = 8;
const START_FAULT = 2 * NODES + 5; // rack 3, sixth node from the bottom
const PERIOD = 16; // seconds, two sweeps
const SWEEP = 7; // seconds for one sweep to cross

function buildPoints(): P[] {
  const pts: P[] = [];
  const w = 1, d = 0.8, h = 0.3, gap = 0.07, spacing = 1.55;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const total = NODES * (h + gap);
  for (let r = 0; r < RACKS; r++) {
    const x0 = (r - (RACKS - 1) / 2) * spacing - w / 2;
    for (let n = 0; n < NODES; n++) {
      const y0 = n * (h + gap) - total / 2;
      const node = r * NODES + n;
      const add = (x: number, y: number, z: number) => pts.push({ x, y, z, node, t: (y + total / 2) / total });
      // twelve edges of the node's box
      const E = 16;
      for (let i = 0; i <= E; i++) {
        const u = i / E;
        for (const [yy, zz] of [[0, 0], [h, 0], [0, d], [h, d]]) add(x0 + u * w, y0 + yy, zz - d / 2);
        for (const [xx, yy] of [[0, 0], [w, 0], [0, h], [w, h]]) add(x0 + xx, y0 + yy, u * d - d / 2);
        if (i % 3 === 0) for (const [xx, zz] of [[0, 0], [w, 0], [0, d], [w, d]]) add(x0 + xx, y0 + u * h, zz - d / 2);
      }
      // the front face, scattered: the blades
      for (let i = 0; i < 70; i++) add(x0 + rnd() * w, y0 + rnd() * h, -d / 2);
      // the top face, sparser
      for (let i = 0; i < 24; i++) add(x0 + rnd() * w, y0 + h, rnd() * d - d / 2);
    }
  }
  return pts;
}

/** oklch(L% C H) from a CSS variable to [r, g, b] in 0..255. */
function oklchToRgb(src: string): [number, number, number] {
  const m = src.match(/oklch\(\s*([\d.]+)%?\s+([\d.]+)\s+([\d.]+)/);
  if (!m) return [200, 210, 220];
  const L = parseFloat(m[1]) / (src.includes("%") ? 100 : 1);
  const C = parseFloat(m[2]);
  const H = (parseFloat(m[3]) * Math.PI) / 180;
  const a = C * Math.cos(H), b = C * Math.sin(H);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3, mm = m_ ** 3, s = s_ ** 3;
  const lin = [
    4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s,
  ];
  return lin.map((c) => {
    const v = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(Math.max(c, 0), 1 / 2.4) - 0.055;
    return Math.round(Math.min(1, Math.max(0, v)) * 255);
  }) as [number, number, number];
}

const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const css = (c: number[]) => `rgb(${c[0]} ${c[1]} ${c[2]})`;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export default function ClusterScan({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const style = getComputedStyle(canvas);
    const v = (name: string) => style.getPropertyValue(name).trim();
    const paper = oklchToRgb(v("--color-paper"));
    const lo = oklchToRgb(v("--point-lo"));
    const mid = oklchToRgb(v("--point-mid"));
    const hi = oklchToRgb(v("--point-hi"));
    const lime = css(oklchToRgb(v("--color-accent")));
    const ink = css(oklchToRgb(v("--color-ink")));
    const muted = css(oklchToRgb(v("--color-muted")));
    const rule = css(oklchToRgb(v("--color-rule-2")));
    const font = v("--font-body") || "sans-serif";

    // twelve steel levels: dim and far through to lit
    const LEVELS = 12;
    const ramp = Array.from({ length: LEVELS }, (_, i) => {
      const k = i / (LEVELS - 1);
      const steel = k < 0.5 ? mix(lo, mid, k * 2) : mix(mid, hi, (k - 0.5) * 2);
      return css(mix(paper, steel, 0.25 + 0.75 * k));
    });

    const pts = buildPoints();
    // the centre of every node, so a click can find the nearest one
    const centres = Array.from({ length: RACKS * NODES }, (_, n) => {
      const np = pts.filter((p) => p.node === n);
      return { x: np.reduce((s, p) => s + p.x, 0) / np.length, y: np.reduce((s, p) => s + p.y, 0) / np.length, z: np.reduce((s, p) => s + p.z, 0) / np.length };
    });
    let FAULT = START_FAULT;
    let fx = centres[FAULT].x, fy = centres[FAULT].y, fz = centres[FAULT].z;
    const span = ((RACKS - 1) / 2) * 1.55 + 1;

    let W = 0, H = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let px = 0, py = 0, tx = 0, ty = 0; // hover tilt
    let dragYaw = 0, dragPitch = 0, vYaw = 0; // drag rotation, with a little inertia
    let down: { x: number; y: number; moved: number } | null = null;
    let lastFrame = 0;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (down) {
        const dx = e.clientX - down.x, dy = e.clientY - down.y;
        down.moved += Math.abs(dx) + Math.abs(dy);
        down.x = e.clientX; down.y = e.clientY;
        vYaw = dx * 0.006;
        dragYaw += vYaw;
        dragPitch = Math.max(-0.35, Math.min(0.5, dragPitch + dy * 0.004));
        if (!running) redraw();
      }
    };
    const onDown = (e: PointerEvent) => {
      down = { x: e.clientX, y: e.clientY, moved: 0 };
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add("is-dragging");
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      const click = down.moved < 6;
      down = null;
      canvas.classList.remove("is-dragging");
      if (click) {
        const r = canvas.getBoundingClientRect();
        pick(e.clientX - r.left, e.clientY - r.top);
      }
    };
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") dragYaw -= 0.15;
      else if (e.key === "ArrowRight") dragYaw += 0.15;
      else if (e.key === "ArrowUp") dragPitch = Math.max(-0.35, dragPitch - 0.08);
      else if (e.key === "ArrowDown") dragPitch = Math.min(0.5, dragPitch + 0.08);
      else if (e.key === "Enter" || e.key === " ") fail((FAULT + 7) % (RACKS * NODES));
      else return;
      e.preventDefault();
      if (!running) redraw();
    };
    canvas.addEventListener("keydown", onKey);

    const buckets: number[][] = Array.from({ length: LEVELS + 1 }, () => []);

    let lastProject: ((x: number, y: number, z: number) => { X: number; Y: number; f: number; z: number }) | null = null;
    let clock = 0;
    const draw = (time: number) => {
      clock = time;
      const t = time % PERIOD;
      const pass = t < PERIOD / 2 ? 0 : 1;
      const local = t - pass * (PERIOD / 2);
      const sweepK = Math.min(1, local / SWEEP);
      const sx = -span - 0.4 + ease(sweepK) * (2 * span + 0.8);
      const sweeping = local < SWEEP;
      // when the sweep crosses the fault, the state flips
      const crossK = (fx + span + 0.4) / (2 * span + 0.8);
      const crossedThisPass = ease(sweepK) >= crossK;
      const found = pass === 0 ? crossedThisPass : !crossedThisPass;

      px += (tx - px) * 0.06;
      py += (ty - py) * 0.06;
      if (!down) { vYaw *= 0.94; dragYaw += vYaw; }
      const yaw = -0.62 + Math.sin((time / 120) * Math.PI * 2) * 0.22 + px * 0.22 + dragYaw;
      const pitch = 0.42 + py * 0.1 + dragPitch;
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const scale = Math.min(W, H * 1.15) * 0.29;
      const dist = 7;

      const project = (x: number, y: number, z: number) => {
        const x1 = x * cy - z * sy;
        const z1 = x * sy + z * cy;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        const f = dist / (dist + z2);
        return { X: W / 2 + x1 * f * scale, Y: H * 0.5 - y2 * f * scale, f, z: z2 };
      };
      lastProject = project;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (const b of buckets) b.length = 0;

      const xs = new Float32Array(pts.length * 3);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const q = project(p.x, p.y, p.z);
        const depth = Math.min(1, Math.max(0, 1 - (q.z + 1.6) / 3.4));
        let k = (0.42 + 0.4 * p.t) * (0.5 + 0.5 * depth);
        if (sweeping) {
          const dx = Math.abs(p.x - sx);
          if (dx < 0.3) k += (1 - dx / 0.3) * 0.55;
        }
        xs[i * 3] = q.X;
        xs[i * 3 + 1] = q.Y;
        xs[i * 3 + 2] = 0.9 + q.f * 0.6;
        const idx = p.node === FAULT && found ? LEVELS : Math.min(LEVELS - 1, Math.max(0, Math.round(k * (LEVELS - 1))));
        buckets[idx].push(i);
      }
      for (let b = 0; b <= LEVELS; b++) {
        ctx.fillStyle = b === LEVELS ? lime : ramp[b];
        for (const i of buckets[b]) {
          const s = xs[i * 3 + 2];
          ctx.fillRect(xs[i * 3] - s / 2, xs[i * 3 + 1] - s / 2, s, s);
        }
      }

      // the callout: a leader with a dot at the point, the figure at its end
      const showA = pass === 0 && found;
      const showB = pass === 1 && !found;
      if (showA || showB) {
        const q = project(fx, fy, fz);
        const ax = Math.max(160, q.X - W * 0.2);
        const ay = Math.max(H * 0.22, q.Y - H * 0.1);
        ctx.strokeStyle = showA ? lime : rule;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(q.X, q.Y);
        ctx.lineTo(ax, ay);
        ctx.stroke();
        ctx.fillStyle = showA ? lime : ink;
        ctx.beginPath();
        ctx.arc(q.X, q.Y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.textAlign = "right";
        ctx.fillStyle = ink;
        ctx.font = `400 14px ${font}`;
        ctx.fillText(`Worker ${(FAULT % NODES) + 1}, rack ${Math.floor(FAULT / NODES) + 1}`, ax, ay - 22);
        ctx.fillStyle = muted;
        ctx.font = `300 13px ${font}`;
        ctx.fillText(showA ? "Stopped responding" : "Back from its last checkpoint", ax, ay - 6);
      }
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, running = false, start = performance.now();
    const loop = (now: number) => {
      lastFrame = now;
      draw((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    // fail a worker: restart the cycle so the next sweep finds it
    const fail = (n: number) => {
      FAULT = n;
      ({ x: fx, y: fy, z: fz } = centres[n]);
      start = (lastFrame || performance.now()) - 0.2 * SWEEP * 1000;
      if (!running) draw(5.2);
    };
    const pick = (mx: number, my: number) => {
      if (!lastProject) return;
      let best = -1, bd = 60;
      centres.forEach((c, n) => {
        const q = lastProject!(c.x, c.y, c.z);
        const d = Math.hypot(q.X - mx, q.Y - my);
        if (d < bd) { bd = d; best = n; }
      });
      if (best >= 0) fail(best);
    };
    const redraw = () => draw(clock || 5.2);
    const play = () => {
      if (running || reduce.matches) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const still = () => draw(5.2); // the sweep has just found the worker

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()));
    io.observe(canvas);
    const onReduce = () => (reduce.matches ? (stop(), still()) : play());
    reduce.addEventListener("change", onReduce);
    still();
    // redraw the still when fonts land so the callout uses Geologica
    document.fonts?.ready.then(() => !running && still());
    const onResize = () => !running && requestAnimationFrame(still);
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      reduce.removeEventListener("change", onReduce);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      start = 0;
    };
  }, []);

  return (
    <figure className="scan-fig">
      <canvas ref={ref} className="scan" tabIndex={0} role="img" aria-label={`${label} Drag or use the arrow keys to turn it; click a worker, or press Enter, to take one down.`} />
      <figcaption className="scan-cap">Drag to turn the racks. Click a worker to take it down and watch it come back.</figcaption>
    </figure>
  );
}
