"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Command } from "lucide-react";
import { navItems, pages } from "@/data/nav";
import { profile } from "@/data/profile";
import { useReady } from "@/components/providers/ready";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/cn";

export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const pathname = usePathname();
  const home = pathname === "/";
  const [menu, setMenu] = useState(false);
  const { ready } = useReady();
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.2 });

  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", esc);
    return () => { document.documentElement.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [menu]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = (on: boolean) =>
    cn("t-label relative pb-1 transition-colors after:absolute after:inset-x-0 after:-inset-y-4 after:content-[''] hover:text-fg", on && "text-fg");

  return (
    <motion.header initial={{ y: -20, opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="nav-bar fixed inset-x-0 top-0 z-50">
      <nav aria-label="Primary" className="flex items-center justify-between px-6 py-5 md:px-10">
        <Link href="/" aria-current={home ? "page" : undefined} className="text-sm font-semibold tracking-tight">{profile.name}</Link>

        <ul className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {navItems.map((i) => (
            <li key={i.href}>
              <Link href={i.href} aria-current={isActive(i.href) ? "page" : undefined} className={linkClass(isActive(i.href))}>
                {i.label}
                {isActive(i.href) && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-px bg-signal" />}
              </Link>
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
      <motion.div aria-hidden style={{ scaleX: reducedMotion ? scrollYProgress : progress }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-signal print:hidden" />

      <AnimatePresence>
        {menu && (
          <motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 -z-10 flex flex-col justify-end gap-1 overflow-y-auto bg-ink px-6 pb-12 pt-24 lg:hidden">
            {pages.map((i, n) => (
              <Link key={i.href} href={i.href} onClick={() => setMenu(false)} aria-current={isActive(i.href) ? "page" : undefined} className="t-title flex items-baseline gap-4 py-1.5 text-left">
                <span className="t-label text-signal">{String(n + 1).padStart(2, "0")}</span>{i.label}
              </Link>
            ))}
            <button onClick={() => { setMenu(false); onOpenPalette(); }} className="t-label mt-6 self-start border border-line px-4 py-3">Open command palette</button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
