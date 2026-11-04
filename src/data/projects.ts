/**
 * Only the project NAMES are confirmed. Every other field is a placeholder
 * to be filled by the owner. Nothing here is a claim about the work.
 */
export interface ProjectSummary {
  id: string;
  name: string;
  oneLiner: string;
  confirmed: boolean;
}

export const projectIndex: ProjectSummary[] = [
  { id: "sentinelops", name: "SentinelOps", oneLiner: "TODO: one-line description", confirmed: false },
  { id: "asklake", name: "AskLake", oneLiner: "TODO: one-line description", confirmed: false },
  { id: "aiparkassist", name: "AIParkAssist", oneLiner: "TODO: one-line description", confirmed: false },
  { id: "chatbots", name: "AI chatbot systems", oneLiner: "TODO: one-line description", confirmed: false },
  { id: "auth", name: "Auth & authorization architecture", oneLiner: "TODO: one-line description", confirmed: false },
];
