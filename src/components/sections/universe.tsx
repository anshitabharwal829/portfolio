"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { domains, techs, type DomainId, type Tech } from "@/data/skills";
import { projects as projectIndex } from "@/data/projects";
import { SectionLabel } from "@/components/ui/section-label";
import { SkillsRadar } from "@/components/sections/skills-radar";
import { takeFocusedTech } from "@/lib/focus-tech";
import { useMedia } from "@/lib/use-media";
import { cn } from "@/lib/cn";

const W = 1200, H = 760;
const byId = new Map(techs.map((t) => [t.id, t]));
const domainColor = (id: DomainId) => domains.find((d) => d.id === id)!.color;

/** Deterministic layout: domain hubs on an ellipse, technologies on a ring around each hub. */
function useLayout() {
  return useMemo(() => {
    const pos = new Map<string, { x: number; y: number }>();
    const hubs = new Map<DomainId, { x: number; y: number }>();
    domains.forEach((d, i) => {
      const a = (i / domains.length) * Math.PI * 2 - Math.PI / 2;
      const hub = { x: W / 2 + Math.cos(a) * 400, y: H / 2 + Math.sin(a) * 255 };
      hubs.set(d.id, hub);
      const group = techs.filter((t) => t.domain === d.id);
      const r = 64 + group.length * 7;
      group.forEach((t, j) => {
        const ta = (j / group.length) * Math.PI * 2 + a;
        pos.set(t.id, { x: hub.x + Math.cos(ta) * r, y: hub.y + Math.sin(ta) * r * 0.9 });
      });
    });
    const edges: [string, string][] = [];
    const seen = new Set<string>();
    techs.forEach((t) => t.related.forEach((r) => {
      const k = [t.id, r].sort().join("|");
      if (!seen.has(k) && byId.has(r)) { seen.add(k); edges.push([t.id, r]); }
    }));
    return { pos, hubs, edges };
  }, []);
}

