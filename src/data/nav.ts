export const sections = [
  { id: "hero", label: "Start", key: "h" },
  { id: "philosophy", label: "Philosophy", key: "p" },
  { id: "universe", label: "Universe", key: "u" },
  { id: "contact", label: "Contact", key: "c" },
] as const; // extended as Projects / Lab / Journey / Contact land
export type SectionId = (typeof sections)[number]["id"];
