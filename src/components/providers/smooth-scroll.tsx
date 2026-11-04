"use client";
import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";

type ScrollTo = (target: string | number, opts?: { immediate?: boolean }) => void;
const Ctx = createContext<ScrollTo>(() => {});
export const useScrollTo = () => useContext(Ctx);

/** Lenis smooth scroll; disabled entirely under reduced-motion (native scroll + native anchors). */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;
    const l = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
    lenis.current = l;
    let raf = 0;
    const loop = (t: number) => { l.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); l.destroy(); lenis.current = null; };
  }, [reduced]);

  const scrollTo: ScrollTo = (target, opts) => {
    if (lenis.current) lenis.current.scrollTo(target, { immediate: opts?.immediate, offset: 0 });
    else if (typeof target === "number") window.scrollTo({ top: target });
    else document.querySelector(target)?.scrollIntoView();
  };

  return <Ctx.Provider value={scrollTo}>{children}</Ctx.Provider>;
}
