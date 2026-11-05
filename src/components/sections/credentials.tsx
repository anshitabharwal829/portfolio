import { Award, GraduationCap } from "lucide-react";
import { achievements, certifications, education } from "@/data/profile";
import { SectionLabel } from "@/components/ui/section-label";

export function Credentials() {
  return (
    <section id="credentials" aria-label="Education and credentials" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="05">Credentials</SectionLabel>
        <h2 className="t-title mt-8 max-w-[18ch]">Education, certifications, wins.</h2>

        <div className="mt-16 grid gap-16 lg:grid-cols-3 lg:gap-12">
          <div>
            <h3 className="t-label mb-6 flex items-center gap-2"><GraduationCap size={14} aria-hidden /> Education</h3>
            <ol className="space-y-8 border-l border-line pl-6">
              {education.map((e) => (
                <li key={e.name}>
                  <p className="t-label text-signal">{e.period}</p>
                  <p className="mt-2 font-medium">{e.name}{e.note && <span className="ml-2 text-dim">· {e.note}</span>}</p>
                  <p className="mt-1 text-sm text-dim">{e.org}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="t-label mb-6">Certifications</h3>
            <ul className="divide-y divide-line border-y border-line">
              {certifications.map((c) => <li key={c} className="py-3 text-sm text-dim">{c}</li>)}
            </ul>
          </div>

          <div>
            <h3 className="t-label mb-6 flex items-center gap-2"><Award size={14} aria-hidden /> Achievements</h3>
            <ul className="space-y-4">
              {achievements.map((a) => (
                <li key={a.text} className="flex items-center gap-5 rounded-sm border border-line p-5">
                  <span className="text-3xl font-semibold tracking-tighter text-signal">{a.place}</span>
                  <span className="text-sm text-dim">{a.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
