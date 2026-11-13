import Link from "next/link";
import { ArrowUpRight, Download, MessageSquare } from "lucide-react";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/ui/magnetic";
import { SectionLabel } from "@/components/ui/section-label";

const links = [
  { label: "Email", href: `mailto:${profile.email}`, external: false },
  { label: "LinkedIn", href: profile.links.linkedin, external: true },
  { label: "GitHub", href: profile.links.github, external: true },
];

/** No form on purpose: the site has no backend, and a form that goes nowhere is worse than a mailto. */
export function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="relative flex min-h-svh flex-col justify-center px-6 pb-28 pt-36 md:px-10">
      <div className="mx-auto w-full max-w-7xl">
        <SectionLabel index="05">Contact</SectionLabel>
        <h1 className="t-display mt-10 max-w-[14ch] uppercase">Have something interesting to build?</h1>
        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 rounded-full bg-signal px-8 py-4 font-medium text-ink">
              Say hello <ArrowUpRight size={18} aria-hidden />
            </a>
          </Magnetic>
          <Magnetic>
            <Link href="/ask" className="inline-flex items-center gap-3 rounded-full border border-line px-8 py-4 transition-colors hover:border-dim">
              Ask the assistant <MessageSquare size={16} aria-hidden />
            </Link>
          </Magnetic>
          <Magnetic>
            <a href={profile.links.resume} download className="inline-flex items-center gap-3 rounded-full border border-line px-8 py-4 transition-colors hover:border-dim">
              Resume <Download size={16} aria-hidden />
            </a>
          </Magnetic>
        </div>
        {profile.availability.open && <p className="t-label mt-10 flex items-center gap-2"><span className="size-1.5 rounded-full bg-data" />{profile.availability.label}</p>}
        <p className="t-label mt-4">{profile.location} · {profile.phone}</p>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center justify-between py-5 text-2xl tracking-tight transition-colors hover:text-signal md:text-4xl">
                {l.label}<ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
