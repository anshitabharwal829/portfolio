"use client";
import { motion, useReducedMotion } from "framer-motion";
import { experience, training } from "@/data/profile";
import { SectionLabel } from "@/components/ui/section-label";

const ease = [0.16, 1, 0.3, 1] as const;

export function Experience() {
  const reduced = useReducedMotion();
  const fade = (delay = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 0.8, delay, ease },
  }) as const;

  return (
    <section id="experience" aria-label="Experience" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="02">Experience</SectionLabel>
        <h2 className="t-title mt-8 max-w-[18ch]">Shipping real products, since Nov 2025.</h2>

        <div className="mt-16 space-y-20">
          {experience.map((job) => (
            <article key={job.id} className="grid gap-8 md:grid-cols-[14rem_1fr] md:gap-12">
              <motion.header {...fade()} className="md:sticky md:top-28 md:self-start">
                {job.period && <p className="t-label text-signal">{job.period}</p>}
                <h3 className="mt-2 text-xl font-semibold tracking-tight">{job.role}</h3>
                <p className="mt-1 text-sm text-dim">{job.org}</p>
              </motion.header>

              <ol className="relative space-y-10 border-l border-line pl-8">
                {job.points.map((p, i) => (
                  <motion.li key={p.title} {...fade(i * 0.08)} className="relative">
                    <span aria-hidden className="absolute -left-[2.3rem] top-2 size-2 rounded-full bg-signal" />
                    <h4 className="text-lg font-medium tracking-tight md:text-xl">{p.title}</h4>
                    {p.stack && <p className="t-label mt-1 text-data">{p.stack}</p>}
                    <p className="mt-3 max-w-2xl leading-relaxed text-dim">{p.text}</p>
                  </motion.li>
                ))}
              </ol>
            </article>
          ))}
        </div>

        <motion.div {...fade()} className="mt-24 border-t border-line pt-12">
          <p className="t-label mb-8">Internships &amp; training</p>
          <ul className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
            {training.map((t) => (
              <li key={t.name} className="flex flex-col gap-2 bg-ink p-6">
                <div className="flex items-start justify-between gap-4">
                  <h4 className="font-medium">{t.name}</h4>
                  {t.duration && <span className="t-label shrink-0 text-signal">{t.duration}</span>}
                </div>
                <p className="text-sm text-dim">{t.org}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
