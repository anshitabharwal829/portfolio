import { Hero } from "@/components/sections/hero";
import { Philosophy } from "@/components/sections/philosophy";
import { Experience } from "@/components/sections/experience";
import { ProjectsTeaser } from "@/components/sections/projects";
import { Universe } from "@/components/sections/universe";
import { Credentials } from "@/components/sections/credentials";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Philosophy />
      <Experience />
      <ProjectsTeaser />
      <Universe />
      <Credentials />
      <Contact />
    </main>
  );
}
