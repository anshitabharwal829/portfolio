"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Command } from "lucide-react";
import { sections } from "@/data/nav";
import { profile } from "@/data/profile";
import { useScrollTo } from "@/components/providers/smooth-scroll";
import { useReady } from "@/components/providers/ready";
import { cn } from "@/lib/cn";

export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [active, setActive] = useState<string>("hero");
  const [menu, setMenu] = useState(false);
  const scrollTo = useScrollTo();
  const { ready } = useReady();

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", esc);
    return () => { document.documentElement.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [menu]);

  const go = (id: string) => {
    setMenu(false);
    if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
    scrollTo(`#${id}`);
  };

  // Keep the URL in sync while scrolling (replace, so history isn't spammed).
  useEffect(() => {
    if (active !== "hero" && location.hash !== `#${active}`) history.replaceState(null, "", `#${active}`);
    if (active === "hero" && location.hash) history.replaceState(null, "", location.pathname);
  }, [active]);

  // Back/forward + deep links (#universe) after the intro has finished.
  useEffect(() => {
    const jump = (immediate: boolean) => { const h = location.hash.slice(1); if (h) scrollTo(`#${h}`, { immediate }); };
    if (ready) jump(true);
    const pop = () => jump(false);
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, [ready, scrollTo]);

  return (
    <motion.header initial={{ y: -20, opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <nav aria-label="Primary" className="flex items-center justify-between px-6 py-5 md:px-10">
        <a href="#hero" onClick={(e) => { e.preventDefault(); go("hero"); }} className="text-sm font-semibold tracking-tight">{profile.name}</a>

        <ul className="hidden items-center gap-8 md:flex">
          {sections.filter((s) => s.id !== "hero").map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} onClick={(e) => { e.preventDefault(); go(s.id); }} aria-current={active === s.id ? "location" : undefined}
                className={cn("t-label relative pb-1 transition-colors hover:text-fg", active === s.id && "text-fg")}>
                {s.label}
                {active === s.id && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-px bg-signal" />}
              </a>
            </li>
          ))}
          <li>
            <button onClick={onOpenPalette} className="t-label flex items-center gap-2 rounded-sm border border-line px-3 py-1.5 transition-colors hover:border-dim hover:text-fg">
              <Command size={12} aria-hidden /> K
              <span className="sr-only">Open command palette</span>
            </button>
          </li>
        </ul>

        <button className="grid size-11 place-items-center md:hidden" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
          {menu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 -z-10 flex flex-col justify-end gap-2 bg-ink px-6 pb-12 md:hidden">
            {sections.map((s, i) => (
              <button key={s.id} onClick={() => go(s.id)} className="t-title flex items-baseline gap-4 py-2 text-left">
                <span className="t-label text-signal">0{i}</span>{s.label}
              </button>
            ))}
            <button onClick={() => { setMenu(false); onOpenPalette(); }} className="t-label mt-6 self-start border border-line px-4 py-3">Open command palette</button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
