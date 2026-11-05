import type { Metadata } from "next";
import { Download } from "lucide-react";
import { achievements, certifications, education, experience, profile, training } from "@/data/profile";
import { projects } from "@/data/projects";
import { domains, techs } from "@/data/skills";
import { PrintButton } from "@/components/ui/print-button";

export const metadata: Metadata = {
  title: "Resume",
  description: "Print-friendly resume of Anshita Bharwal.",
  robots: { index: false }, // keeps phone number out of search results
};

/** Generated from the same data files as the rest of the site, so it can never drift from the portfolio. */
export default function ResumePage() {
  return (
    <main id="main" className="px-4 pb-24 pt-32 print:p-0 md:px-10">
      <div className="no-print mx-auto mb-8 flex max-w-[820px] flex-wrap items-center gap-3">
        <PrintButton />
        <a href={profile.links.resume} download className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-6 transition-colors hover:border-dim"><Download size={16} aria-hidden /> Download original PDF</a>
      </div>

      {/* The sheet is deliberately theme-independent: it always renders as black on white. */}
      <article className="mx-auto max-w-[820px] bg-white p-8 text-[13px] leading-relaxed text-neutral-900 shadow-xl print:max-w-none print:p-0 print:shadow-none md:p-12">
        <header className="border-b-2 border-indigo-900 pb-4">
          <h1 className="text-3xl font-bold uppercase tracking-widest text-indigo-950">{profile.name}</h1>
          <p className="mt-1 text-base text-neutral-600">{profile.role}</p>
          <p className="mt-3 text-neutral-700">{profile.location} · {profile.phone} · {profile.email} · github.com/{profile.githubUser}</p>
        </header>

        <Section title="Professional summary"><p>{profile.about}</p></Section>

        <Section title="Professional experience">
          {experience.map((job) => (
            <div key={job.id} className="mb-4 break-inside-avoid">
              <p className="flex justify-between gap-4 font-bold"><span>{job.role}</span><span className="font-normal italic text-neutral-500">{job.period}</span></p>
              <p className="font-semibold text-indigo-800">{job.org}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {job.points.map((p) => <li key={p.title}><strong>{p.title}{p.stack ? ` (${p.stack})` : ""}:</strong> {p.text}</li>)}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Selected projects">
          <ul className="list-disc space-y-1 pl-5">
            {projects.filter((p) => p.kind !== "work").map((p) => <li key={p.id}><strong>{p.name} ({p.stack.join(", ")}):</strong> {p.oneLiner}</li>)}
          </ul>
        </Section>

        <div className="grid gap-x-8 sm:grid-cols-2 print:grid-cols-2">
          <Section title="Technical skills">
            {domains.map((d) => (
              <p key={d.id} className="mb-1"><strong>{d.label}: </strong>{techs.filter((t) => t.domain === d.id).map((t) => t.name).join(", ")}</p>
            ))}
          </Section>
          <Section title="Education">
            {education.map((e) => (
              <p key={e.name} className="mb-2"><strong>{e.name}{e.note ? ` | ${e.note}` : ""}</strong><br />{e.org}<br /><em className="text-neutral-500">{e.period}</em></p>
            ))}
          </Section>
        </div>

        <Section title="Internships & training">
          <ul className="space-y-0.5">{training.map((t) => <li key={t.name}><strong>{t.name}</strong> | {t.org}{t.duration ? ` | ${t.duration}` : ""}</li>)}</ul>
        </Section>

        <div className="grid gap-x-8 sm:grid-cols-2 print:grid-cols-2">
          <Section title="Certifications"><ul className="list-disc pl-5">{certifications.map((c) => <li key={c}>{c}</li>)}</ul></Section>
          <Section title="Achievements"><ul className="list-disc pl-5">{achievements.map((a) => <li key={a.text}><strong>{a.place} place:</strong> {a.text}</li>)}</ul></Section>
        </div>
      </article>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="mb-2 border-b border-indigo-300 pb-1 text-xs font-bold uppercase tracking-[0.2em] text-indigo-900">{title}</h2>
      {children}
    </section>
  );
}
