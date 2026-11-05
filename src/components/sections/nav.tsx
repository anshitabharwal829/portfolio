"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Command } from "lucide-react";
import { navItems, sections, type NavItem } from "@/data/nav";
import { profile } from "@/data/profile";
import { useScrollTo } from "@/components/providers/smooth-scroll";
import { useReady } from "@/components/providers/ready";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useGoSection } from "@/lib/use-goto";
import { cn } from "@/lib/cn";

export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const pathname = usePathname();
  const home = pathname === "/";
  const [active, setActive] = useState<string>("hero");
  const [menu, setMenu] = useState(false);
  const scrollTo = useScrollTo();
  const goSection = useGoSection();
  const { ready } = useReady();

  // Scroll-spy for home-page sections (re-attached whenever we arrive on the home page).
  useEffect(() => {
    if (!home) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", esc);
    return () => { document.documentElement.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [menu]);

  // Keep the URL hash in sync while scrolling the home page (replace, so history isn't spammed).
  useEffect(() => {
    if (!home) return;
    if (active !== "hero" && location.hash !== `#${active}`) history.replaceState(null, "", `#${active}`);
    if (active === "hero" && location.hash) history.replaceState(null, "", location.pathname);
  }, [active, home]);

  // Back/forward + deep links (#universe) on the home page after the intro has finished.
  useEffect(() => {
    if (!home) return;
    const jump = (immediate: boolean) => { const h = location.hash.slice(1); if (h) scrollTo(`#${h}`, { immediate }); };
    if (ready) jump(true);
    const pop = () => jump(false);
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, [ready, home, scrollTo]);

  const isActive = (i: NavItem) => (i.section ? home && active === i.section : !!i.href && pathname.startsWith(i.href));
  const linkClass = (on: boolean) =>
    cn("t-label relative pb-1 transition-colors after:absolute after:inset-x-0 after:-inset-y-4 after:content-[''] hover:text-fg", on && "text-fg");

  return (
    <motion.header initial={{ y: -20, opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="nav-bar fixed inset-x-0 top-0 z-50">
      <nav aria-label="Primary" className="flex items-center justify-between px-6 py-5 md:px-10">
        <Link href="/" onClick={(e) => { if (home) { e.preventDefault(); goSection("hero"); } }} className="text-sm font-semibold tracking-tight">{profile.name}</Link>

        <ul className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {navItems.map((i) => (
            <li key={i.label}>
              {i.section ? (
                <a href={home ? `#${i.section}` : `/#${i.section}`} onClick={(e) => { e.preventDefault(); goSection(i.section!); }}
                  aria-current={isActive(i) ? "location" : undefined} className={linkClass(isActive(i))}>
                  {i.label}
                  {isActive(i) && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-px bg-signal" />}
                </a>
              ) : (
                <Link href={i.href!} aria-current={isActive(i) ? "page" : undefined} className={linkClass(isActive(i))}>
                  {i.label}
                  {isActive(i) && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-px bg-signal" />}
                </Link>
              )}
            </li>
          ))}
          <li><ThemeToggle className="size-8 rounded-sm border border-line transition-colors hover:border-dim hover:text-fg" /></li>
          <li>
            <button onClick={onOpenPalette} className="t-label flex items-center gap-2 rounded-sm border border-line px-3 py-1.5 transition-colors hover:border-dim hover:text-fg">
              <Command size={12} aria-hidden /> K
              <span className="sr-only">Open command palette</span>
            </button>
          </li>
        </ul>

        <div className="flex items-center lg:hidden">
          <ThemeToggle className="size-11" />
          <button className="grid size-11 place-items-center" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 -z-10 flex flex-col justify-end gap-1 overflow-y-auto bg-ink px-6 pb-12 pt-24 lg:hidden">
            {[...navItems, { label: "Credentials", section: "credentials" as const }, { label: "Resume", href: "/resume" }].map((i, n) => (
              i.section ? (
                <button key={i.label} onClick={() => { setMenu(false); goSection(i.section!); }} className="t-title flex items-baseline gap-4 py-1.5 text-left">
                  <span className="t-label text-signal">{String(n + 1).padStart(2, "0")}</span>{i.label}
                </button>
              ) : (
                <Link key={i.label} href={i.href!} onClick={() => setMenu(false)} className="t-title flex items-baseline gap-4 py-1.5 text-left">
                  <span className="t-label text-signal">{String(n + 1).padStart(2, "0")}</span>{i.label}
                </Link>
              )
            ))}
            <button onClick={() => { setMenu(false); onOpenPalette(); }} className="t-label mt-6 self-start border border-line px-4 py-3">Open command palette</button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
