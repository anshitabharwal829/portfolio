import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/section-label";
import { Chat } from "@/components/ask/chat";

export const metadata: Metadata = {
  title: "Ask",
  description: "Ask a question about Anshita Bharwal's experience, projects and skills.",
  alternates: { canonical: "/ask" },
};

export default function AskPage() {
  return (
    <main id="main" className="mx-auto max-w-7xl px-6 pb-28 pt-36 md:px-10">
      <SectionLabel index="Ask">Assistant</SectionLabel>
      <h1 className="t-title mt-8 max-w-[18ch]">Ask anything about the work.</h1>
      <p className="mt-6 max-w-xl text-dim">An assistant that answers from this portfolio&apos;s own content, with links to where each fact lives.</p>
      <div className="mt-14"><Chat /></div>
    </main>
  );
}
