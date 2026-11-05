"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { pages, sections } from "@/data/nav";
import { profile } from "@/data/profile";
import { cycleTheme } from "@/lib/use-theme";
import { useGoSection } from "@/lib/use-goto";

interface Cmd { id: string; label: string; hint: string; run: () => void }

export function CommandPalette({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const goSection = useGoSection();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [toast, setToast] = useState("");

  const cmds = useMemo<Cmd[]>(() => [
    ...sections.map((s) => ({ id: s.id, label: `Go to ${s.label}`, hint: s.key.toUpperCase(), run: () => goSection(s.id) })),
    ...pages.map((p) => ({ id: `page-${p.href}`, label: `Open ${p.label}`, hint: p.hint, run: () => router.push(p.href) })),
    { id: "theme", label: "Cycle theme: system / light / dark", hint: "T", run: cycleTheme },
    { id: "gh", label: "Open GitHub", hint: "↗", run: () => window.open(profile.links.github, "_blank", "noopener") },
    { id: "li", label: "Open LinkedIn", hint: "↗", run: () => window.open(profile.links.linkedin, "_blank", "noopener") },
    { id: "mail", label: "Copy email address", hint: "⧉", run: () => { navigator.clipboard?.writeText(profile.email); setToast("Email copied"); setTimeout(() => setToast(""), 1800); } },
  ], [goSection, router]);

  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  // Global shortcuts: ⌘/Ctrl+K toggles; bare letters jump to sections when not typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /input|textarea|select/i.test((e.target as HTMLElement)?.tagName) || (e.target as HTMLElement)?.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(!open); return; }
      if (open || typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "/") { e.preventDefault(); setOpen(true); return; }
      if (e.key.toLowerCase() === "t") { cycleTheme(); return; }
      const s = sections.find((s) => s.key === e.key.toLowerCase());
      if (s) goSection(s.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen, goSection]);

  useEffect(() => {
    if (open) { opener.current = document.activeElement as HTMLElement; setTimeout(() => input.current?.focus(), 30); }
    else { opener.current?.focus?.(); }
  }, [open]);

  const run = (c?: Cmd) => { if (!c) return; setOpen(false); setQ(""); setI(0); c.run(); };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[96] flex items-start justify-center bg-ink/70 px-4 pt-[18vh] backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setOpen(false)}>
            <motion.div role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={(e) => e.stopPropagation()}
              initial={{ y: -12, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: -12, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg overflow-hidden rounded-md border border-line bg-ink-2 shadow-2xl"
              onKeyDown={(e) => {
                if (e.key === "Escape") setOpen(false);
                else if (e.key === "ArrowDown") { e.preventDefault(); setI((n) => Math.min(n + 1, list.length - 1)); }
                else if (e.key === "ArrowUp") { e.preventDefault(); setI((n) => Math.max(n - 1, 0)); }
                else if (e.key === "Enter") run(list[i]);
                else if (e.key === "Tab") { e.preventDefault(); input.current?.focus(); } // keep focus inside dialog
              }}>
              <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} placeholder="Type a command…"
                role="combobox" aria-expanded aria-controls="cmd-list" aria-activedescendant={list[i] ? `cmd-${list[i].id}` : undefined}
                className="w-full border-b border-line bg-transparent px-5 py-4 text-sm outline-none placeholder:text-faint" />
              <ul id="cmd-list" role="listbox" className="max-h-72 overflow-auto p-2">
                {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-faint">No matching command</li>}
                {list.map((c, n) => (
                  <li key={c.id} id={`cmd-${c.id}`} role="option" aria-selected={n === i} onMouseEnter={() => setI(n)} onClick={() => run(c)}
                    className={`flex cursor-pointer items-center justify-between rounded-sm px-3 py-2.5 text-sm ${n === i ? "bg-ink-3 text-fg" : "text-dim"}`}>
                    {c.label}<kbd className="t-label">{c.hint}</kbd>
                  </li>
                ))}
              </ul>
              <p className="t-label border-t border-line px-5 py-3">↑↓ navigate · ↵ run · esc close</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div role="status" aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-[97] -translate-x-1/2 text-sm">
        {toast && <span className="rounded-sm border border-line bg-ink-2 px-4 py-2">{toast}</span>}
      </div>
    </>
  );
}
