"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useMedia } from "@/lib/use-media";

// Three.js is only fetched on the client, after first paint.
const ParticleField = dynamic(() => import("./particle-field"), { ssr: false });

/** Wrapper: static fallback for reduced motion, pauses when scrolled away. */
export function HeroVisual() {
  const reduced = useReducedMotion();
  const mobile = useMedia("(max-width: 767px)");
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // Decorative WebGL scene: start on first pointer or key input (or after 5s), so it never competes with load or first input.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const evs = ["pointermove", "keydown"] as const;
    const arm = () => { setArmed(true); evs.forEach((e) => window.removeEventListener(e, arm)); window.clearTimeout(t); };
    const t = window.setTimeout(arm, 5000);
    evs.forEach((e) => window.addEventListener(e, arm, { once: true, passive: true }));
    return () => { window.clearTimeout(t); evs.forEach((e) => window.removeEventListener(e, arm)); };
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="absolute inset-0" aria-hidden>
      {reduced ? (
        <div className="absolute left-1/2 top-1/2 size-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line"
          style={{ background: "radial-gradient(circle, rgb(var(--signal-rgb) / .14), transparent 65%)" }} />
      ) : (
        armed && <ParticleField mobile={mobile} paused={!visible} />
      )}
    </div>
  );
}
