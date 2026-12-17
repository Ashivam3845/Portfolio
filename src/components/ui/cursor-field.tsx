"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  hx: number;
  hy: number;
  vx: number;
  vy: number;
  r: number;
  gold: boolean;
};

/**
 * Full-viewport atmosphere. Particles drift, then lean toward the pointer.
 * A lagged spotlight and a thin ring follow the cursor. Nothing here
 * captures clicks.
 */
export function CursorField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const glow = glowRef.current;
    const halo = haloRef.current;
    if (!canvas || !glow || !halo) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const root = document.documentElement;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;

    const pointer = {
      x: window.innerWidth * 0.72,
      y: window.innerHeight * 0.28,
      tx: window.innerWidth * 0.72,
      ty: window.innerHeight * 0.28,
      active: false,
      overEmoji: false,
    };

    let isDark = root.classList.contains("dark");
    const themeObserver = new MutationObserver(() => {
      isDark = root.classList.contains("dark");
    });
    themeObserver.observe(root, { attributes: true, attributeFilter: ["class"] });

    let particles: Particle[] = [];
    let prevWidth = 0;

    const seed = () => {
      const count = width < 720 ? 36 : 78;
      particles = Array.from({ length: count }, () => {
        const x = Math.random() * width;
        const y = Math.random() * height;
        return {
          x,
          y,
          hx: x,
          hy: y,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: Math.random() * 1.4 + 0.4,
          gold: Math.random() > 0.38,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (width !== prevWidth || particles.length === 0) {
        prevWidth = width;
        seed();
      }
    };

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
      pointer.overEmoji = Boolean((e.target as Element | null)?.closest?.("[data-cursor-emoji]"));
    };

    const onLeave = () => {
      pointer.active = false;
      pointer.overEmoji = false;
    };

    resize();
    if (reduce) {
      return () => {
        themeObserver.disconnect();
      };
    }

    window.addEventListener("resize", resize);
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerleave", onLeave);
    }

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (running && !raf) {
        raf = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const tick = (now: number) => {
      if (!running) return;

      if (!pointer.active) {
        pointer.tx = width * (0.68 + Math.sin(now * 0.00025) * 0.08);
        pointer.ty = height * (0.3 + Math.cos(now * 0.0002) * 0.06);
      }

      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      const nx = width ? (pointer.x / width) * 2 - 1 : 0;
      const ny = height ? (pointer.y / height) * 2 - 1 : 0;
      root.style.setProperty("--px", nx.toFixed(4));
      root.style.setProperty("--py", ny.toFixed(4));

      glow.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      halo.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      halo.style.opacity = fine && pointer.active && !pointer.overEmoji && !reduce ? "1" : "0";

      ctx.clearRect(0, 0, width, height);

      if (!reduce) {
        const reach = width < 720 ? 140 : 200;
        for (const p of particles) {
          p.hx += p.vx;
          p.hy += p.vy;
          if (p.hx < 0 || p.hx > width) p.vx *= -1;
          if (p.hy < 0 || p.hy > height) p.vy *= -1;

          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (pointer.active && dist < reach) {
            const pull = (1 - dist / reach) * 0.045;
            p.x += dx * pull;
            p.y += dy * pull;
          } else {
            p.x += (p.hx - p.x) * 0.012;
            p.y += (p.hy - p.y) * 0.012;
          }
        }

        ctx.lineWidth = 1;
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i];
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = dx * dx + dy * dy;
            if (dist < 110 * 110) {
              const alpha = (1 - Math.sqrt(dist) / 110) * (isDark ? 0.22 : 0.18);
              ctx.strokeStyle = a.gold
                ? isDark
                  ? `rgba(255, 196, 92, ${alpha})`
                  : `rgba(180, 110, 20, ${alpha})`
                : isDark
                  ? `rgba(186, 140, 255, ${alpha})`
                  : `rgba(109, 40, 217, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }

        for (const p of particles) {
          ctx.beginPath();
          ctx.fillStyle = p.gold
            ? isDark
              ? "rgba(255, 214, 140, 0.85)"
              : "rgba(180, 110, 20, 0.55)"
            : isDark
              ? "rgba(196, 160, 255, 0.7)"
              : "rgba(109, 40, 217, 0.45)";
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(tick);
    };

    if (!document.hidden) {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      root.style.removeProperty("--px");
      root.style.removeProperty("--py");
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(88,28,135,0.22),transparent_52%),radial-gradient(ellipse_at_80%_20%,rgba(180,110,20,0.14),transparent_42%),radial-gradient(ellipse_at_bottom,rgba(49,16,90,0.2),transparent_50%)] dark:opacity-100 opacity-30" />
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-[560px] w-[560px] rounded-full mix-blend-multiply dark:mix-blend-screen opacity-55 dark:opacity-90 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255,186,64,0.20) 0%, rgba(139,92,246,0.10) 38%, transparent 68%)",
        }}
      />
      <div
        ref={haloRef}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border border-amber-700/35 dark:border-amber-100/50 shadow-[0_0_24px_rgba(255,196,92,0.35)] opacity-0 transition-opacity duration-150 will-change-transform"
      />
    </div>
  );
}
