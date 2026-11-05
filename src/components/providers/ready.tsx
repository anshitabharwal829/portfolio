"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

/** `ready` flips true when the intro finishes; hero choreography keys off it. */
const Ctx = createContext({ ready: false, setReady: (() => {}) as (v: boolean) => void });
export const useReady = () => useContext(Ctx);

/** `initial` is true when no intro plays (e.g. landing directly on a sub-page). */
export function ReadyProvider({ children, initial = false }: { children: ReactNode; initial?: boolean }) {
  const [ready, setReady] = useState(initial);
  return <Ctx.Provider value={{ ready, setReady }}>{children}</Ctx.Provider>;
}
