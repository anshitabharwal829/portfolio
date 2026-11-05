import Link from "next/link";
import { pages, } from "@/data/nav";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-line px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
        <p className="t-label">© {new Date().getFullYear()} {profile.name}</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {pages.map((p) => <Link key={p.href} href={p.href} className="t-label py-2 transition-colors hover:text-fg">{p.label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}
