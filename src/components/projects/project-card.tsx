import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/github-icon";
import type { Project, ProjectKind } from "@/data/projects";
import { ProjectPreview } from "@/components/projects/project-preview";

export const kindLabel: Record<ProjectKind, string> = { work: "Professional", ml: "AI & ML", web: "Web" };
export const kindColor: Record<ProjectKind, string> = { work: "var(--d-backend)", ml: "var(--d-ai)", web: "var(--d-frontend)" };

/** One project tile. The whole card links to the case study; the source link sits above it. */
export function ProjectCard({ p, repoUrl, heading: H = "h3" }: { p: Project; repoUrl?: string; heading?: "h2" | "h3" }) {
  return (
    <div className="group relative flex h-full flex-col justify-between gap-10 bg-ink p-7 transition-colors focus-within:bg-ink-2 hover:bg-ink-2">
      <div>
        <div className="mb-6"><ProjectPreview p={p} /></div>
        <div className="flex items-center justify-between">
          <p className="t-label flex items-center gap-2"><span className="size-1.5 rounded-full" style={{ background: kindColor[p.kind] }} />{kindLabel[p.kind]}</p>
          {p.featured && <span className="t-label text-signal">Featured</span>}
        </div>
        <H className="mt-6 text-xl font-semibold leading-snug tracking-tight md:text-2xl">
          <Link href={`/projects/${p.id}`} className="after:absolute after:inset-0 after:content-['']">{p.name}</Link>
        </H>
        <p className="mt-4 text-sm leading-relaxed text-dim">{p.oneLiner}</p>
      </div>
      <div className="flex items-end justify-between gap-4">
        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {p.stack.map((s) => <li key={s} className="rounded-sm border border-line px-2.5 py-1 text-xs text-dim">{s}</li>)}
        </ul>
        <div className="relative z-10 flex shrink-0 items-center gap-1">
          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} source on GitHub`} title="Source on GitHub"
              className="grid size-11 place-items-center text-dim transition-colors hover:text-signal"><GithubIcon size={16} /></a>
          )}
          <ArrowUpRight size={18} aria-hidden className="text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
        </div>
      </div>
    </div>
  );
}
