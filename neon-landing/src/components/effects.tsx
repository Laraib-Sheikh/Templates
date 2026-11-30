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
 * Animated hero background: drifting particles over a receding neon grid.
 * Renders a single static frame when the user prefers reduced motion.
 */
export function NeonField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const neon = getComputedStyle(document.documentElement).getPropertyValue("--neon").trim() || "#c6ff3d";
    const reduced = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type P = { x: number; y: number; z: number; vx: number; vy: number };
    let particles: P[] = [];

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(140, (w * h) / 9000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random(),
        vx: (Math.random() - 0.5) * 0.15,
        vy: -0.05 - Math.random() * 0.25,
      }));
    }

    function drawGrid(t: number) {
      const horizon = h * 0.62;
      ctx!.save();
      ctx!.strokeStyle = neon;
      ctx!.lineWidth = 1;
      // Horizontal lines scroll toward the viewer.
      const offset = reduced ? 0 : (t * 0.00025) % 1;
      for (let i = 0; i < 14; i++) {
        const p = (i + offset) / 14;
        const y = horizon + Math.pow(p, 2.2) * (h - horizon);
        ctx!.globalAlpha = 0.04 + p * 0.22;
        ctx!.beginPath();
        ctx!.moveTo(0, y);
        ctx!.lineTo(w, y);
        ctx!.stroke();
      }
      // Vertical lines converge at the vanishing point.
      const cx = w / 2;
      for (let i = -14; i <= 14; i++) {
        ctx!.globalAlpha = 0.1;
        ctx!.beginPath();
        ctx!.moveTo(cx + i * 12, horizon);
        ctx!.lineTo(cx + i * (w / 9), h);
        ctx!.stroke();
      }
      ctx!.restore();
      // Fade the grid into the horizon.
      const fade = ctx!.createLinearGradient(0, horizon - 40, 0, horizon + 120);
      fade.addColorStop(0, "rgba(6,7,8,1)");
      fade.addColorStop(1, "rgba(6,7,8,0)");
      ctx!.fillStyle = fade;
      ctx!.fillRect(0, horizon - 40, w, 160);
    }

    function frame(t: number) {
      ctx!.clearRect(0, 0, w, h);
      drawGrid(t);
      for (const p of particles) {
        if (!reduced) {
          p.x += p.vx * (0.5 + p.z);
          p.y += p.vy * (0.5 + p.z);
          if (p.y < -4) {
            p.y = h + 4;
            p.x = Math.random() * w;
          }
          if (p.x < -4) p.x = w + 4;
          if (p.x > w + 4) p.x = -4;
        }
        const r = 0.4 + p.z * 1.4;
        ctx!.globalAlpha = 0.15 + p.z * 0.6;
        ctx!.fillStyle = p.z > 0.85 ? neon : "#ffffff";
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;
      if (!reduced && visible) raf = requestAnimationFrame(frame);
    }

    resize();
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) frame(0);
    });
    ro.observe(canvas);

    // Pause the animation while the hero is off-screen to save battery.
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
