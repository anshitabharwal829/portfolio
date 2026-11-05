"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

type Source = { title: string; href: string };
type Msg = { role: "user" | "assistant"; content: string; sources?: Source[]; mode?: "ai" | "search" };

const suggestions = [
  "What has Anshita built with Docker?",
  "Tell me about the Signity experience",
  "Which projects use machine learning?",
  "What certifications are listed?",
];

export function Chat() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const end = useRef<HTMLDivElement>(null);

  async function ask(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: question }];
    setMsgs(next); setQ(""); setError(""); setBusy(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Request failed");
      setMsgs([...next, { role: "assistant", content: data.answer, sources: data.sources, mode: data.mode }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
      setTimeout(() => end.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }), 50);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div role="log" aria-live="polite" aria-label="Conversation" className="min-h-64 space-y-8">
        {!msgs.length && (
          <div>
            <p className="t-label mb-4">Try asking</p>
            <ul className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <li key={s}><button onClick={() => ask(s)} className="min-h-11 rounded-full border border-line px-4 text-sm text-dim transition-colors hover:border-dim hover:text-fg">{s}</button></li>
              ))}
            </ul>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : ""}>
            {m.role === "user" ? (
              <p className="max-w-[85%] rounded-sm border border-line bg-ink-2 px-4 py-3 text-sm">{m.content}</p>
            ) : (
              <div>
                <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>
                {!!m.sources?.length && (
                  <p className="t-label mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
                    Sources {m.sources.map((s) => <Link key={s.href + s.title} href={s.href} className="inline-flex min-h-8 items-center text-signal underline-offset-4 hover:underline">{s.title}</Link>)}
                  </p>
                )}
                {m.mode === "search" && <p className="t-label mt-3 text-faint">Showing the most relevant facts (AI answers are not enabled on this deployment).</p>}
              </div>
            )}
          </div>
        ))}
        {busy && <p className="t-label" role="status">Thinking…</p>}
        {error && <p role="alert" className="text-sm text-signal">{error}</p>}
        <div ref={end} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="sticky bottom-6 mt-10 flex items-center gap-2 rounded-full border border-line bg-ink-2 py-2 pl-6 pr-2 shadow-lg">
        <label htmlFor="ask-input" className="sr-only">Your question</label>
        <input id="ask-input" value={q} onChange={(e) => setQ(e.target.value)} maxLength={500} placeholder="Ask about projects, skills, experience…"
          className="min-h-11 flex-1 bg-transparent text-sm outline-none placeholder:text-faint" autoComplete="off" />
        <button type="submit" disabled={busy || !q.trim()} aria-label="Send question" className="grid size-11 place-items-center rounded-full bg-signal text-ink transition-opacity disabled:opacity-40">
          <ArrowUp size={18} aria-hidden />
        </button>
      </form>
      <p className="t-label mt-4 text-center text-faint">Answers use only what is published on this site.</p>
    </div>
  );
}
