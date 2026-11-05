"use client";
import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button onClick={() => window.print()} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-signal px-6 font-medium text-ink">
      <Printer size={16} aria-hidden /> Print / Save as PDF
    </button>
  );
}
