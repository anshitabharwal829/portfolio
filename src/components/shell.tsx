"use client";
import { useState, type ReactNode } from "react";
import { ReadyProvider } from "@/components/providers/ready";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { Cursor } from "@/components/ui/cursor";
import { Intro } from "@/components/sections/intro";
import { Nav } from "@/components/sections/nav";
import { CommandPalette } from "@/components/sections/command-palette";

/** Client shell: providers + persistent chrome. Page content is passed as children (stays server-rendered where possible). */
export function Shell({ children }: { children: ReactNode }) {
  const [palette, setPalette] = useState(false);
  return (
    <ReadyProvider>
      <SmoothScroll>
        <a href="#philosophy" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-signal focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
        <Cursor />
        <Intro />
        <Nav onOpenPalette={() => setPalette(true)} />
        <CommandPalette open={palette} setOpen={setPalette} />
        {children}
      </SmoothScroll>
    </ReadyProvider>
  );
}
