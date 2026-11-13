import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experience, profile } from "@/data/profile";
import { domains, techs } from "@/data/skills";
import { SectionLabel } from "@/components/ui/section-label";
import { Magnetic } from "@/components/ui/magnetic";

/** Short "read more" link used by every teaser. Full content lives on the linked page. */
function More({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="group mt-10 inline-flex items-center gap-3 py-2 text-lg tracking-tight transition-colors hover:text-signal">
      {children} <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

export function AboutTeaser() {
  return (
    <section id="philosophy" aria-label="About" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="01">About</SectionLabel>
        <p className="mt-10 max-w-3xl text-xl leading-relaxed tracking-tight md:text-3xl">{profile.summary}</p>
        <ul aria-label="At a glance" className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-4">
          {profile.stats.map((s) => (
            <li key={s.label} className="bg-ink p-6">
              <p className="text-3xl font-semibold tracking-tighter text-signal">{s.value}</p>
              <p className="t-label mt-2">{s.label}</p>
            </li>
          ))}
        </ul>
        <More href="/about">More about me</More>
      </div>
    </section>
  );
}

export function ExperienceTeaser() {
  return (
    <section id="experience" aria-label="Experience" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="02">Experience</SectionLabel>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {experience.map((j) => (
            <li key={j.id} className="grid gap-2 py-6 md:grid-cols-[14rem_1fr] md:gap-12">
              <p className="t-label text-signal">{j.period || "—"}</p>
              <div>
                <p className="text-lg font-medium tracking-tight">{j.role}</p>
                <p className="text-sm text-dim">{j.org}</p>
              </div>
            </li>
          ))}
        </ul>
        <More href="/experience">Full experience and training</More>
      </div>
    </section>
  );
}

export function SkillsTeaser() {
  return (
    <section id="skills" aria-label="Skills" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="04">Skills</SectionLabel>
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Skill domains">
          {domains.map((d) => (
            <li key={d.id} className="t-label rounded-full border border-line px-4 py-2">
              <span className="mr-2 inline-block size-1.5 rounded-full" style={{ background: d.color }} />
              {d.label} · {techs.filter((t) => t.domain === d.id).length}
            </li>
          ))}
        </ul>
        <More href="/skills">Explore the stack map</More>
      </div>
    </section>
  );
}

export function ContactTeaser() {
  return (
    <section id="contact" aria-label="Contact" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="05">Contact</SectionLabel>
        <p className="t-title mt-8 max-w-[18ch]">Have something interesting to build?</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 rounded-full bg-signal px-8 py-4 font-medium text-ink">
              Say hello <ArrowUpRight size={18} aria-hidden />
            </a>
          </Magnetic>
          <Link href="/contact" className="t-label py-3 transition-colors hover:text-fg">All contact details →</Link>
        </div>
      </div>
    </section>
  );
}
