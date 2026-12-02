"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { profile } from "@/data/profile";
import { useReady } from "@/components/providers/ready";
import { SplitText } from "@/components/ui/split-text";
import { HeroVisual } from "@/components/three/hero-visual";

export function Hero() {
  const { ready } = useReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Depth parallax: visual drifts slower than text, both fade on exit.
  const visualY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const fade = useTransform(scrollYProgress, [0.3, 1], [1, 0]);
  // Low-contrast glow that follows the pointer (off under reduced motion).
  const reduced = useReducedMotion();
  const mx = useMotionValue(50), my = useMotionValue(60);
  const glow = useMotionTemplate`radial-gradient(520px circle at ${mx}% ${my}%, rgb(var(--signal-rgb) / 0.07), transparent 70%)`;

  return (
    <section id="hero" ref={ref} aria-label="Introduction" className="relative flex min-h-svh items-end overflow-hidden px-6 pb-28 pt-28 md:px-10 md:pb-36"
      onPointerMove={reduced ? undefined : (e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set(((e.clientX - r.left) / r.width) * 100); my.set(((e.clientY - r.top) / r.height) * 100); }}>
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      <motion.div style={{ y: visualY, opacity: fade }} className="absolute inset-0"><HeroVisual /></motion.div>
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 100%, var(--ink) 15%, transparent 70%)" }} />

      <motion.div style={{ y: textY, opacity: fade }} className="relative w-full">
        <p className="t-label mb-6 flex flex-wrap items-center gap-x-3 gap-y-3">
          <span className="size-1.5 rounded-full bg-signal" /> {profile.role}
          {profile.availability.open && (
            <Link href="/contact" className="ml-1 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-fg transition-colors hover:border-dim">
              <span className="relative flex size-1.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-data opacity-75" /><span className="relative inline-flex size-1.5 rounded-full bg-data" /></span>
              {profile.availability.label}
            </Link>
          )}
        </p>
        <h1 className="t-display max-w-[16ch] uppercase">
          {profile.headline.map((line, i) => (
            <SplitText key={i} as="span" text={line} play={ready} delay={0.1 + i * 0.25} className="block" />
          ))}
        </h1>
        <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.2, duration: 0.8 }}
            className="max-w-md text-base leading-relaxed text-dim md:text-lg">{profile.summary}</motion.p>
          <div className="flex flex-col gap-6 md:items-end">
            <p className="t-label hidden md:block">Press <kbd className="rounded-sm border border-line px-1.5 py-0.5">⌘ K</kbd> or <kbd className="rounded-sm border border-line px-1.5 py-0.5">Ctrl K</kbd> to navigate</p>
            <ScrollCue show={ready} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/** Distinctive scroll indicator: a signal pulse travelling down a hairline. */
function ScrollCue({ show }: { show: boolean }) {
  return (
    <motion.a href="#philosophy" aria-label="Scroll to about" initial={{ opacity: 0 }} animate={{ opacity: show ? 1 : 0 }} transition={{ delay: 1.5 }}
      className="group flex items-center gap-4 self-start md:self-auto">
      <span className="t-label transition-colors group-hover:text-fg">Scroll</span>
      <span className="relative h-14 w-px overflow-hidden bg-line">
        <span className="absolute inset-0 bg-gradient-to-b from-transparent via-signal to-transparent" style={{ animation: "scan 1.8s var(--ease-io) infinite" }} />
      </span>
    </motion.a>
  );
}
