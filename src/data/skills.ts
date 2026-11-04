export type DomainId = "ai" | "backend" | "frontend" | "data" | "cloud";

export interface Domain {
  id: DomainId;
  label: string;
  color: string;
}

export interface Tech {
  id: string;
  name: string;
  domain: DomainId;
  purpose: string;
  usage: string; // how I use it, kept to stated interests; refine with real detail
  related: string[];
  projects: string[]; // project ids from data/projects.ts
}

export const domains: Domain[] = [
  { id: "ai", label: "AI & ML", color: "#ffb347" },
  { id: "backend", label: "Backend", color: "#6fd3e8" },
  { id: "frontend", label: "Frontend", color: "#c9b6ff" },
  { id: "data", label: "Data", color: "#8fe3a4" },
  { id: "cloud", label: "Cloud & DevOps", color: "#ff8f8f" },
];

// TODO(anshita): `usage` lines are generic; replace with how you actually used each tool.
export const techs: Tech[] = [
  { id: "llm", name: "LLM integrations", domain: "ai", purpose: "Adding language-model reasoning to applications.", usage: "Wrapping model calls behind typed service boundaries with validation.", related: ["rag", "agents", "langchain", "node"], projects: ["asklake", "chatbots"] },
  { id: "rag", name: "RAG", domain: "ai", purpose: "Grounding model answers in your own documents.", usage: "Ingest → chunk → embed → retrieve → generate.", related: ["llm", "vector", "langchain", "postgres"], projects: ["asklake"] },
  { id: "agents", name: "AI agents", domain: "ai", purpose: "Models that plan and call tools toward a goal.", usage: "Tool-calling loops with guardrails.", related: ["langgraph", "mcp", "llm"], projects: ["sentinelops"] },
  { id: "langchain", name: "LangChain", domain: "ai", purpose: "Composable building blocks for LLM apps.", usage: "Chains, retrievers and loaders.", related: ["llm", "rag", "langgraph"], projects: [] },
  { id: "langgraph", name: "LangGraph", domain: "ai", purpose: "Stateful graphs for multi-step agent workflows.", usage: "Explicit agent state machines.", related: ["agents", "langchain"], projects: [] },
  { id: "vector", name: "Vector DBs", domain: "ai", purpose: "Similarity search over embeddings.", usage: "Storing and querying document embeddings.", related: ["rag", "postgres"], projects: ["asklake"] },
  { id: "mcp", name: "MCP", domain: "ai", purpose: "A standard way to expose tools and data to models.", usage: "Connecting models to tools through a common protocol.", related: ["agents", "node"], projects: [] },
  { id: "speech", name: "STT / TTS", domain: "ai", purpose: "Voice in, voice out.", usage: "Speech pipelines around LLM conversations.", related: ["llm", "python"], projects: ["chatbots"] },

  { id: "node", name: "Node.js", domain: "backend", purpose: "JavaScript runtime for servers.", usage: "APIs and services.", related: ["express", "nestjs", "ts", "rest"], projects: [] },
  { id: "express", name: "Express", domain: "backend", purpose: "Minimal HTTP framework.", usage: "Lean REST services.", related: ["node", "rest"], projects: [] },
  { id: "nestjs", name: "NestJS", domain: "backend", purpose: "Structured, modular server framework.", usage: "Modular services with dependency injection and guards.", related: ["node", "ts", "auth", "prisma"], projects: ["auth"] },
  { id: "python", name: "Python", domain: "backend", purpose: "The language of the AI ecosystem.", usage: "AI pipelines and services.", related: ["django", "langchain"], projects: [] },
  { id: "django", name: "Django", domain: "backend", purpose: "Batteries-included web framework.", usage: "Data-heavy backends.", related: ["python", "postgres", "rest"], projects: [] },
  { id: "rest", name: "REST APIs", domain: "backend", purpose: "Resource-oriented HTTP interfaces.", usage: "Explicit contracts and versioning.", related: ["node", "express", "django", "auth"], projects: [] },
  { id: "auth", name: "Auth architecture", domain: "backend", purpose: "Identity, sessions and authorization.", usage: "Hashing, token lifecycles, role-based access.", related: ["nestjs", "redis", "rest"], projects: ["auth"] },

  { id: "react", name: "React", domain: "frontend", purpose: "Component-based UI.", usage: "Interfaces and state.", related: ["next", "ts", "tailwind"], projects: [] },
  { id: "next", name: "Next.js", domain: "frontend", purpose: "Full-stack React framework.", usage: "Routing, rendering, SEO.", related: ["react", "ts", "tailwind"], projects: [] },
  { id: "ts", name: "TypeScript", domain: "frontend", purpose: "Static types for JavaScript.", usage: "Typed boundaries end to end.", related: ["react", "next", "node", "nestjs"], projects: [] },
  { id: "tailwind", name: "Tailwind CSS", domain: "frontend", purpose: "Utility-first styling.", usage: "Design-token driven UI.", related: ["react", "next"], projects: [] },

  { id: "postgres", name: "PostgreSQL", domain: "data", purpose: "Relational database.", usage: "Source of truth.", related: ["prisma", "django", "vector"], projects: [] },
  { id: "prisma", name: "Prisma", domain: "data", purpose: "Typed ORM and migrations.", usage: "Schema-first data access.", related: ["postgres", "nestjs", "ts"], projects: [] },
  { id: "redis", name: "Redis", domain: "data", purpose: "In-memory store.", usage: "Caching and session/token state.", related: ["auth", "node"], projects: [] },

  { id: "docker", name: "Docker", domain: "cloud", purpose: "Reproducible containers.", usage: "Same artifact from laptop to prod.", related: ["aws", "linux"], projects: [] },
  { id: "aws", name: "AWS", domain: "cloud", purpose: "Cloud infrastructure.", usage: "Hosting and managed services.", related: ["docker", "linux"], projects: [] },
  { id: "linux", name: "Linux", domain: "cloud", purpose: "Where servers live.", usage: "Daily driver and deployment target.", related: ["docker", "aws", "git"], projects: [] },
  { id: "git", name: "Git", domain: "cloud", purpose: "Version control.", usage: "Branching and review workflow.", related: ["linux"], projects: [] },
];
