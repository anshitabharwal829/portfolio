"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMedia } from "@/lib/use-media";

type Mode = "idle" | "link" | "node" | "text";

/**
 * Cursor intelligence: the ring reacts to what it approaches.
 *   link  → <a>/<button>       (ring grows, fills)
 *   node  → [data-cursor=node] (ring becomes a crosshair-sized target)
 *   text  → [data-cursor=text] (ring collapses to a caret)
 * Rendered only for fine pointers; touch devices never see it.
 */
export function Cursor() {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const [mode, setMode] = useState<Mode>("idle");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (!fine) return;
    document.body.classList.add("has-cursor");
    const move = (e: PointerEvent) => { x.set(e.clientX); y.set(e.clientY); };
    const over = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("a,button,input,[data-cursor]");
      if (!el) return setMode("idle");
      const d = el.dataset.cursor as Mode | undefined;
      setMode(d ?? (el.tagName === "INPUT" ? "text" : "link"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      document.body.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, [fine, x, y]);

  if (!fine) return null;
  const size = { idle: 28, link: 64, node: 44, text: 4 }[mode];
  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] print:hidden size-1.5 rounded-full bg-signal"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }} />
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] print:hidden rounded-full border border-signal/70"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: size, height: size, backgroundColor: mode === "link" ? "rgb(var(--signal-rgb) / 0.12)" : "rgb(var(--signal-rgb) / 0)", borderRadius: mode === "text" ? 2 : 999 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }} />
    </>
  );
}
