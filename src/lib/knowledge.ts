import { achievements, certifications, education, experience, profile, training } from "@/data/profile";
import { projects } from "@/data/projects";
import { domains, techs } from "@/data/skills";

/** The assistant's entire knowledge: facts already published on this site. Nothing else is ever sent to the model. */
export interface Chunk { id: string; title: string; text: string; href?: string }

export const chunks: Chunk[] = [
  { id: "about", title: "About Anshita", href: "/#philosophy", text: `${profile.name} is an ${profile.role}. ${profile.about} Based in ${profile.location}.` },
  { id: "contact", title: "Contact", href: "/#contact", text: `Email: ${profile.email}. Phone: ${profile.phone}. GitHub: ${profile.links.github}. LinkedIn: ${profile.links.linkedin}. Resume: /resume.` },
  ...experience.map((job) => ({
    id: `exp-${job.id}`, title: `${job.role}, ${job.org}`, href: "/#experience",
    text: `${job.role} at ${job.org}${job.period ? ` (${job.period})` : ""}. ` + job.points.map((p) => `${p.title}${p.stack ? ` [${p.stack}]` : ""}: ${p.text}`).join(" "),
  })),
  { id: "training", title: "Internships & training", href: "/#experience", text: training.map((t) => `${t.name} (${t.org}${t.duration ? `, ${t.duration}` : ""})`).join("; ") + "." },
  { id: "education", title: "Education", href: "/#credentials", text: education.map((e) => `${e.name}, ${e.org}, ${e.period}${e.note ? `, ${e.note}` : ""}`).join("; ") + "." },
  { id: "certs", title: "Certifications", href: "/#credentials", text: `Certifications: ${certifications.join(", ")}.` },
  { id: "wins", title: "Achievements", href: "/#credentials", text: achievements.map((a) => `${a.place} place: ${a.text}`).join("; ") + "." },
  ...projects.map((p) => ({
    id: `proj-${p.id}`, title: p.name, href: `/projects/${p.id}`,
    text: `Project "${p.name}" (${p.kind === "work" ? "professional work" : p.kind === "ml" ? "AI/ML project" : "web project"}; stack: ${p.stack.join(", ")}). ${p.oneLiner} ${p.story?.map((s) => `${s.heading}: ${s.body}`).join(" ") ?? ""}`,
  })),
  ...domains.map((d) => ({
    id: `skills-${d.id}`, title: `Skills: ${d.label}`, href: "/#universe",
    text: `${d.label}: ` + techs.filter((t) => t.domain === d.id).map((t) => `${t.name} (${t.usage})`).join("; "),
  })),
  { id: "availability", title: "Availability", href: "/#contact", text: profile.availability.open ? `${profile.availability.label}. Reach out by email.` : "Not currently advertising availability." },
];

const stop = new Set("anshita bharwal built build made work worked used use using a an the of in on at to for and or is are was were be been by with about what whats which who how does do did has have had can could her his their she he they it this that from as any me tell show".split(" "));
const tok = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#.\s]/g, " ").split(/\s+/).filter((w) => w.length > 1 && !stop.has(w));
const index = chunks.map((c) => ({ c, title: new Set(tok(c.title)), body: tok(c.text) }));
const df = new Map<string, number>();
for (const i of index) for (const w of new Set(i.body)) df.set(w, (df.get(w) ?? 0) + 1);

/** Small TF-IDF-style retrieval over the chunks above. */
export function retrieve(query: string, k = 5): Chunk[] {
  const q = [...new Set(tok(query))];
  if (!q.length) return chunks.filter((c) => ["about", "exp-signity"].includes(c.id));
  const scored = index.map(({ c, title, body }) => {
    let s = 0;
    for (const w of q) {
      const tf = body.filter((b) => b === w || (w.length > 3 && b.startsWith(w))).length;
      if (tf) s += (1 + Math.log(tf)) * Math.log(1 + chunks.length / (df.get(w) ?? 1));
      if (title.has(w)) s += 2;
    }
    return { c, s };
  });
  return scored.filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, k).map((x) => x.c);
}
