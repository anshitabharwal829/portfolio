"use client";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { experience, training } from "@/data/profile";
import { SectionLabel } from "@/components/ui/section-label";
import { focusTech, techIdFor } from "@/lib/focus-tech";

const ease = [0.16, 1, 0.3, 1] as const;

function useFade() {
  const reduced = useReducedMotion();
  return (delay = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 0.8, delay, ease },
  }) as const;
}

/** A tech chip. When the Skills graph has a matching node it opens the Skills page with that node selected. */
function TechTag({ label }: { label: string }) {
  const router = useRouter();
  const id = techIdFor(label);
  const base = "t-label rounded-sm border border-line px-2.5 py-1";
  if (!id) return <span className={`${base} text-dim`}>{label}</span>;
  return (
    <button onClick={() => focusTech(id, router.push)} title={`Show ${label} in the skills graph`}
      className={`${base} min-h-8 text-data transition-colors hover:border-signal hover:text-fg`}>{label}</button>
  );
}

function Role({ job }: { job: (typeof experience)[number] }) {
  const fade = useFade();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const current = /present/i.test(job.period);

  return (
    <article className="grid gap-8 md:grid-cols-[14rem_1fr] md:gap-12">
      <motion.header {...fade()} className="md:sticky md:top-28 md:self-start">
        {job.period && <p className="t-label text-signal">{job.period}</p>}
        <h3 className="mt-2 text-xl font-semibold tracking-tight">{job.role}</h3>
        <p className="mt-1 text-sm text-dim">{job.org}</p>
      </motion.header>

      <ol ref={ref} className="relative space-y-10 pl-8">
        <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-line" />
        <motion.span aria-hidden style={{ scaleY: reduced ? 1 : draw }} className="absolute inset-y-0 left-0 w-px origin-top bg-signal" />
        {job.points.map((p, i) => (
          <motion.li key={p.title} {...fade(i * 0.08)} className="relative">
            <span aria-hidden className="absolute -left-[2.28rem] top-2 size-2">
              {current && i === 0 && <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-60" />}
              <span className="absolute inset-0 rounded-full bg-signal" />
            </span>
            <h4 className="text-lg font-medium tracking-tight md:text-xl">{p.title}</h4>
            <p className="mt-3 max-w-2xl leading-relaxed text-dim">{p.text}</p>
            {p.stack && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                {p.stack.split(" · ").map((t) => <li key={t}><TechTag label={t} /></li>)}
              </ul>
            )}
          </motion.li>
        ))}
      </ol>
    </article>
  );
}

export function Experience() {
  const fade = useFade();

  return (
    <section id="experience" aria-label="Experience" className="px-6 pb-20 pt-36 md:px-10 md:pb-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="02">Experience</SectionLabel>
        <h1 className="t-title mt-8 max-w-[18ch]">Shipping real products, since Nov 2025.</h1>

        <div className="mt-16 space-y-20">
          {experience.map((job) => <Role key={job.id} job={job} />)}
        </div>

        <motion.div {...fade()} className="mt-24 border-t border-line pt-12">
          <p className="t-label mb-8">Internships &amp; training</p>
          <ul className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
            {training.map((t, i) => (
              <li key={t.name} className="group flex gap-5 bg-ink p-6 transition-colors hover:bg-ink-2">
                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-sm border border-line text-signal transition-colors group-hover:border-signal">
                  <BadgeCheck size={16} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="font-medium">{t.name}</h4>
                    {t.duration && <span className="t-label shrink-0 text-signal">{t.duration}</span>}
                  </div>
                  <p className="text-sm text-dim">{t.org}</p>
                  <span aria-hidden className="t-label text-faint">{String(i + 1).padStart(2, "0")}</span>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
