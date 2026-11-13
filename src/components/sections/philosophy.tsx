"use client";
import { motion, useReducedMotion } from "framer-motion";
import { philosophy, profile } from "@/data/profile";
import { SectionLabel } from "@/components/ui/section-label";
import { StatCounter } from "@/components/ui/stat-counter";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Normal-flow list (no scroll pinning): the page scrolls at its natural pace and
 * each statement fades in once as it enters the viewport. The "from" line sits
 * above the resolved "to" line so both are always readable, never overlapping.
 */
export function Philosophy() {
  const reduced = useReducedMotion();
  const maxStat = Math.max(...profile.stats.map((s) => Number(s.value)));

  return (
    <section id="philosophy" aria-label="Engineering philosophy" className="px-6 pb-20 pt-36 md:px-10 md:pb-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="01">About</SectionLabel>
        <h1 className="t-title mt-8 max-w-[18ch]">How I think and work.</h1>
        <p className="mt-10 max-w-3xl text-xl leading-relaxed tracking-tight md:text-3xl">{profile.about}</p>
        <ul aria-label="At a glance" className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-4">
          {profile.stats.map((s) => (
            <StatCounter key={s.label} value={Number(s.value)} label={s.label} fraction={Number(s.value) / maxStat} />
          ))}
        </ul>
      </div>
      <ol className="mx-auto mt-16 max-w-6xl divide-y divide-line border-y border-line md:mt-24">
        {philosophy.map((p) => (
          <li key={p.id} className="grid gap-6 py-14 md:grid-cols-[14rem_1fr] md:gap-12 md:py-20">
            <motion.p
              className="t-label text-signal md:pt-3"
              initial={reduced ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.6, ease }}
            >
              {p.kicker}
            </motion.p>

            <div>
              <motion.h2
                className="t-title max-w-[20ch]"
                initial={reduced ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.8, ease }}
              >
                <span className="mb-3 block text-[0.45em] font-normal leading-tight tracking-normal text-faint line-through decoration-line decoration-1">
                  {p.from}
                </span>
                <span className="block">{p.to}</span>
              </motion.h2>

              <motion.p
                className="mt-8 max-w-xl text-base leading-relaxed text-dim md:text-lg"
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.8, delay: 0.15, ease }}
              >
                {p.body}
              </motion.p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
