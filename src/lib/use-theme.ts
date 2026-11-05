"use client";
import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";
export type ThemePref = "system" | Theme;

const KEY = "theme";
const order: ThemePref[] = ["system", "light", "dark"];
const media = () => matchMedia("(prefers-color-scheme: light)");
const resolve = (p: ThemePref): Theme => (p === "system" ? (media().matches ? "light" : "dark") : p);

function apply(p: ThemePref) {
  const el = document.documentElement;
  el.dataset.themePref = p;
  el.dataset.theme = resolve(p);
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-theme-pref"] });
  return () => mo.disconnect();
}

/** The theme actually in effect (resolved from the preference). */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, () => (document.documentElement.dataset.theme === "light" ? "light" : "dark"), () => "dark");
}

/** What the visitor chose: "system" follows the OS, otherwise a fixed theme. */
export function useThemePref(): ThemePref {
  return useSyncExternalStore(
    subscribe,
    () => {
      const p = document.documentElement.dataset.themePref;
      return p === "light" || p === "dark" ? p : "system";
    },
    () => "system",
  );
}

export function setThemePref(p: ThemePref) {
  apply(p);
  try { localStorage.setItem(KEY, p); } catch { /* storage unavailable */ }
}

export function nextThemePref(p: ThemePref): ThemePref {
  return order[(order.indexOf(p) + 1) % order.length];
}

export function cycleTheme() {
  const p = document.documentElement.dataset.themePref;
  setThemePref(nextThemePref(p === "light" || p === "dark" ? p : "system"));
}

/** Keep "system" live: re-resolve when the OS theme changes. Returns cleanup. */
export function syncSystemTheme() {
  const m = media();
  const on = () => { if (document.documentElement.dataset.themePref !== "light" && document.documentElement.dataset.themePref !== "dark") apply("system"); };
  m.addEventListener("change", on);
  return () => m.removeEventListener("change", on);
}
