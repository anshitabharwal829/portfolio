import type { Metadata } from "next";
import { projects, githubRepoUrl } from "@/data/projects";
import { profile } from "@/data/profile";
import { SectionLabel } from "@/components/ui/section-label";
import { ProjectGrid } from "@/components/projects/project-grid";

export const metadata: Metadata = {
  title: "Projects",
  description: "Production work and applied AI/ML projects by Anshita Bharwal, with case studies.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const repoLinks = Object.fromEntries(projects.filter((p) => p.repo).map((p) => [p.id, githubRepoUrl(profile.githubUser, p.repo!)]));
  return (
    <main id="main" className="mx-auto max-w-7xl px-6 pb-28 pt-36 md:px-10">
      <SectionLabel index="03">Projects</SectionLabel>
      <h1 className="t-title mt-8 max-w-[18ch]">Everything I&apos;ve built.</h1>
      <p className="mt-6 max-w-xl text-dim">Open any project for its case study. Source links appear where a public repository exists.</p>
      <div className="mt-12"><ProjectGrid repoLinks={repoLinks} /></div>
    </main>
  );
}
