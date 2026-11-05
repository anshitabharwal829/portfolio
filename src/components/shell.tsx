"use client";
import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ReadyProvider } from "@/components/providers/ready";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { Cursor } from "@/components/ui/cursor";
import { Intro } from "@/components/sections/intro";
import { Nav } from "@/components/sections/nav";
import { CommandPalette } from "@/components/sections/command-palette";
import { syncSystemTheme } from "@/lib/use-theme";

/**
 * Persistent client shell (mounted once in the root layout): providers + chrome that
 * survive navigation between pages. The boot intro only plays when the very first
 * page is the home page.
 */
export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [boot] = useState(() => pathname === "/");
  const [palette, setPalette] = useState(false);
  useEffect(() => syncSystemTheme(), []);
  return (
    <ReadyProvider initial={!boot}>
      <SmoothScroll>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-signal focus:px-5 focus:py-3 focus:text-ink">Skip to content</a>
        <Cursor />
        {boot && <Intro />}
        <Nav onOpenPalette={() => setPalette(true)} />
        <CommandPalette open={palette} setOpen={setPalette} />
        {children}
      </SmoothScroll>
    </ReadyProvider>
  );
}
