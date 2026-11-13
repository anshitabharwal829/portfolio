import type { Metadata } from "next";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Anshita Bharwal by email, LinkedIn or GitHub.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <main id="main">
      <Contact />
    </main>
  );
}
