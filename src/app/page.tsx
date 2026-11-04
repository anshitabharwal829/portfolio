import { Shell } from "@/components/shell";
import { Hero } from "@/components/sections/hero";
import { Philosophy } from "@/components/sections/philosophy";
import { Contact } from "@/components/sections/contact";
import { Universe } from "@/components/sections/universe";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <Shell>
      <main id="main">
        <Hero />
        <Philosophy />
        <Universe />
        <Contact />
      </main>
      <footer className="border-t border-line px-6 py-10 md:px-10">
        <p className="t-label">© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </Shell>
  );
}
