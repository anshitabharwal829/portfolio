/** Single source of truth for identity. Edit here; no component holds copy. */
export const profile = {
  name: "Anshita Bharwal",
  role: "AI Engineer | Full-Stack Developer | Systems Builder",
  headline: ["I build intelligent systems", "that make complex things", "simple."],
  summary:
    "Engineering intelligent applications, scalable backends, and experiences that connect technology with real-world problems.",
  // TODO(anshita): confirm every value below before launch.
  email: "TODO@example.com",
  links: {
    github: "https://github.com/TODO",
    linkedin: "https://www.linkedin.com/in/TODO",
    resume: "/resume.pdf", // TODO: add file to /public
  },
  siteUrl: "https://example.com", // TODO: production domain
} as const;

export const philosophy = [
  {
    id: "simple",
    kicker: "01 — Mindset",
    from: "Complexity is a given.",
    to: "Making it legible is the job.",
    body: "Real systems are messy: users, data, failures, deadlines. I treat clarity as an engineering deliverable, in the API surface, the data model and the interface.",
  },
  {
    id: "problems",
    kicker: "02 — Approach",
    from: "Start from the failure.",
    to: "Design from the constraint.",
    body: "I begin with what must never break, then work outward: contracts first, boundaries explicit, the happy path last.",
  },
  {
    id: "ai",
    kicker: "03 — AI & backend",
    from: "A model is a component.",
    to: "The system is the product.",
    body: "LLMs are only useful when wrapped in retrieval, validation, auth and observability. I focus on the plumbing that makes them dependable.",
  },
  {
    id: "prod",
    kicker: "04 — Production",
    from: "Working is not shipped.",
    to: "Shipped means operable.",
    body: "Typed boundaries, migrations, containers, logs you can read at 2am, and sensible defaults for security.",
  },
  {
    id: "learn",
    kicker: "05 — Learning",
    from: "Still compiling.",
    to: "Always a new dependency.",
    body: "Agents, orchestration with LangGraph, MCP, speech pipelines. I learn by building the smallest real thing that works.",
  },
] as const;
