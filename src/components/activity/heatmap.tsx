import type { Heatmap } from "@/lib/github";

const level = (n: number) => (n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 7 ? 3 : 4);
const mix = ["transparent", "18%", "40%", "68%", "100%"];

/** Server-rendered commit heatmap (CSS grid, no JS). Colors come from theme tokens, so it follows light/dark. */
export function CommitHeatmap({ data }: { data: Heatmap }) {
  return (
    <figure>
      <div className="overflow-x-auto pb-2" tabIndex={0} role="group" aria-label="Commit heatmap, scrolls horizontally">
        <div className="grid w-max grid-flow-col gap-[3px]" style={{ gridTemplateRows: "repeat(7, 12px)" }}>
          {data.weeks.map((w, wi) =>
            w.map((d, di) => {
              const l = level(d.count);
              return (
                <span key={d.date} title={`${d.count} commit${d.count === 1 ? "" : "s"} on ${d.date}`}
                  className="size-3 rounded-[2px] border border-line"
                  style={{ gridColumn: wi + 1, gridRow: di + 1, background: l ? `color-mix(in srgb, var(--signal) ${mix[l]}, transparent)` : undefined }} />
              );
            }),
          )}
        </div>
      </div>
      <figcaption className="t-label mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        <span>{data.total} commits · last 52 weeks · {data.repos} most recent repos</span>
        <span className="flex items-center gap-1.5" aria-hidden>
          Less {[0, 1, 2, 3, 4].map((l) => <span key={l} className="size-3 rounded-[2px] border border-line" style={{ background: l ? `color-mix(in srgb, var(--signal) ${mix[l]}, transparent)` : undefined }} />)} More
        </span>
      </figcaption>
    </figure>
  );
}
