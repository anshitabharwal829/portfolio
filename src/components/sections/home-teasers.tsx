import Link from "next/link";
import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { achievements, certifications, education, experience, philosophy, profile, training } from "@/data/profile";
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
    <section id="philosophy" aria-label="About" className="px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="01">About</SectionLabel>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <p className="text-xl leading-relaxed tracking-tight md:text-3xl">{profile.about}</p>
          <ol className="divide-y divide-line border-y border-line">
            {philosophy.map((p) => (
              <li key={p.id} className="py-5">
                <p className="t-label text-signal">{p.kicker}</p>
                <p className="mt-2 text-lg font-medium tracking-tight">{p.to}</p>
              </li>
            ))}
          </ol>
        </div>
        <ul aria-label="At a glance" className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-4">
          {profile.stats.map((s) => (
            <li key={s.label} className="bg-ink p-6 md:p-8">
              <p className="text-4xl font-semibold tracking-tighter text-signal md:text-5xl">{s.value}</p>
              <p className="t-label mt-3">{s.label}</p>
            </li>
          ))}
        </ul>
        <More href="/about">More about me</More>
      </div>
    </section>
  );
}

export function ExperienceTeaser() {
  const job = experience[0];
  return (
    <section id="experience" aria-label="Experience" className="px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="02">Experience</SectionLabel>
        <div className="mt-10 grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
          <div>
            <p className="t-label text-signal">{job.period}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">{job.role}</h2>
            <p className="mt-1 text-dim">{job.org}</p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
            {job.points.map((pt, i) => (
              <li key={pt.title} className="flex flex-col gap-3 bg-ink p-6 transition-colors hover:bg-ink-2">
                <span aria-hidden className="t-label text-faint">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-lg font-medium tracking-tight">{pt.title}</h3>
                <p className="text-sm text-dim">{pt.stack}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6">
          <span className="t-label text-signal">Also</span>
          {experience.slice(1).map((j) => <span key={j.id} className="text-sm text-dim">{j.role}, {j.org}</span>)}
          {training.map((t) => <span key={t.name} className="text-sm text-dim">{t.name}, {t.org}</span>)}
        </div>
        <More href="/experience">Full experience and training</More>
      </div>
    </section>
  );
}

export function SkillsTeaser() {
  return (
    <section id="skills" aria-label="Skills" className="px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="04">Skills</SectionLabel>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3" aria-label="Skill domains">
          {domains.map((d) => {
            const list = techs.filter((t) => t.domain === d.id);
            return (
              <li key={d.id} className="bg-ink p-6 md:p-8">
                <p className="t-label flex items-center gap-2"><span className="size-1.5 rounded-full" style={{ background: d.color }} />{d.label}<span className="ml-auto text-faint">{list.length}</span></p>
                <p className="mt-4 leading-relaxed text-fg">{list.map((t) => t.name).join(" · ")}</p>
              </li>
            );
          })}
        </ul>
        <More href="/skills">Explore the stack map</More>
      </div>
    </section>
  );
}

export function CredentialsTeaser() {
  return (
    <section id="credentials" aria-label="Credentials" className="px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="05">Credentials</SectionLabel>
        <div className="mt-10 grid gap-12 lg:grid-cols-3">
          <div>
            <h2 className="t-label mb-5 flex items-center gap-2"><GraduationCap size={14} aria-hidden /> Education</h2>
            <ol className="space-y-5 border-l border-line pl-5">
              {education.map((e) => (
                <li key={e.name}>
                  <p className="t-label text-signal">{e.period}</p>
                  <p className="mt-1 font-medium">{e.name}{e.note && <span className="ml-2 text-dim">· {e.note}</span>}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="t-label mb-5">Certifications</h2>
            <ul className="flex flex-wrap gap-2">
              {certifications.map((c) => <li key={c} className="rounded-sm border border-line px-3 py-1.5 text-sm text-dim">{c}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="t-label mb-5 flex items-center gap-2"><Award size={14} aria-hidden /> Achievements</h2>
            <ul className="space-y-3">
              {achievements.map((a) => (
                <li key={a.text} className="flex items-center gap-5 rounded-sm border border-line p-4">
                  <span className="text-2xl font-semibold tracking-tighter text-signal">{a.place}</span>
                  <span className="text-sm text-dim">{a.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <More href="/about">Journey, certifications in full</More>
      </div>
    </section>
  );
}

export function ContactTeaser() {
  return (
    <section id="contact" aria-label="Contact" className="px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="06">Contact</SectionLabel>
        <h2 className="t-title mt-8 max-w-[18ch]">Have something interesting to build?</h2>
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
