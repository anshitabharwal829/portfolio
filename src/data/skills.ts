export type DomainId = "ai" | "backend" | "frontend" | "data" | "cloud" | "core";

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
  { id: "ai", label: "AI / ML & Data", color: "var(--d-ai)" },
  { id: "backend", label: "Backend", color: "var(--d-backend)" },
  { id: "frontend", label: "Frontend", color: "var(--d-frontend)" },
  { id: "data", label: "Databases", color: "var(--d-data)" },
  { id: "cloud", label: "Tools & DevOps", color: "var(--d-cloud)" },
  { id: "core", label: "Core CS", color: "var(--d-core)" },
];

export const techs: Tech[] = [
  { id: "ml", name: "Python ML", domain: "ai", purpose: "Training models that learn from data.", usage: "Eight applied projects: crop, disease, AQI, healthcare and salary prediction.", related: ["python", "predictive", "analysis", "cnn"], projects: ["crop", "plant", "aqi", "health", "salary"] },
  { id: "cnn", name: "CNN", domain: "ai", purpose: "Neural networks for image data.", usage: "Image classification for waste sorting.", related: ["ml", "python"], projects: ["waste"] },
  { id: "predictive", name: "Predictive modelling", domain: "ai", purpose: "Forecasting outcomes from historical data.", usage: "Regression and prediction models for AQI, diabetes outcomes and salaries.", related: ["ml", "analysis"], projects: ["aqi", "health", "salary"] },
  { id: "analysis", name: "Data analysis", domain: "ai", purpose: "Finding patterns in raw data.", usage: "Purchasing patterns and trends in shopping data.", related: ["ml", "predictive", "python"], projects: ["shopping"] },

  { id: "python", name: "Python", domain: "backend", purpose: "The language of the AI ecosystem.", usage: "ML projects, data analysis and Django services.", related: ["django", "ml", "analysis"], projects: ["crop", "plant", "waste", "aqi", "health", "salary", "shopping"] },
  { id: "django", name: "Django", domain: "backend", purpose: "Batteries-included web framework.", usage: "Fixed templates and a server-rendering bug in a production LMS.", related: ["python", "rdbms"], projects: ["lms"] },
  { id: "java", name: "Java", domain: "backend", purpose: "Typed, object-oriented language.", usage: "Data structures and algorithms practice.", related: ["dsa", "oop"], projects: [] },

  { id: "react", name: "React", domain: "frontend", purpose: "Component-based UI.", usage: "Agent dashboard and the @xyflow/react workflow builder.", related: ["next", "ts", "tailwind", "js"], projects: ["support", "workflow"] },
  { id: "next", name: "Next.js", domain: "frontend", purpose: "Full-stack React framework.", usage: "The live-chat agent workspace.", related: ["react", "ts", "tailwind"], projects: ["support"] },
  { id: "ts", name: "TypeScript", domain: "frontend", purpose: "Static types for JavaScript.", usage: "Resolved strict-typing errors that were breaking Docker builds.", related: ["react", "next", "js"], projects: ["support", "workflow"] },
  { id: "js", name: "JavaScript", domain: "frontend", purpose: "The language of the browser.", usage: "Interactive interfaces; debugged server-injected values.", related: ["ts", "react", "html"], projects: ["lms"] },
  { id: "html", name: "HTML & CSS", domain: "frontend", purpose: "Structure and styling of the web.", usage: "Responsive Netflix interface clone.", related: ["js", "tailwind"], projects: ["netflix"] },
  { id: "tailwind", name: "Tailwind CSS", domain: "frontend", purpose: "Utility-first styling.", usage: "CSS-variable, theme-aware light and dark modes.", related: ["react", "next", "html"], projects: ["workflow"] },

  { id: "dbms", name: "DBMS", domain: "data", purpose: "How data is stored, queried and kept consistent.", usage: "Core coursework and project data modelling.", related: ["rdbms"], projects: [] },
  { id: "rdbms", name: "RDBMS", domain: "data", purpose: "Relational tables, keys and joins.", usage: "Relational data behind Django applications.", related: ["dbms", "django"], projects: [] },

  { id: "git", name: "Git & GitHub", domain: "cloud", purpose: "Version control and collaboration.", usage: "Daily branching and review workflow.", related: ["docker"], projects: [] },
  { id: "docker", name: "Docker", domain: "cloud", purpose: "Reproducible containers.", usage: "Kept the workflow builder's Docker builds green.", related: ["git", "ts"], projects: ["workflow"] },

  { id: "dsa", name: "DSA", domain: "core", purpose: "Data structures and algorithms.", usage: "Practised in Java (Apna College course).", related: ["java", "oop"], projects: [] },
  { id: "oop", name: "OOP", domain: "core", purpose: "Modelling software as interacting objects.", usage: "Foundation across Java and Python.", related: ["java", "dsa"], projects: [] },
];
