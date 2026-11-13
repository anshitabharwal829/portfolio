export type ProjectKind = "work" | "ml" | "web";

export interface StoryBlock { heading: string; body: string }

export interface Project {
  id: string; // also the URL slug: /projects/[id]
  name: string;
  kind: ProjectKind;
  stack: string[];
  oneLiner: string;
  featured?: boolean;
  /** Exact GitHub repo name under github.com/anshita1510 (public repos only). */
  repo?: string;
  /** Route of an interactive demo for this project. */
  demo?: string;
  /** Short left-to-right data/system flow shown as a diagram on the case-study page. Keep it to what the write-up states. */
  flow?: string[];
  /** Case-study write-up. Only blocks listed here render, so add more as you write them. */
  story?: StoryBlock[];
  /** Screenshots live in /public/projects/<id>/ — add { src, alt } and they appear on the case-study page. */
  screenshots?: { src: string; alt: string; width: number; height: number }[];
}

export const kinds: { id: ProjectKind | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "work", label: "Professional" },
  { id: "ml", label: "AI & ML" },
  { id: "web", label: "Web" },
];

/**
 * Every statement below comes from the resume. To deepen a case study, add blocks to
 * `story` (e.g. "Result" with real numbers) and drop screenshots into /public/projects/<id>/.
 */
export const projects: Project[] = [
  {
    id: "crop", name: "Crop & Fertilizer Recommendation System", kind: "ml", stack: ["Python", "ML"], featured: true,
    oneLiner: "Major project: a real-life model that recommends suitable crops and fertilizers.",
    repo: "Crop_Detection_Fertilizer_Recommendation_System-s", demo: "/lab",
    flow: ["Dataset", "ML model", "Crop & fertilizer recommendation"],
    story: [
      { heading: "Goal", body: "Build a real-life model that recommends suitable crops and fertilizers." },
      { heading: "Approach", body: "A Python machine learning project, developed as the major project of the B.Tech programme." },
      { heading: "Try it", body: "The Lab has an interactive Crop Advisor that shows the idea in the browser. It is a simplified demo, not the trained model." },
    ],
  },
  {
    id: "support", name: "Customer Support Agent Dashboard", kind: "work", stack: ["Next.js", "React", "TypeScript"], featured: true,
    oneLiner: "Live-chat agent workspace with a Customer Context Panel and real-time ticket data through shared hooks.",
    flow: ["Next.js UI", "Shared hooks", "Real-time ticket data"],
    story: [
      { heading: "What I built", body: "Built and maintained the live-chat agent workspace used for customer support." },
      { heading: "Customer Context Panel", body: "Integrated a Customer Context Panel with Lucide icons so agents see customer details alongside the conversation." },
      { heading: "Real-time data", body: "Wired real-time ticket data through shared hooks and a custom component library." },
    ],
  },
  {
    id: "workflow", name: "Workflow Builder", kind: "work", stack: ["React", "@xyflow/react", "Tailwind CSS", "Docker"], featured: true,
    oneLiner: "Theme-aware light and dark styling via CSS variables; strict-typing fixes that unblocked Docker builds.",
    flow: ["React + @xyflow/react UI", "CSS-variable theme", "Docker build"],
    story: [
      { heading: "Problem", body: "The interface had a hardcoded dark theme, and strict-typing TypeScript errors were breaking Docker builds." },
      { heading: "Approach", body: "Replaced the hardcoded theme with CSS-variable, theme-aware styling, and resolved the strict-typing errors." },
      { heading: "Outcome", body: "Consistent light and dark modes, and Docker builds that complete." },
    ],
  },
  {
    id: "lms", name: "Learning Management System", kind: "work", stack: ["Django"],
    oneLiner: "Traced a production server-rendering bug to None values injected into JavaScript.",
    flow: ["Django templates", "Server-rendered JavaScript", "Page behaviour"],
    story: [
      { heading: "Problem", body: "A production page misbehaved because of a server-rendering bug, alongside template syntax issues." },
      { heading: "Root cause", body: "Traced the bug to None values being injected into JavaScript by the server-rendered templates." },
      { heading: "Outcome", body: "Fixed the template syntax issues and restored correct page behaviour." },
    ],
  },
  {
    id: "plant", name: "Plant Disease Detection", kind: "ml", stack: ["Python", "ML"], repo: "Plant-Disease-Detection",
    oneLiner: "Detects plant diseases to support sustainable agriculture.",
    story: [{ heading: "Goal", body: "Detect plant diseases to support sustainable agriculture." }],
  },
  {
    id: "waste", name: "Waste Classification", kind: "ml", stack: ["Python", "CNN"], repo: "waste_classification_project",
    oneLiner: "Image classification model that sorts waste by category.",
    flow: ["Waste images", "CNN", "Waste category"],
    story: [{ heading: "Approach", body: "A convolutional neural network (CNN) that classifies images of waste by category." }],
  },
  {
    id: "aqi", name: "Air Quality Index Prediction", kind: "ml", stack: ["Python", "ML"], repo: "AQI_FinalProject",
    oneLiner: "Predicts AQI from environmental data.",
    flow: ["Environmental data", "ML model", "Predicted AQI"],
    story: [{ heading: "Goal", body: "Predict the Air Quality Index from environmental data." }],
  },
  {
    id: "health", name: "Healthcare Prediction for Diabetic Patients", kind: "ml", stack: ["Python", "ML"],
    oneLiner: "Predictive model for diabetes outcomes.",
    story: [{ heading: "Goal", body: "A predictive model for diabetes outcomes." }],
  },
  {
    id: "salary", name: "Salary Prediction for Software Developers", kind: "ml", stack: ["Python", "ML"], repo: "Software_Developer_Salary_Prediction_Project",
    oneLiner: "Regression model estimating developer salaries.",
    flow: ["Developer data", "Regression model", "Salary estimate"],
    story: [{ heading: "Approach", body: "A regression model that estimates software developer salaries." }],
  },
  {
    id: "shopping", name: "Shopping Trends Analysis", kind: "ml", stack: ["Python", "Data analysis"], repo: "Identifying_shopping_trens_AI-ML",
    oneLiner: "Identifies purchasing patterns and trends.",
    story: [{ heading: "Goal", body: "Identify purchasing patterns and trends in shopping data." }],
  },
  {
    id: "netflix", name: "Netflix Clone", kind: "web", stack: ["HTML", "CSS"], repo: "netflix_clone_project",
    oneLiner: "Responsive front-end replica of the Netflix interface.",
    story: [{ heading: "Approach", body: "A responsive front-end replica of the Netflix interface, built with HTML and CSS." }],
  },
];

export const projectById = (id: string) => projects.find((p) => p.id === id);
export const githubRepoUrl = (user: string, repo: string) => `https://github.com/${user}/${repo}`;
