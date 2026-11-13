/** Every top-level page. `key` is the bare-letter shortcut handled by the command palette. */
export const pages = [
  { href: "/about", label: "About", key: "a", hint: "Background, philosophy and credentials" },
  { href: "/experience", label: "Experience", key: "e", hint: "Roles, internships and training" },
  { href: "/projects", label: "Projects", key: "p", hint: "All projects and case studies" },
  { href: "/skills", label: "Skills", key: "s", hint: "Interactive map of the stack" },
  { href: "/lab", label: "Lab", key: "l", hint: "Try the Crop Advisor demo" },
  { href: "/activity", label: "Activity", key: "g", hint: "Live GitHub activity" },
  { href: "/ask", label: "Ask", key: "q", hint: "Ask the portfolio assistant" },
  { href: "/contact", label: "Contact", key: "c", hint: "Get in touch" },
  { href: "/resume", label: "Resume", key: "r", hint: "Print-friendly resume" },
] as const;

/** Header links: every page except the print-only resume. */
export const navItems = pages.filter((p) => p.href !== "/resume");
