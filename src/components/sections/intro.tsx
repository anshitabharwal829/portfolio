"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useReady } from "@/components/providers/ready";
import { profile } from "@/data/profile";

/**
 * ~2s boot sequence: counter → name → curtain lift.
 * Skippable (click / any key) and skipped under reduced motion.
 */
export function Intro() {
  const { setReady } = useReady();
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const finish = () => setOpen(false);
    if (reduced) { const t = setTimeout(finish, 0); return () => clearTimeout(t); }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1500);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(finish, 350);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("keydown", finish, { once: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("keydown", finish); };
  }, [reduced]);

  return (
    <AnimatePresence onExitComplete={() => setReady(true)}>
      {open && (
        <motion.div role="status" aria-label="Loading" onClick={() => setOpen(false)}
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-ink p-6 md:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}>
          <div className="t-label flex justify-between"><span>{profile.name}</span><span>Booting portfolio</span></div>
          <div className="overflow-hidden">
            <motion.p className="t-display" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
              {profile.name.split(" ")[0]}<span className="text-signal">.</span>
            </motion.p>
          </div>
          <div>
            <div className="mb-3 h-px w-full bg-line"><div className="h-px bg-signal" style={{ width: `${n}%` }} /></div>
            <div className="t-label flex justify-between"><span>Click or press any key to skip</span><span className="tabular-nums">{String(n).padStart(3, "0")}</span></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
