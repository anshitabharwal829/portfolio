"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { certificationDetails } from "@/data/profile";
import { cn } from "@/lib/cn";

const tracks = ["All", ...Array.from(new Set(certificationDetails.map((c) => c.track)))];
const mark = (issuer: string, label: string) => (issuer || label).replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();

/** Certification tiles with a track filter. Monograms stand in for logos so no trademarks are bundled. */
export function CertWall() {
  const [track, setTrack] = useState("All");
  const reduced = useReducedMotion();
  const list = certificationDetails.filter((c) => track === "All" || c.track === track);

  return (
    <div>
      <div role="group" aria-label="Filter certifications by track" className="mb-5 flex flex-wrap gap-2">
        {tracks.map((t) => (
          <button key={t} aria-pressed={track === t} onClick={() => setTrack(t)}
            className={cn("t-label min-h-9 rounded-full border px-3 transition-colors", track === t ? "border-fg text-fg" : "border-line hover:border-dim")}>
            {t}{t === "All" && ` ${certificationDetails.length}`}
          </button>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((c) => (
            <motion.li key={c.label} layout={!reduced} initial={reduced ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}
              className="group flex min-h-32 flex-col justify-between gap-4 bg-ink p-4 transition-colors hover:bg-ink-2">
              <span aria-hidden className="t-label grid size-9 place-items-center rounded-sm border border-line text-signal transition-colors group-hover:border-signal">{mark(c.issuer, c.label)}</span>
              <div>
                <p className="text-sm leading-snug">{c.label}</p>
                <p className="t-label mt-1.5">{c.track}</p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
