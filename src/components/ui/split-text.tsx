"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";

interface Props {
  text: string;
  as?: ElementType;
  className?: string;
  /** When false the text waits hidden (e.g. until the intro ends). */
  play?: boolean;
  delay?: number;
  stagger?: number;
}

/**
 * Word-level masked reveal. The real text lives in an sr-only span so assistive
 * tech reads one phrase; the animated spans are aria-hidden.
 */
export function SplitText({ text, as: Tag = "span", className, play = true, delay = 0, stagger = 0.06 }: Props) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span className="inline-block will-change-transform"
            initial={reduced ? false : { y: "110%" }}
            animate={play || reduced ? { y: 0 } : { y: "110%" }}
            transition={{ duration: 0.9, delay: delay + i * stagger, ease: [0.16, 1, 0.3, 1] }}>
            {w}{i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
