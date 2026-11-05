"use client";
import { useId, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Info, RotateCcw } from "lucide-react";
import { fields, presets, type Conditions } from "@/data/crops";
import { hintsFor, scoreCrops } from "@/lib/crop-advisor";
import { cn } from "@/lib/cn";

const start = presets[0].values;

export function CropAdvisor() {
  const [c, setC] = useState<Conditions>(start);
  const reduced = useReducedMotion();
  const uid = useId();
  const recs = useMemo(() => scoreCrops(c), [c]);
  const hints = useMemo(() => hintsFor(c, recs[0].profile), [c, recs]);
  const set = (key: keyof Conditions, v: number) => setC((p) => ({ ...p, [key]: v }));

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <form onSubmit={(e) => e.preventDefault()} aria-label="Soil and climate conditions" className="space-y-8">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Example conditions">
          <span className="t-label mr-2">Try</span>
          {presets.map((p) => (
            <button key={p.label} type="button" onClick={() => setC(p.values)} className="t-label min-h-11 rounded-full border border-line px-4 transition-colors hover:border-dim hover:text-fg">{p.label}</button>
          ))}
          <button type="button" onClick={() => setC(start)} aria-label="Reset to defaults" className="grid size-11 place-items-center rounded-full border border-line text-dim transition-colors hover:border-dim hover:text-fg"><RotateCcw size={14} aria-hidden /></button>
        </div>

        <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {fields.map((f) => {
            const id = `${uid}-${f.key}`;
            return (
              <div key={f.key}>
                <div className="flex items-baseline justify-between">
                  <label htmlFor={id} className="t-label">{f.label}</label>
                  <span className="tabular-nums text-sm"><output htmlFor={id}>{Number.isInteger(f.step) ? c[f.key] : c[f.key].toFixed(1)}</output><span className="ml-1 text-faint">{f.unit}</span></span>
                </div>
                <input id={id} type="range" min={f.min} max={f.max} step={f.step} value={c[f.key]} onChange={(e) => set(f.key, +e.target.value)}
                  className="mt-3 h-11 w-full cursor-pointer accent-[var(--signal)]" />
              </div>
            );
          })}
        </div>
      </form>

      <aside aria-live="polite" className="lg:sticky lg:top-28 lg:self-start">
        <p className="t-label mb-4">Top matches</p>
        <ol className="space-y-5">
          {recs.map((r, i) => (
            <li key={r.name}>
              <div className="flex items-baseline justify-between">
                <span className={cn("tracking-tight", i === 0 ? "text-3xl font-semibold" : "text-lg text-dim")}>{r.name}</span>
                <span className="tabular-nums text-sm text-dim">{Math.round(r.share * 100)}%</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-3">
                <motion.div className="h-full rounded-full" style={{ background: i === 0 ? "var(--signal)" : "var(--data)" }}
                  initial={false} animate={{ width: `${Math.max(2, Math.round(r.share * 100))}%` }} transition={reduced ? { duration: 0 } : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }} />
              </div>
            </li>
          ))}
        </ol>

        <p className="t-label mb-3 mt-10">Fertilizer hints for {recs[0].name.toLowerCase()}</p>
        <ul className="space-y-3 text-sm">
          {hints.map((h) => (
            <li key={h.text} className="flex gap-3">
              <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full" style={{ background: h.tone === "add" ? "var(--signal)" : h.tone === "reduce" ? "var(--d-cloud)" : "var(--data)" }} />
              <span className="text-dim">{h.text}</span>
            </li>
          ))}
        </ul>

        <p className="mt-10 flex gap-3 rounded-sm border border-line p-4 text-xs leading-relaxed text-dim">
          <Info size={14} className="mt-0.5 shrink-0" aria-hidden />
          Illustrative demo. It compares your inputs with rounded reference profiles in the browser; it is not the trained model from the project and not agronomic advice.
        </p>
      </aside>
    </div>
  );
}
