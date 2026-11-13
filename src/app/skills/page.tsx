import type { Metadata } from "next";
import { Universe } from "@/components/sections/universe";

export const metadata: Metadata = {
  title: "Skills",
  description: "Interactive map of the technologies Anshita Bharwal works with and how they connect.",
  alternates: { canonical: "/skills" },
};

export default function Page() {
  return (
    <main id="main">
      <Universe />
    </main>
  );
}
