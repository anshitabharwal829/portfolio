import type { Project } from "@/data/projects";
import { kindColor } from "@/components/projects/project-card";

/** Stable 0..1 pseudo-random values from the project id, so previews never change between renders. */
function seeded(id: string, n: number) {
  let h = 2166136261;
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return Array.from({ length: n }, () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) % 1000) / 1000);
}

/**
 * Decorative thumbnail, not a screenshot: a browser frame for web/work projects, a bar chart for ML projects.
 * Real screenshots, when added to the project, show on its case-study page.
 */
export function ProjectPreview({ p }: { p: Project }) {
  const color = kindColor[p.kind];
  const r = seeded(p.id, 8);
  return (
    <div aria-hidden className="overflow-hidden rounded-sm border border-line bg-ink-2">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        {[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-line" />)}
        <span className="ml-2 h-1.5 w-1/3 rounded-full bg-line" />
      </div>
      <svg viewBox="0 0 240 110" className="block w-full origin-center transition-transform duration-700 ease-out group-hover:scale-[1.06]">
        {p.kind === "ml" ? (
          <>
            {[0, 1, 2, 3].map((i) => <line key={i} x1="16" x2="224" y1={22 + i * 22} y2={22 + i * 22} stroke="var(--line)" strokeWidth="1" />)}
            {r.map((v, i) => {
              const h = 14 + v * 60;
              return <rect key={i} x={24 + i * 26} y={88 - h} width="16" height={h} rx="1.5" fill={color} fillOpacity={0.25 + v * 0.6} />;
            })}
          </>
        ) : (
          <>
            <rect x="16" y="14" width="64" height="82" rx="2" fill="none" stroke="var(--line)" />
            {[0, 1, 2, 3].map((i) => <rect key={i} x="24" y={24 + i * 16} width={34 + r[i] * 30} height="5" rx="2" fill="var(--line)" />)}
            <rect x="92" y="14" width="132" height="32" rx="2" fill={color} fillOpacity="0.18" stroke={color} strokeOpacity="0.5" />
            {[0, 1].map((i) => <rect key={i} x={92 + i * 68} y="56" width="64" height="40" rx="2" fill="none" stroke="var(--line)" />)}
            <rect x="100" y="62" width={30 + r[5] * 20} height="5" rx="2" fill={color} fillOpacity="0.7" />
          </>
        )}
      </svg>
    </div>
  );
}
