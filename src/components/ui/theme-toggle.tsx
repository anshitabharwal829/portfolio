"use client";
import { Monitor, Moon, Sun } from "lucide-react";
import { cycleTheme, nextThemePref, useThemePref } from "@/lib/use-theme";
import { cn } from "@/lib/cn";

const icons = { system: Monitor, light: Sun, dark: Moon } as const;

/** Three-state toggle: System → Light → Dark. */
export function ThemeToggle({ className }: { className?: string }) {
  const pref = useThemePref();
  const Icon = icons[pref];
  const label = `Theme: ${pref}. Switch to ${nextThemePref(pref)}`;
  return (
    <button onClick={cycleTheme} aria-label={label} title={label} className={cn("grid place-items-center", className)}>
      <Icon size={14} aria-hidden />
    </button>
  );
}
