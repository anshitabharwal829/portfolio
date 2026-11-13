import { techs } from "@/data/skills";

const KEY = "skills:focus";
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const byName = new Map(techs.map((t) => [norm(t.name), t.id]));

/** Skills-graph node id for a tech label like "Next.js", or null when the graph has no such node. */
export const techIdFor = (label: string) => byName.get(norm(label)) ?? null;

/** Open the Skills page with this node pre-selected. */
export function focusTech(id: string, push: (href: string) => void) {
  try { sessionStorage.setItem(KEY, id); } catch {}
  push("/skills");
}

/** Read (and clear) the node the previous page asked the Skills graph to select. */
export function takeFocusedTech(): string | null {
  try { const id = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); return id; } catch { return null; }
}
