import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { CropAdvisor } from "@/components/lab/crop-advisor";

export const metadata: Metadata = {
  title: "Lab: Crop Advisor",
  description: "Interactive crop and fertilizer recommendation demo based on the Crop & Fertilizer Recommendation System project.",
  alternates: { canonical: "/lab" },
};

export default function LabPage() {
  return (
    <main id="main" className="mx-auto max-w-7xl px-6 pb-28 pt-36 md:px-10">
      <SectionLabel index="Lab">Crop Advisor</SectionLabel>
      <h1 className="t-title mt-8 max-w-[18ch]">Try the idea, not just read about it.</h1>
      <p className="mt-6 max-w-xl text-dim">
        Move the sliders for soil nutrients and climate to see which crops fit and what fertilizer adjustments might help. It is a
        browser demo of the approach behind the{" "}
        <Link href="/projects/crop" className="inline-flex items-center gap-1 text-fg underline decoration-line underline-offset-4 hover:text-signal">Crop &amp; Fertilizer Recommendation System<ArrowUpRight size={12} aria-hidden /></Link>.
      </p>
      <div className="mt-14"><CropAdvisor /></div>
    </main>
  );
}
