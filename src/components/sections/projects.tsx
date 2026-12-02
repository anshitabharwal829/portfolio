import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, githubRepoUrl } from "@/data/projects";
import { profile } from "@/data/profile";
import { SectionLabel } from "@/components/ui/section-label";
import { ProjectCard } from "@/components/projects/project-card";

/** Home-page teaser: featured projects only. Everything else lives on /projects. */
export function ProjectsTeaser() {
  const featured = projects.filter((p) => p.featured);
  return (
    <section id="projects" aria-label="Projects" className="px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="03">Projects</SectionLabel>
        <h2 className="t-title mt-8 max-w-[18ch]">Production work and applied AI.</h2>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3">
          {featured.map((p) => (
            <li key={p.id}><ProjectCard p={p} repoUrl={p.repo ? githubRepoUrl(profile.githubUser, p.repo) : undefined} /></li>
          ))}
        </ul>

        <Link href="/projects" className="group mt-10 inline-flex items-center gap-3 py-2 text-lg tracking-tight transition-colors hover:text-signal">
          All {projects.length} projects and case studies <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
