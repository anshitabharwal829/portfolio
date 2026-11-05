/** Scroll targets on the home page (also used by the command palette and keyboard shortcuts). */
export const sections = [
  { id: "hero", label: "Start", key: "h" },
  { id: "philosophy", label: "About", key: "a" },
  { id: "experience", label: "Experience", key: "e" },
  { id: "projects", label: "Projects", key: "p" },
  { id: "universe", label: "Skills", key: "s" },
  { id: "credentials", label: "Credentials", key: "d" },
  { id: "contact", label: "Contact", key: "c" },
] as const;
export type SectionId = (typeof sections)[number]["id"];

/** Separate pages. */
export const pages = [
  { href: "/projects", label: "Projects", hint: "All projects and case studies" },
  { href: "/lab", label: "Lab", hint: "Try the Crop Advisor demo" },
  { href: "/activity", label: "Activity", hint: "Live GitHub activity" },
  { href: "/ask", label: "Ask", hint: "Ask the portfolio assistant" },
  { href: "/resume", label: "Resume", hint: "Print-friendly resume" },
] as const;

/** Primary navigation: `section` items scroll on the home page, `href` items are routes. */
export type NavItem = { label: string; section?: SectionId; href?: string };
export const navItems: NavItem[] = [
  { label: "About", section: "philosophy" },
  { label: "Experience", section: "experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", section: "universe" },
  { label: "Lab", href: "/lab" },
  { label: "Activity", href: "/activity" },
  { label: "Ask", href: "/ask" },
  { label: "Contact", section: "contact" },
];
