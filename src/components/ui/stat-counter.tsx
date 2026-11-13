"use client";
import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

const R = 26;

/** Counts up from 0 when scrolled into view, with a thin ring that draws behind the number. */
export function StatCounter({ value, label, fraction }: { value: number; label: string; fraction: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const n = useMotionValue(reduced ? value : 0);
  const text = useTransform(n, (v) => String(Math.round(v)));

  useEffect(() => {
    if (!inView || reduced) return;
    const c = animate(n, value, { duration: 1.4, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [inView, reduced, n, value]);

  return (
    <li ref={ref} className="flex items-center gap-5 bg-ink p-6">
      <svg aria-hidden viewBox="0 0 64 64" className="size-16 shrink-0 -rotate-90">
        <circle cx="32" cy="32" r={R} fill="none" stroke="var(--line)" strokeWidth="1.5" />
        <motion.circle cx="32" cy="32" r={R} fill="none" stroke="var(--signal)" strokeWidth="2" strokeLinecap="round"
          initial={{ pathLength: reduced ? fraction : 0 }} animate={{ pathLength: inView ? fraction : 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }} />
      </svg>
      <div>
        <p className="t-title text-signal"><motion.span>{text}</motion.span></p>
        <p className="t-label mt-1">{label}</p>
      </div>
    </li>
  );
}
