import type { Metadata } from "next";
import { Experience } from "@/components/sections/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Roles, internships and training: AI engineer and full-stack developer at Signity Software Solutions.",
  alternates: { canonical: "/experience" },
};

export default function Page() {
  return (
    <main id="main">
      <Experience />
    </main>
  );
}
