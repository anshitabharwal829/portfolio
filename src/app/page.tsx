import { Hero } from "@/components/sections/hero";
import { ProjectsTeaser } from "@/components/sections/projects";
import { AboutTeaser, ExperienceTeaser, SkillsTeaser, CredentialsTeaser, ContactTeaser } from "@/components/sections/home-teasers";

/** Home is a brief overview; each section links to its own page for the detail. */
export default function Home() {
  return (
    <main id="main">
      <Hero />
      <AboutTeaser />
      <ExperienceTeaser />
      <ProjectsTeaser />
      <SkillsTeaser />
      <CredentialsTeaser />
      <ContactTeaser />
    </main>
  );
}
