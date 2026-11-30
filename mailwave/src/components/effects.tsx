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
 * Animated hero background: layered sine waves of light that flow across the
 * screen, with small "message" sparks riding the brightest wave.
 * Renders a single static frame when the user prefers reduced motion and
 * pauses while off-screen.
 */
export function WaveField({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const css = getComputedStyle(document.documentElement);
    const neon = css.getPropertyValue("--neon").trim() || "#ff3df2";
    const second = css.getPropertyValue("--wave-2").trim() || "#8b5cff";
    const reduced = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Each wave is the sum of two sines; tweak these to change the mood.
    const waves = [
      { color: neon, amp: 0.11, freq: 1.6, speed: 0.00042, phase: 0, y: 0.62, width: 2.2, alpha: 0.95 },
      { color: second, amp: 0.09, freq: 2.1, speed: -0.00031, phase: 1.7, y: 0.66, width: 1.6, alpha: 0.75 },
      { color: neon, amp: 0.07, freq: 2.8, speed: 0.00055, phase: 3.1, y: 0.7, width: 1.2, alpha: 0.45 },
      { color: second, amp: 0.13, freq: 1.1, speed: 0.00022, phase: 4.4, y: 0.58, width: 1, alpha: 0.35 },
      { color: "#ffffff", amp: 0.05, freq: 3.4, speed: -0.0006, phase: 2.2, y: 0.68, width: 0.8, alpha: 0.18 },
    ];
    const sparks = Array.from({ length: 6 }, (_, i) => ({ offset: i / 6, speed: 0.00005 + Math.random() * 0.00004 }));

    function waveY(wave: (typeof waves)[number], x: number, t: number) {
      const u = x / w;
      const a = wave.amp * h;
      return (
        wave.y * h +
        Math.sin(u * Math.PI * 2 * wave.freq + wave.phase + t * wave.speed * 6) * a +
        Math.sin(u * Math.PI * 2 * (wave.freq * 0.5) - t * wave.speed * 3) * a * 0.45
      );
    }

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
      ctx!.globalCompositeOperation = "lighter";
      const step = Math.max(4, w / 160);

      for (const wave of waves) {
        // Fade each wave out toward the left and right edges.
        const grad = ctx!.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.2, wave.color);
        grad.addColorStop(0.8, wave.color);
        grad.addColorStop(1, "transparent");
        ctx!.strokeStyle = grad;
        ctx!.beginPath();
        for (let x = 0; x <= w + step; x += step) {
          const y = waveY(wave, x, t);
          if (x === 0) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        // Wide, faint stroke for glow, then the crisp line on top.
        ctx!.globalAlpha = wave.alpha * 0.12 * intensity;
        ctx!.lineWidth = wave.width * 9;
        ctx!.stroke();
        ctx!.globalAlpha = wave.alpha * intensity;
        ctx!.lineWidth = wave.width;
        ctx!.stroke();
      }

      // Sparks travelling along the main wave, like emails going out.
      const main = waves[0];
      for (const s of sparks) {
        const p = (s.offset + (reduced ? 0 : t * s.speed)) % 1;
        const x = w * (0.1 + p * 0.8);
        const y = waveY(main, x, t);
        const fade = Math.sin(p * Math.PI);
        ctx!.globalAlpha = fade * 0.25 * intensity;
        ctx!.fillStyle = main.color;
        ctx!.beginPath();
        ctx!.arc(x, y, 9, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.globalAlpha = fade * intensity;
        ctx!.fillStyle = "#ffffff";
        ctx!.beginPath();
        ctx!.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx!.fill();
      }

      ctx!.globalAlpha = 1;
      ctx!.globalCompositeOperation = "source-over";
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
  }, [intensity]);

  return <canvas ref={ref} aria-hidden="true" className={cn("h-full w-full", className)} />;
}
