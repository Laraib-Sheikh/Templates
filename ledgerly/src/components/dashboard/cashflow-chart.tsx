"use client";

import { useId, useState } from "react";
import { formatCurrency } from "@/lib/utils";

type Point = { month: string; income: number; expenses: number };

const W = 640;
const H = 250;
const PAD = { top: 16, right: 12, bottom: 28, left: 48 };

/**
 * Dependency-free SVG cash-flow chart: income as a filled area (`--brand`),
 * expenses as a line (`--accent`). Hover or focus shows a tooltip; arrow keys step through months.
 */
export function CashflowChart({ data }: { data: Point[] }) {
  const [active, setActive] = useState<number | null>(null);
  const gradientId = useId();

  const max = Math.ceil(Math.max(...data.map((d) => d.income)) / 5000) * 5000;
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (i / (data.length - 1)) * innerW;
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH;

  const path = (key: "income" | "expenses") =>
    data.map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d[key])}`).join(" ");
  const incomeLine = path("income");
  const expenseLine = path("expenses");
  const area = `${incomeLine} L${x(data.length - 1)},${PAD.top + innerH} L${x(0)},${PAD.top + innerH} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max);

  function handleMove(e: React.PointerEvent<SVGRectElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    setActive(Math.max(0, Math.min(data.length - 1, Math.round(ratio * (data.length - 1)))));
  }

  function handleKey(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : -1;
    setActive((a) => Math.max(0, Math.min(data.length - 1, (a ?? (step > 0 ? -1 : data.length)) + step)));
  }

  const point = active !== null ? data[active] : null;

  return (
    <div
      className="relative rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      role="group"
      tabIndex={0}
      onKeyDown={handleKey}
      onBlur={() => setActive(null)}
      aria-label="Cash flow chart. Use the left and right arrow keys to read each month."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={`Income grew from ${formatCurrency(data[0].income)} in ${data[0].month} to ${formatCurrency(data[data.length - 1].income)} in ${data[data.length - 1].month}, while expenses stayed between ${formatCurrency(Math.min(...data.map((d) => d.expenses)))} and ${formatCurrency(Math.max(...data.map((d) => d.expenses)))}.`}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(t)}
              y2={y(t)}
              stroke="var(--border)"
              strokeDasharray={t === 0 ? undefined : "3 4"}
            />
            <text
              x={PAD.left - 10}
              y={y(t)}
              textAnchor="end"
              dominantBaseline="middle"
              className="fill-muted-foreground text-[11px]"
            >
              {t === 0 ? "$0" : `$${t / 1000}k`}
            </text>
          </g>
        ))}

        {data.map((d, i) => (
          <text
            key={d.month}
            x={x(i)}
            y={H - 8}
            textAnchor="middle"
            className="fill-muted-foreground text-[11px]"
          >
            {d.month}
          </text>
        ))}

        <path d={area} fill={`url(#${gradientId})`} />
        <path
          d={incomeLine}
          fill="none"
          stroke="var(--brand)"
          strokeWidth="2.25"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d={expenseLine}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeDasharray="5 4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {point && active !== null && (
          <g>
            <line
              x1={x(active)}
              x2={x(active)}
              y1={PAD.top}
              y2={PAD.top + innerH}
              stroke="var(--muted-foreground)"
              strokeOpacity="0.4"
            />
            <circle cx={x(active)} cy={y(point.income)} r="5" fill="var(--brand)" stroke="var(--card)" strokeWidth="2" />
            <circle cx={x(active)} cy={y(point.expenses)} r="4.5" fill="var(--accent)" stroke="var(--card)" strokeWidth="2" />
          </g>
        )}

        <rect
          x={PAD.left}
          y={PAD.top}
          width={innerW}
          height={innerH}
          fill="transparent"
          onPointerMove={handleMove}
          onPointerLeave={() => setActive(null)}
        />
      </svg>

      {point && active !== null && (
        <div
          className="pointer-events-none absolute top-0 min-w-36 rounded-md border border-border bg-card px-3 py-2 text-xs shadow-lg"
          style={{
            left: `${(x(active) / W) * 100}%`,
            transform: `translateX(${active > data.length / 2 ? "calc(-100% - 12px)" : "12px"})`,
          }}
          role="status"
        >
          <p className="font-medium text-muted-foreground">{point.month} 2026</p>
          <p className="mt-1 flex justify-between gap-4">
            <span>Income</span>
            <span className="font-semibold text-brand">{formatCurrency(point.income)}</span>
          </p>
          <p className="flex justify-between gap-4">
            <span>Expenses</span>
            <span className="font-semibold text-accent">{formatCurrency(point.expenses)}</span>
          </p>
          <p className="mt-1 flex justify-between gap-4 border-t border-border pt-1">
            <span>Profit</span>
            <span className="font-semibold">{formatCurrency(point.income - point.expenses)}</span>
          </p>
        </div>
      )}
    </div>
  );
}
