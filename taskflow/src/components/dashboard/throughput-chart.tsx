type Week = { week: string; created: number; completed: number };

/**
 * Grouped bar chart (created vs completed tasks per week) in plain HTML/CSS.
 * Bars use the `--brand` and `--accent` tokens, so they follow light/dark mode.
 * A visually hidden table carries the same numbers for screen readers.
 */
export function ThroughputChart({ data }: { data: Week[] }) {
  const max = Math.ceil(Math.max(...data.flatMap((d) => [d.created, d.completed])) / 20) * 20;
  const ticks = [1, 0.75, 0.5, 0.25, 0].map((t) => Math.round(t * max));

  return (
    <figure>
      <div className="flex gap-3" aria-hidden="true">
        <div className="relative h-50 w-7 shrink-0 text-right text-[11px] text-muted-foreground tabular-nums">
          {ticks.map((t, i) => (
            <span
              key={t}
              className="absolute right-0 -translate-y-1/2 leading-none"
              style={{ top: `${(i / (ticks.length - 1)) * 100}%` }}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="relative flex-1">
          <div className="absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between">
            {ticks.map((t) => (
              <span key={t} className="border-t border-dashed border-border first:border-solid last:border-solid" />
            ))}
          </div>
          <div className="relative flex h-56 items-end gap-1 sm:gap-3">
            {data.map((d) => (
              <div key={d.week} className="flex h-full flex-1 flex-col items-center">
                <div className="flex w-full flex-1 items-end justify-center gap-0.5 sm:gap-1">
                  <span
                    className="w-full max-w-4 rounded-t-md bg-accent/70"
                    style={{ height: `${(d.created / max) * 100}%` }}
                    title={`${d.created} created`}
                  />
                  <span
                    className="w-full max-w-4 rounded-t-md bg-brand"
                    style={{ height: `${(d.completed / max) * 100}%` }}
                    title={`${d.completed} completed`}
                  />
                </div>
                <span className="mt-2 h-4 truncate text-[10px] text-muted-foreground sm:text-[11px]">
                  {d.week}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-brand" aria-hidden="true" /> Completed
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-accent/70" aria-hidden="true" /> Created
        </span>
      </figcaption>
      <table className="sr-only">
        <caption>Tasks created and completed per week</caption>
        <thead>
          <tr>
            <th scope="col">Week of</th>
            <th scope="col">Created</th>
            <th scope="col">Completed</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.week}>
              <th scope="row">{d.week}</th>
              <td>{d.created}</td>
              <td>{d.completed}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
