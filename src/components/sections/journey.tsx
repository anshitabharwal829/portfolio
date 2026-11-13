"use client";
import { motion, useReducedMotion } from "framer-motion";
import { journey } from "@/data/profile";

/** Horizontal learning timeline. The rail draws on scroll-in and each milestone fades up in turn; scrolls sideways on small screens. */
export function Journey() {
  const reduced = useReducedMotion();
  return (
    <div className="mt-16 overflow-x-auto pb-2" tabIndex={0} role="group" aria-label="Learning journey, scrolls horizontally">
      <ol className="relative grid min-w-[44rem] grid-cols-5 gap-4 pt-8">
        <span aria-hidden className="absolute left-0 right-0 top-[0.95rem] h-px bg-line" />
        <motion.span aria-hidden className="absolute left-0 right-0 top-[0.95rem] h-px origin-left bg-signal"
          initial={reduced ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} />
        {journey.map((m, i) => (
          <motion.li key={m.year} className="relative"
            initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}>
            <span aria-hidden className="absolute -top-8 left-0 grid size-2 place-items-center rounded-full bg-signal ring-4 ring-ink" />
            <p className="t-label text-signal">{m.year}</p>
            <p className="mt-2 font-medium tracking-tight">{m.title}</p>
            <p className="mt-1 text-sm text-dim">{m.note}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
