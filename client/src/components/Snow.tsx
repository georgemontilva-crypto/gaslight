import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

/**
 * The Winter Edition's weather: snow falling through a section.
 *
 * Built like the embers in Fire.tsx — one canvas, no layout, never takes
 * pointer events, hidden from assistive tech — and it stops while the section
 * is off screen or the tab is hidden. With reduced motion asked for, the flakes
 * are drawn once and stay where they are: the scene still reads as winter,
 * nothing moves.
 */

type Flake = {
  x: number;
  y: number;
  /** Radius in CSS px. Bigger flakes are nearer, so they also fall faster. */
  r: number;
  vy: number;
  sway: number;
  phase: number;
  spin: number;
  alpha: number;
};

/** A soft white disc, drawn once and stamped for every flake. */
function flakeSprite(): HTMLCanvasElement {
  const size = 64;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const g = sprite.getContext("2d");
  if (g) {
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.35, "rgba(240, 248, 255, 0.9)");
    grad.addColorStop(0.7, "rgba(200, 230, 255, 0.28)");
    grad.addColorStop(1, "rgba(200, 230, 255, 0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
  }
  return sprite;
}

export function Snow({
  className,
  density = 1,
}: {
  className?: string;
  /** 1 is a steady snowfall; 0.4 a few flakes over a busy section. */
  density?: number;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sprite = flakeSprite();

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = 0;
    let visible = true;
    let time = 0;

    const spawn = (anywhere: boolean): Flake => {
      // Three depths: most flakes small and far, a few big and close.
      const depth = Math.random();
      const r = depth < 0.6 ? 0.8 + Math.random() * 1.2 : depth < 0.92 ? 1.8 + Math.random() * 1.6 : 3.2 + Math.random() * 2.4;
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -10 - Math.random() * 40,
        r,
        vy: 14 + r * 11 + Math.random() * 10,
        sway: 6 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        spin: 0.4 + Math.random() * 0.9,
        alpha: Math.min(0.95, 0.45 + r * 0.12),
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        const d = f.r * 2.6;
        ctx.globalAlpha = f.alpha;
        ctx.drawImage(sprite, f.x - d / 2, f.y - d / 2, d, d);
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // About one flake per 9,000 px² of section, capped: a phone gets around
      // forty, a wide desktop a hundred and fifty.
      const target = Math.round(Math.min(160, Math.max(28, (width * height) / 9000)) * density);
      flakes = Array.from({ length: target }, () => spawn(true));
      if (still) draw();
    };

    const tick = (now: number) => {
      frame = window.requestAnimationFrame(tick);
      // Clamped so a tab coming back from the background doesn't dump the
      // whole sky in one frame.
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      time += dt;
      // A slow gust that comes and goes, shared by every flake.
      const wind = Math.sin(time * 0.23) * 12 + Math.sin(time * 0.071) * 8;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.x += (Math.sin(f.phase + time * f.spin) * f.sway + wind * (f.r / 3)) * dt;
        if (f.y > height + 10) {
          flakes[i] = spawn(false);
          continue;
        }
        if (f.x < -10) f.x += width + 20;
        else if (f.x > width + 10) f.x -= width + 20;
      }
      draw();
    };

    const start = () => {
      if (still || frame || !visible || document.hidden) return;
      last = performance.now();
      frame = window.requestAnimationFrame(tick);
    };
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    resize();
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    onScreen.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      sizes.disconnect();
      onScreen.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}

/** Frost creeping in from the top edge, like the ice on the winter packs. */
export function FrostEdge({ className }: { className?: string }) {
  return <div aria-hidden className={cn("frost-edge pointer-events-none absolute inset-x-0 top-0", className)} />;
}

/** The snowflake in "✻ WINTER EDITION" on the catalogue pages. */
export function Flake({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("h-[1em] w-[1em]", className)} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7" />
      <path d="m9.5 3.8 2.5 2.4 2.5-2.4M9.5 20.2l2.5-2.4 2.5 2.4M3.6 10.2l3.3-.9-.8-3.4M20.4 13.8l-3.3.9.8 3.4M3.6 13.8l3.3.9-.8 3.4M20.4 10.2l-3.3-.9.8-3.4" />
    </svg>
  );
}

/** "✻ Winter Edition", the badge printed above the line on the catalogue. */
export function WinterBadge({ className }: { className?: string }) {
  return (
    <span className={cn("tag tag-winter", className)}>
      <Flake className="text-ice" />
      Winter Edition
    </span>
  );
}
