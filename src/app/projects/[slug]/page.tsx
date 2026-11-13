import { FlowDiagram } from "@/components/projects/flow-diagram";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, FlaskConical } from "lucide-react";
import { githubRepoUrl, projectById, projects } from "@/data/projects";
import { techs } from "@/data/skills";
import { profile } from "@/data/profile";
import { getRepos } from "@/lib/github";
import { GithubIcon } from "@/components/ui/github-icon";
import { SectionLabel } from "@/components/ui/section-label";
import { kindColor, kindLabel } from "@/components/projects/project-card";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projectById(slug);
  if (!p) return {};
  return { title: p.name, description: p.oneLiner, alternates: { canonical: `/projects/${p.id}` } };
}

const fmt = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = projectById(slug);
  if (!p) notFound();

  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i + projects.length - 1) % projects.length];
  const usedTech = techs.filter((t) => t.projects.includes(p.id));

  // Live repo facts (last push, language) when a public repo is linked; page still renders without them.
  const live = p.repo ? (await getRepos(profile.githubUser)).find((r) => r.name === p.repo) : undefined;
  const repoUrl = p.repo ? githubRepoUrl(profile.githubUser, p.repo) : undefined;

  return (
    <main id="main" className="mx-auto max-w-6xl px-6 pb-28 pt-36 md:px-10">
      <Link href="/projects" className="t-label inline-flex min-h-11 items-center gap-2 transition-colors hover:text-fg"><ArrowLeft size={14} aria-hidden /> All projects</Link>

      <header className="mt-8">
        <SectionLabel index={String(i + 1).padStart(2, "0")}>Case study</SectionLabel>
        <p className="t-label mt-10 flex items-center gap-2"><span className="size-1.5 rounded-full" style={{ background: kindColor[p.kind] }} />{kindLabel[p.kind]}</p>
        <h1 className="t-title mt-4 max-w-[22ch]">{p.name}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">{p.oneLiner}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {p.demo && (
            <Link href={p.demo} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-signal px-6 font-medium text-ink"><FlaskConical size={16} aria-hidden /> Try the demo</Link>
          )}
          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-6 transition-colors hover:border-dim">
              <GithubIcon size={16} /> Source on GitHub <ArrowUpRight size={14} aria-hidden />
            </a>
          )}
        </div>
      </header>

      <dl className="mt-14 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3">
        <div className="bg-ink p-6"><dt className="t-label mb-2">Stack</dt><dd className="text-sm">{p.stack.join(" · ")}</dd></div>
        <div className="bg-ink p-6"><dt className="t-label mb-2">Type</dt><dd className="text-sm">{kindLabel[p.kind]}</dd></div>
        <div className="bg-ink p-6">
          <dt className="t-label mb-2">{live ? "Last updated" : "Source"}</dt>
          <dd className="text-sm">{live ? fmt.format(new Date(live.pushed_at)) : repoUrl ? "Public repository" : "Private / company work"}</dd>
        </div>
      </dl>

      {!!p.screenshots?.length && (
        <section aria-label="Screenshots" className="mt-16 grid gap-6 md:grid-cols-2">
          {p.screenshots.map((s) => (
            <Image key={s.src} src={s.src} alt={s.alt} width={s.width} height={s.height} className="w-full rounded-sm border border-line" />
          ))}
        </section>
      )}

      <FlowDiagram p={p} />

      <section aria-label="Write-up" className="mt-20 space-y-14">
        {p.story?.map((b, n) => (
          <div key={b.heading} className="grid gap-4 md:grid-cols-[14rem_1fr] md:gap-12">
            <h2 className="t-label text-signal">{String(n + 1).padStart(2, "0")} — {b.heading}</h2>
            <p className="max-w-2xl text-lg leading-relaxed">{b.body}</p>
          </div>
        ))}
      </section>

      {!!usedTech.length && (
        <section aria-label="Technologies" className="mt-20 border-t border-line pt-10">
          <h2 className="t-label mb-5">Technologies</h2>
          <ul className="flex flex-wrap gap-2">
            {usedTech.map((t) => (
              <li key={t.id}><Link href={`/projects?tech=${t.id}`} className="inline-flex min-h-11 items-center rounded-sm border border-line px-4 text-sm text-dim transition-colors hover:border-data hover:text-fg">{t.name}</Link></li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label="More projects" className="mt-20 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
        <Link href={`/projects/${prev.id}`} className="group bg-ink p-6 transition-colors hover:bg-ink-2"><span className="t-label flex items-center gap-2"><ArrowLeft size={12} aria-hidden /> Previous</span><span className="mt-3 block font-medium">{prev.name}</span></Link>
        <Link href={`/projects/${next.id}`} className="group bg-ink p-6 text-right transition-colors hover:bg-ink-2"><span className="t-label flex items-center justify-end gap-2">Next <ArrowRight size={12} aria-hidden /></span><span className="mt-3 block font-medium">{next.name}</span></Link>
      </nav>
    </main>
  );
}
