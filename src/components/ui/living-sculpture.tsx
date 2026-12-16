"use client";

import { useEffect, useRef } from "react";

type Spark = {
  ang: number;
  rad: number;
  speed: number;
  life: number;
  gold: boolean;
};

type Point = { x: number; y: number; z: number };

/**
 * Folded gold-and-violet shell. Ribbons are projected in 3D, sorted by
 * depth, and tilted by the pointer so the form turns as the cursor moves.
 */
export function LivingSculpture() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let raf = 0;
    let running = true;
    let width = 0;
    let height = 0;

    const mouse = { x: 0, y: 0, tx: 0.35, ty: -0.15 };

    const sparks: Spark[] = Array.from({ length: 42 }, (_, i) => ({
      ang: (i / 42) * Math.PI * 2,
      rad: 0.85 + Math.random() * 0.55,
      speed: 0.25 + Math.random() * 0.7,
      life: Math.random(),
      gold: Math.random() > 0.35,
    }));

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(wrap);
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });

    const project = (
      x: number,
      y: number,
      z: number,
      yaw: number,
      pitch: number,
      cx: number,
      cy: number,
      scale: number,
    ): Point => {
      const cyaw = Math.cos(yaw);
      const syaw = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const x1 = x * cyaw - z * syaw;
      const z1 = x * syaw + z * cyaw;
      const y1 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const persp = 2.6 / (2.6 + z2);
      return { x: cx + x1 * scale * persp, y: cy + y1 * scale * persp, z: z2 };
    };

    const draw = (time: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      const t = reduce ? 0.6 : time * 0.00032;
      const yaw = mouse.x * 0.62 + Math.sin(t * 0.65) * 0.18;
      const pitch = 0.35 + mouse.y * 0.38 + Math.cos(t * 0.5) * 0.06;

      wrap.style.setProperty("--yaw", `${yaw * 16}deg`);
      wrap.style.setProperty("--pitch", `${pitch * 12}deg`);

      const cx = width * 0.5;
      const cy = height * 0.48;
      const scale = Math.min(width, height) * 0.36;

      const glow = ctx.createRadialGradient(cx, cy, scale * 0.05, cx, cy, scale * 1.45);
      glow.addColorStop(0, "rgba(255, 176, 48, 0.38)");
      glow.addColorStop(0.28, "rgba(255, 120, 20, 0.12)");
      glow.addColorStop(0.55, "rgba(110, 50, 200, 0.10)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const layers = 18;
      const steps = 72;
      const ribbons: { outer: Point[]; inner: Point[]; depth: number; layer: number }[] = [];

      for (let i = 0; i < layers; i++) {
        const outer: Point[] = [];
        const inner: Point[] = [];
        const phase = t * 0.9 + i * 0.42;
        const base = 0.28 + (i / (layers - 1)) * 0.78;
        const fold = 0.11 + (i % 4) * 0.028;
        const yScale = 0.58 + Math.sin(phase * 0.4) * 0.05;
        for (let s = 0; s <= steps; s++) {
          const u = (s / steps) * Math.PI * 2;
          const n =
            Math.sin(u * 3 + phase) * fold +
            Math.cos(u * 5 - phase * 0.8) * fold * 0.45;
          const ro = base + n;
          const ri = Math.max(0.05, ro - 0.055 - fold * 0.25);
          const z = Math.sin(u * 2 + phase) * (0.12 + i * 0.011);
          outer.push(project(Math.cos(u) * ro, Math.sin(u) * ro * yScale, z, yaw, pitch, cx, cy, scale));
          inner.push(
            project(Math.cos(u) * ri, Math.sin(u) * ri * yScale, z * 0.9, yaw, pitch, cx, cy, scale),
          );
        }
        const depth = outer.reduce((sum, p) => sum + p.z, 0) / outer.length;
        ribbons.push({ outer, inner, depth, layer: i });
      }

      ribbons.sort((a, b) => a.depth - b.depth);

      for (const ribbon of ribbons) {
        const k = ribbon.layer / (layers - 1);
        ctx.beginPath();
        ribbon.outer.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        for (let s = ribbon.inner.length - 1; s >= 0; s--) {
          ctx.lineTo(ribbon.inner[s].x, ribbon.inner[s].y);
        }
        ctx.closePath();

        const mid = ribbon.outer[Math.floor(ribbon.outer.length / 2)];
        const start = ribbon.outer[0];
        const fill = ctx.createLinearGradient(start.x, start.y, mid.x, mid.y);
        fill.addColorStop(0, `rgba(18, 12, 10, ${0.55 + k * 0.35})`);
        fill.addColorStop(0.45, `rgba(${70 + k * 90}, ${36 + k * 40}, ${18}, ${0.45 + k * 0.3})`);
        fill.addColorStop(1, `rgba(255, ${150 + k * 70}, ${40 + k * 80}, ${0.08 + k * 0.42})`);
        ctx.fillStyle = fill;
        ctx.fill();

        ctx.strokeStyle =
          k > 0.55
            ? `rgba(255, ${190 + k * 40}, ${90 + k * 80}, ${0.35 + k * 0.55})`
            : `rgba(90, 60, 40, ${0.25 + k * 0.35})`;
        ctx.lineWidth = k > 0.7 ? 1.4 : 1;
        ctx.stroke();
      }

      if (!reduce) {
        for (const spark of sparks) {
          spark.ang += 0.004 * spark.speed;
          spark.life += 0.004 * spark.speed;
          const pulse = 0.82 + Math.sin(spark.life * 6) * 0.18;
          const x = Math.cos(spark.ang) * spark.rad * pulse;
          const y = Math.sin(spark.ang * 1.15) * spark.rad * 0.48;
          const z = Math.sin(spark.ang * 2 + t) * 0.35;
          const p = project(x, y, z, yaw, pitch, cx, cy, scale);
          const alpha = 0.35 + (Math.sin(spark.life * 8) * 0.5 + 0.5) * 0.65;
          ctx.beginPath();
          ctx.fillStyle = spark.gold
            ? `rgba(255, 220, 150, ${alpha})`
            : `rgba(196, 160, 255, ${alpha * 0.85})`;
          ctx.arc(p.x, p.y, 1.15, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = spark.gold
            ? `rgba(255, 190, 80, ${alpha * 0.35})`
            : `rgba(170, 130, 255, ${alpha * 0.28})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          const tail = project(
            Math.cos(spark.ang - 0.18) * spark.rad * 0.86,
            Math.sin((spark.ang - 0.18) * 1.15) * spark.rad * 0.42,
            z * 0.8,
            yaw,
            pitch,
            cx,
            cy,
            scale,
          );
          ctx.lineTo(tail.x, tail.y);
          ctx.stroke();
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="sculpture relative mx-auto aspect-square w-full max-w-[540px]"
      style={{ perspective: "900px" }}
    >
      <div className="sculpture-ring" />
      <div className="sculpture-ring sculpture-ring-b" />
      <div className="sculpture-ring sculpture-ring-c" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
