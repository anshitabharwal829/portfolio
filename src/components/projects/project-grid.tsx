"use client";
import { Suspense, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { kinds, projects, type ProjectKind } from "@/data/projects";
import { techs } from "@/data/skills";
import { ProjectCard } from "@/components/projects/project-card";
import { cn } from "@/lib/cn";

/** Filter state lives in the URL (?kind=ml&tech=python), so filtered views are linkable and the skills graph can deep-link here. */
function Grid({ repoLinks }: { repoLinks: Record<string, string> }) {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const kind = (sp.get("kind") as ProjectKind | null) ?? "all";
  const techId = sp.get("tech");
  const tech = techs.find((t) => t.id === techId);

  const list = useMemo(
    () => projects.filter((p) => (kind === "all" || p.kind === kind) && (!tech || tech.projects.includes(p.id))),
    [kind, tech],
  );
  const set = (next: Record<string, string | null>) => {
    const q = new URLSearchParams(sp.toString());
    Object.entries(next).forEach(([k, v]) => (v ? q.set(k, v) : q.delete(k)));
    router.replace(q.size ? `${pathname}?${q}` : pathname, { scroll: false });
  };

  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap items-center gap-2">
        {kinds.map((k) => (
          <button key={k.id} aria-pressed={kind === k.id} onClick={() => set({ kind: k.id === "all" ? null : k.id })}
            className={cn("t-label min-h-11 rounded-full border px-4 transition-colors", kind === k.id ? "border-fg text-fg" : "border-line hover:border-dim")}>
            {k.label}
          </button>
        ))}
        {tech && (
          <button onClick={() => set({ tech: null })} className="t-label inline-flex min-h-11 items-center gap-2 rounded-full border border-signal px-4 text-fg">
            Uses {tech.name} <X size={12} aria-hidden /><span className="sr-only">Clear technology filter</span>
          </button>
        )}
      </div>

      <p className="t-label mt-6" role="status">{list.length} {list.length === 1 ? "project" : "projects"}</p>

      {list.length ? (
        <ul className="mt-6 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <li key={p.id}><ProjectCard p={p} repoUrl={repoLinks[p.id]} heading="h2" /></li>)}
        </ul>
      ) : (
        <p className="mt-10 text-dim">No projects match these filters. <Link href="/projects" className="text-fg underline">Reset</Link></p>
      )}
    </>
  );
}

export function ProjectGrid({ repoLinks }: { repoLinks: Record<string, string> }) {
  return <Suspense fallback={<div className="min-h-[90rem]"><p className="t-label">Loading projects…</p></div>}><Grid repoLinks={repoLinks} /></Suspense>;
}
