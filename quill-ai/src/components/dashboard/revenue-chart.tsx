"use client";

import { useId, useState } from "react";
import { formatCurrency } from "@/lib/utils";

type Point = { month: string; value: number };

const W = 640;
const H = 240;
const PAD = { top: 16, right: 12, bottom: 28, left: 48 };

function formatValue(value: number, unit: "currency" | "number") {
  return unit === "currency" ? formatCurrency(value) : value.toLocaleString("en-US");
}

/**
 * Dependency-free SVG area chart with a hover crosshair and tooltip.
 * Colors come from the `--brand` token, so it follows light/dark mode.
 */
export function RevenueChart({
  data,
  label = "Revenue",
  unit = "currency",
}: {
  data: Point[];
  label?: string;
  unit?: "currency" | "number";
}) {
  const prefix = unit === "currency" ? "$" : "";
  const [active, setActive] = useState<number | null>(null);
  const gradientId = useId();

  const max = Math.ceil(Math.max(...data.map((d) => d.value)) / 10000) * 10000;
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (i / (data.length - 1)) * innerW;
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH;

  const line = data.map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d.value)}`).join(" ");
  const area = `${line} L${x(data.length - 1)},${PAD.top + innerH} L${x(0)},${PAD.top + innerH} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max);

  function handleMove(e: React.PointerEvent<SVGRectElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    setActive(Math.max(0, Math.min(data.length - 1, Math.round(ratio * (data.length - 1)))));
  }

  const point = active !== null ? data[active] : null;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={`${label} by month, from ${formatValue(data[0].value, unit)} in ${data[0].month} to ${formatValue(data[data.length - 1].value, unit)} in ${data[data.length - 1].month}`}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.25" />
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
              {t === 0 ? `${prefix}0` : `${prefix}${t / 1000}k`}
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
          d={line}
          fill="none"
          stroke="var(--brand)"
          strokeWidth="2"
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
            <circle
              cx={x(active)}
              cy={y(point.value)}
              r="5"
              fill="var(--brand)"
              stroke="var(--card)"
              strokeWidth="2"
            />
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
          className="pointer-events-none absolute top-0 rounded-lg border border-border bg-card px-3 py-2 text-xs shadow-lg"
          style={{
            left: `${(x(active) / W) * 100}%`,
            transform: `translateX(${active > data.length / 2 ? "calc(-100% - 12px)" : "12px"})`,
          }}
        >
          <p className="text-muted-foreground">{point.month} 2026</p>
          <p className="mt-0.5 font-semibold text-foreground">{formatValue(point.value, unit)}</p>
        </div>
      )}
    </div>
  );
}
