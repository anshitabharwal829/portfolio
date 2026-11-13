/** Single source of truth for identity. Edit here; no component holds copy. */
export const profile = {
  name: "Anshita Bharwal",
  role: "AI Engineer | Full-Stack Developer",
  headline: ["I build intelligent systems", "that make complex things", "simple."],
  summary:
    "AI engineer and full-stack developer shipping production web apps in React, Next.js and Django, backed by eight applied machine learning projects.",
  about:
    "I build real-time dashboards, workflow interfaces and learning platforms, and I debug the hard parts: frontend, build and server-rendering issues. Alongside that I've built eight applied Python ML projects and completed AI, cybersecurity and sustainability programmes with Microsoft and IBM.",
  location: "Jalandhar, Punjab, India",
  /** Shown as a badge in the hero and contact section. Set `open: false` to hide it. */
  availability: { open: true, label: "Open to opportunities" },
  githubUser: "anshita1510",
  email: "anshitabharwal@gmail.com",
  phone: "+91 xxxxxxxxxx",
  links: {
    github: "https://github.com/anshita1510",
    linkedin: "https://www.linkedin.com/in/er-anshita-bharwal-ab220b2bb/",
    resume: "/resume.pdf",
  },
  siteUrl: "https://example.com", // TODO: production domain (used for metadata, sitemap, OG image)
  stats: [
    { value: "8", label: "Applied ML projects" },
    { value: "3", label: "Production apps shipped" },
    { value: "9", label: "Certifications" },
    { value: "4", label: "Internships & trainings" },
  ],
} as const;

export const philosophy = [
  {
    id: "simple",
    kicker: "01 — Mindset",
    from: "Complexity is a given.",
    to: "Making it legible is the job.",
    body: "Live-chat workspaces, workflow builders, learning platforms: real systems are messy. I treat clarity as a deliverable, in the interface, the data flow and the code.",
  },
  {
    id: "debug",
    kicker: "02 — Debugging",
    from: "Patch the symptom.",
    to: "Trace it to the root cause.",
    body: "I once traced a production server-rendering bug in a Django LMS to None values being injected into JavaScript. Finding where it starts beats fixing where it shows.",
  },
  {
    id: "ai",
    kicker: "03 — Applied AI",
    from: "A model is a component.",
    to: "The system is the product.",
    body: "Eight Python ML projects, from crop recommendation to air quality prediction, each aimed at a real-world question rather than a leaderboard.",
  },
  {
    id: "prod",
    kicker: "04 — Production",
    from: "Working is not shipped.",
    to: "Shipped means it builds.",
    body: "Strict TypeScript, theme-aware styling and Docker builds that pass. I fixed typing errors that were breaking a workflow builder's Docker pipeline.",
  },
  {
    id: "learn",
    kicker: "05 — Learning",
    from: "Still compiling.",
    to: "Always a new dependency.",
    body: "NPTEL, AWS, ISRO, Microsoft and IBM programmes, plus the habit of building the smallest real thing that works.",
  },
] as const;

export const experience = [
  {
    id: "signity",
    role: "AI Engineer / Full-Stack Developer",
    org: "Signity Software Solutions Pvt. Ltd.",
    period: "Nov 2025 — Present",
    points: [
      { title: "Customer support agent dashboard", stack: "Next.js · React · TypeScript", text: "Built and maintained the live-chat agent workspace, integrating a Customer Context Panel with Lucide icons and wiring real-time ticket data through shared hooks and a custom component library." },
      { title: "Workflow builder", stack: "React · @xyflow/react · Tailwind CSS · Docker", text: "Replaced a hardcoded dark theme with CSS-variable, theme-aware styling for consistent light and dark modes, and resolved strict-typing TypeScript errors that were breaking Docker builds." },
      { title: "Learning management system", stack: "Django", text: "Fixed template syntax issues and traced a production server-rendering bug to None values being injected into JavaScript, restoring correct page behaviour." },
      { title: "Salesforce Account Engagement (Pardot)", stack: "Salesforce", text: "Upgraded the connector from V1 to V2 and audited the environment after the upgrade." },
    ],
  },
  {
    id: "bharatlinkr",
    role: "Campus Ambassador",
    org: "Bharatlinkr",
    period: "",
    points: [{ title: "Campus representation", stack: "", text: "Represent Bharatlinkr on campus and promote its programs to students." }],
  },
] as const;

export const training = [
  { name: "AI: Transformative Learning", org: "Techsakham with Microsoft (Virtual)", duration: "4 weeks" },
  { name: "Cyber Security", org: "IBM SkillsBuild", duration: "" },
  { name: "AI Green Skills", org: "Microsoft Edunet", duration: "6 weeks" },
  { name: "Python (Machine Learning) Training", org: "Hopping Minds, Mohali", duration: "45 days" },
] as const;

export const education = [
  { name: "B.Tech, Computer Science & Engineering", org: "Lyallpur Khalsa College Technical Campus, Jalandhar", period: "2022 — 2026", note: "" },
  { name: "Class XII", org: "Govt. Girls Sen. Sec. School, Jalandhar", period: "2021 — 2022", note: "92.2%" },
  { name: "Class X", org: "New St. Soldier Sen. Sec. Public School, Jalandhar", period: "2019 — 2020", note: "A+" },
] as const;

/** Certifications with issuer and track (used by the badge wall). `label` is the canonical text used everywhere else. */
export const certificationDetails = [
  { label: "Cloud Computing (NPTEL)", issuer: "NPTEL", track: "Cloud" },
  { label: "AWS course", issuer: "AWS", track: "Cloud" },
  { label: "Elements of AI", issuer: "Elements of AI", track: "AI & Data" },
  { label: "ISRO course", issuer: "ISRO", track: "Science" },
  { label: "Java with DSA (Apna College)", issuer: "Apna College", track: "Programming" },
  { label: "Web Development (Apna College)", issuer: "Apna College", track: "Programming" },
  { label: "Python (Hopping Minds)", issuer: "Hopping Minds", track: "AI & Data" },
  { label: "Cisco Packet Tracer Networking Academy", issuer: "Cisco", track: "Networking" },
  { label: "Big Data Analytics", issuer: "", track: "AI & Data" },
] as const;
export const certifications = certificationDetails.map((c) => c.label);

/** Milestones, all taken from the education and experience records above. */
export const journey = [
  { year: "2019", title: "Class X", note: "A+" },
  { year: "2021", title: "Class XII", note: "92.2%" },
  { year: "2022", title: "B.Tech begins", note: "Computer Science & Engineering" },
  { year: "2025", title: "First role", note: "Signity Software Solutions" },
  { year: "2026", title: "B.Tech completes", note: "Lyallpur Khalsa College" },
] as const;

export const achievements = [
  { place: "1st", text: "Quiz competition, LKCTC" },
  { place: "2nd", text: "PowerPoint Presentation, HMV College" },
  { place: "2nd", text: "Science Quiz, DAV College" },
] as const;
