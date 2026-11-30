"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fades and slides children in when they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
  /** Animate on page load with CSS only — use for content visible on first paint. */
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || immediate) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={cn(immediate ? "reveal-now" : "reveal", className)}
      style={immediate ? { animationDelay: `${delay}ms` } : { transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/** Animates a number from 0 to `value` when it scrolls into view. */
export function CountUp({
  value,
  decimals = 0,
  suffix = "",
  duration = 1600,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(value * eased);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      setDisplay(0);
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** A paragraph whose words light up one by one as the reader scrolls past. */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(1);
  const words = text.split(" ");

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top of the paragraph enters at 85% of the viewport, 1 when its bottom reaches 45%.
      const p = (vh * 0.85 - rect.top) / (rect.height + vh * 0.4);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const lit = Math.round(progress * words.length);

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className="transition-colors duration-300"
          style={{ color: i < lit ? "var(--text)" : "var(--faint)" }}
        >
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

/**
 * Animated hero background: a radar scope with a rotating sweep. Blips light up
 * when the beam passes over them and slowly fade; a few are red "alerts".
 * Renders a single static frame when the user prefers reduced motion and
 * pauses while off-screen.
 */
export function RadarField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const css = getComputedStyle(document.documentElement);
    const neon = css.getPropertyValue("--neon").trim() || "#3dfcff";
    const alert = css.getPropertyValue("--alert").trim() || "#ff3d5a";
    const reduced = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const TAU = Math.PI * 2;
    const period = 6000; // ms per full rotation
    const trail = 1.1; // radians of fading trail behind the beam

    // Blips in polar coordinates (radius 0..1 of the scope).
    type Blip = { a: number; r: number; alert: boolean; size: number };
    const blips: Blip[] = Array.from({ length: 26 }, (_, i) => ({
      a: Math.random() * TAU,
      r: 0.15 + Math.random() * 0.8,
      alert: i % 9 === 0,
      size: 1.4 + Math.random() * 1.6,
    }));

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function frame(t: number) {
      ctx!.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.48;
      // In reduced-motion mode the beam is frozen at a nice angle.
      const beam = reduced ? -Math.PI / 4 : ((t % period) / period) * TAU;

      // Rings, spokes and tick marks.
      ctx!.strokeStyle = neon;
      ctx!.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        ctx!.globalAlpha = i === 4 ? 0.35 : 0.13;
        ctx!.beginPath();
        ctx!.arc(cx, cy, (R * i) / 4, 0, TAU);
        ctx!.stroke();
      }
      ctx!.globalAlpha = 0.08;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU;
        ctx!.beginPath();
        ctx!.moveTo(cx, cy);
        ctx!.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        ctx!.stroke();
      }
      ctx!.globalAlpha = 0.4;
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * TAU;
        const len = i % 6 === 0 ? 10 : 4;
        ctx!.beginPath();
        ctx!.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        ctx!.lineTo(cx + Math.cos(a) * (R + len), cy + Math.sin(a) * (R + len));
        ctx!.stroke();
      }

      // Sweep trail: thin wedges with decreasing opacity.
      const slices = 40;
      ctx!.fillStyle = neon;
      for (let i = 0; i < slices; i++) {
        const a1 = beam - (i / slices) * trail;
        const a0 = beam - ((i + 1) / slices) * trail;
        ctx!.globalAlpha = 0.22 * Math.pow(1 - i / slices, 2);
        ctx!.beginPath();
        ctx!.moveTo(cx, cy);
        ctx!.arc(cx, cy, R, a0, a1);
        ctx!.closePath();
        ctx!.fill();
      }
      // Beam edge.
      ctx!.globalAlpha = 0.9;
      ctx!.lineWidth = 1.5;
      ctx!.beginPath();
      ctx!.moveTo(cx, cy);
      ctx!.lineTo(cx + Math.cos(beam) * R, cy + Math.sin(beam) * R);
      ctx!.stroke();

      // Blips: brightest right after the beam passes, then fade.
      for (const b of blips) {
        const since = (((beam - b.a) % TAU) + TAU) % TAU; // radians since beam passed
        const life = Math.max(0, 1 - since / (TAU * 0.85));
        if (life <= 0) continue;
        const x = cx + Math.cos(b.a) * b.r * R;
        const y = cy + Math.sin(b.a) * b.r * R;
        const color = b.alert ? alert : neon;
        ctx!.fillStyle = color;
        ctx!.globalAlpha = life * 0.25;
        ctx!.beginPath();
        ctx!.arc(x, y, b.size * 4, 0, TAU);
        ctx!.fill();
        ctx!.globalAlpha = life;
        ctx!.beginPath();
        ctx!.arc(x, y, b.size, 0, TAU);
        ctx!.fill();
        if (b.alert && life > 0.5) {
          ctx!.strokeStyle = alert;
          ctx!.globalAlpha = (life - 0.5) * 1.6;
          ctx!.lineWidth = 1;
          ctx!.beginPath();
          ctx!.arc(x, y, b.size * 4 + (1 - life) * 30, 0, TAU);
          ctx!.stroke();
          ctx!.strokeStyle = neon;
        }
      }

      // Center dot.
      ctx!.globalAlpha = 1;
      ctx!.fillStyle = neon;
      ctx!.beginPath();
      ctx!.arc(cx, cy, 3, 0, TAU);
      ctx!.fill();

      if (!reduced && visible) raf = requestAnimationFrame(frame);
    }

    resize();
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) frame(0);
    });
    ro.observe(canvas);

    // Pause the animation while the canvas is off-screen to save battery.
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduced) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={cn("h-full w-full", className)} />;
}
