import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { kindColor } from "@/components/projects/project-card";

/** Left-to-right node chain in the same style as the Skills graph. Stacks vertically on small screens. */
export function FlowDiagram({ p }: { p: Project }) {
  if (!p.flow?.length) return null;
  const color = kindColor[p.kind];
  return (
    <section aria-label="How it fits together" className="mt-16">
      <h2 className="t-label mb-6">Flow</h2>
      <ol className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
        {p.flow.map((step, i) => (
          <li key={step} className="flex flex-col items-stretch gap-3 md:flex-1 md:flex-row md:items-center">
            <div className="flex flex-1 items-center gap-3 rounded-sm border border-line bg-ink-2/40 px-4 py-4">
              <span aria-hidden className="size-2 shrink-0 rounded-full" style={{ background: color }} />
              <span className="text-sm leading-snug">{step}</span>
            </div>
            {i < p.flow!.length - 1 && <ArrowRight aria-hidden size={14} className="shrink-0 self-center rotate-90 text-faint md:rotate-0" />}
          </li>
        ))}
      </ol>
    </section>
  );
}
