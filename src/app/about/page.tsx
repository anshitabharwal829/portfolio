import type { Metadata } from "next";
import { Philosophy } from "@/components/sections/philosophy";
import { Credentials } from "@/components/sections/credentials";

export const metadata: Metadata = {
  title: "About",
  description: "Background, engineering philosophy, education and certifications of Anshita Bharwal.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <main id="main">
      <Philosophy />
      <Credentials />
    </main>
  );
}