export function Universe() {
  const [active, setActive] = useState<string | null>(null);
  const [filter, setFilter] = useState<DomainId | "all">("all");
  const desktop = useMedia("(min-width: 640px)");
  const selected = active ? byId.get(active) ?? null : null;
  // Experience tech tags open this page with a node pre-selected.
  useEffect(() => {
    const id = takeFocusedTech();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot read of a value handed over from the previous page
    if (id && byId.has(id)) setActive(id);
  }, []);
  const pickDomain = (d: DomainId | "all") => { setFilter(d); setActive(null); };

  return (
    <section id="universe" aria-label="Technical universe" className="relative px-6 pb-28 pt-36 md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="04">Skills</SectionLabel>
        <h1 className="t-title mt-8 max-w-[18ch]">A stack, mapped.</h1>
        <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-dim">
            Select any technology to see what it&apos;s for, how it connects to the rest of the stack, and where it shows up.
          </p>
          <SkillsRadar />
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter by domain (arrow keys to move)"
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            const ids: (DomainId | "all")[] = ["all", ...domains.map((d) => d.id)];
            const next = ids[(ids.indexOf(filter) + (e.key === "ArrowRight" ? 1 : ids.length - 1)) % ids.length];
            pickDomain(next);
            requestAnimationFrame(() => e.currentTarget.querySelector<HTMLElement>("[aria-pressed=true]")?.focus());
          }}>
          <Chip on={filter === "all"} onClick={() => pickDomain("all")}>All</Chip>
          {domains.map((d) => (
            <Chip key={d.id} on={filter === d.id} color={d.color} onClick={() => pickDomain(d.id)}>{d.label}</Chip>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          {desktop ? <Graph active={active} setActive={setActive} filter={filter} /> : <MobileList active={active} setActive={setActive} filter={filter} />}
          <Detail tech={selected} onPick={setActive} />
        </div>
      </div>
    </section>
  );
}

function Chip({ on, color, children, ...p }: React.ComponentProps<"button"> & { on: boolean; color?: string }) {
  return (
    <button {...p} aria-pressed={on} tabIndex={on ? 0 : -1} className={cn("t-label rounded-full border px-4 py-2 transition-colors", on ? "border-fg text-fg" : "border-line hover:border-dim")}>
      {color && <span className="mr-2 inline-block size-1.5 rounded-full" style={{ background: color }} />}{children}
    </button>
  );
}

function Graph({ active, setActive, filter }: { active: string | null; setActive: (id: string | null) => void; filter: DomainId | "all" }) {
  const { pos, hubs, edges } = useLayout();
  const reduced = useReducedMotion();
  const neighbors = new Set(active ? byId.get(active)?.related : []);
  const dim = (t: Tech) => (filter !== "all" && t.domain !== filter) || (active != null && t.id !== active && !neighbors.has(t.id));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Technology graph" className="w-full overflow-visible rounded-sm border border-line bg-ink-2/40">
      {domains.map((d) => {
        const h = hubs.get(d.id)!;
        return <text key={d.id} x={h.x} y={h.y + 4} textAnchor="middle" style={{ fill: "var(--hub-label)", font: "500 13px var(--font-mono)", letterSpacing: "0.14em", textTransform: "uppercase" }}>{d.label}</text>;
      })}
      {edges.map(([a, b]) => {
        const pa = pos.get(a)!, pb = pos.get(b)!;
        const hot = active != null && (a === active || b === active);
        return <motion.line key={a + b} x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y}
          stroke={hot ? "var(--data)" : "var(--edge)"} strokeWidth={hot ? 1.5 : 1}
          initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }}
          style={{ opacity: active && !hot ? "var(--edge-dim)" : 1 }} />;
      })}
      {techs.map((t) => {
        const p = pos.get(t.id)!;
        const isActive = t.id === active;
        const c = domainColor(t.domain);
        return (
          <g key={t.id} role="button" tabIndex={0} aria-pressed={isActive} aria-label={`${t.name}, ${t.purpose}`} data-cursor="node"
            onClick={() => setActive(isActive ? null : t.id)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(isActive ? null : t.id); } }}
            style={{ opacity: dim(t) ? "var(--node-dim)" : 1, transition: "opacity .3s" }} className="group focus-visible:[&>circle:first-child]:stroke-signal">
            <circle cx={p.x} cy={p.y} r={22} fill="transparent" stroke="transparent" strokeWidth={2} />
            <circle cx={p.x} cy={p.y} r={isActive ? 8 : 5.5} style={{ fill: c }} />
            {isActive && <circle cx={p.x} cy={p.y} r={16} fill="none" strokeOpacity={0.5} style={{ stroke: c }} />}
            <text x={p.x} y={p.y - 14} textAnchor="middle" className={isActive ? "fill-fg" : "fill-dim"} style={{ font: "500 16px var(--font-display)" }}>{t.name}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Independent mobile design: grouped, tap-friendly list instead of a shrunken graph. */
function MobileList({ active, setActive, filter }: { active: string | null; setActive: (id: string | null) => void; filter: DomainId | "all" }) {
  return (
    <div className="flex flex-col gap-8">
      {domains.filter((d) => filter === "all" || d.id === filter).map((d) => (
        <div key={d.id}>
          <p className="t-label mb-3 flex items-center gap-2"><span className="size-1.5 rounded-full" style={{ background: d.color }} />{d.label}</p>
          <div className="flex flex-wrap gap-2">
            {techs.filter((t) => t.domain === d.id).map((t) => (
              <button key={t.id} aria-pressed={active === t.id} onClick={() => setActive(active === t.id ? null : t.id)}
                className={cn("min-h-11 rounded-sm border px-4 text-sm transition-colors", active === t.id ? "border-signal text-fg" : "border-line text-dim")}>{t.name}</button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Detail({ tech, onPick }: { tech: Tech | null; onPick: (id: string) => void }) {
  return (
    <aside aria-live="polite" className="min-h-64 border-l border-line pl-6 lg:sticky lg:top-28 lg:self-start">
      {!tech ? (
        <p className="t-label">Select a node →</p>
      ) : (
        <motion.div key={tech.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
          <p className="t-label" style={{ color: domainColor(tech.domain) }}>{domains.find((d) => d.id === tech.domain)!.label}</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-tight">{tech.name}</h3>
          <dl className="mt-6 space-y-5 text-sm">
            <div><dt className="t-label mb-1">Purpose</dt><dd className="text-fg/90">{tech.purpose}</dd></div>
            <div><dt className="t-label mb-1">How I use it</dt><dd className="text-fg/90">{tech.usage}</dd></div>
            <div><dt className="t-label mb-2">Connected to</dt>
              <dd className="flex flex-wrap gap-2">{tech.related.map((r) => byId.get(r) && (
                <button key={r} onClick={() => onPick(r)} className="rounded-sm border border-line px-2.5 py-1 text-dim transition-colors hover:border-data hover:text-fg">{byId.get(r)!.name}</button>
              ))}</dd></div>
            <div><dt className="t-label mb-2">Projects</dt>
              <dd>
                {tech.projects.length ? (
                  <>
                    <ul className="space-y-1">
                      {tech.projects.slice(0, 4).map((id) => {
                        const p = projectIndex.find((x) => x.id === id);
                        return p && <li key={id}><Link href={`/projects/${id}`} className="inline-flex min-h-8 items-center text-dim underline decoration-line underline-offset-4 transition-colors hover:text-signal">{p.name}</Link></li>;
                      })}
                    </ul>
                    <Link href={`/projects?tech=${tech.id}`} className="t-label mt-3 inline-flex min-h-8 items-center text-signal">
                      {tech.projects.length > 4 ? `All ${tech.projects.length} projects using ${tech.name}` : `Filter projects by ${tech.name}`} →
                    </Link>
                  </>
                ) : <span className="text-dim">No linked project yet</span>}
              </dd></div>
          </dl>
        </motion.div>
      )}
    </aside>
  );
}
