"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

/** `ready` flips true when the intro finishes; hero choreography keys off it. */
const Ctx = createContext({ ready: false, setReady: (() => {}) as (v: boolean) => void });
export const useReady = () => useContext(Ctx);

export function ReadyProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  return <Ctx.Provider value={{ ready, setReady }}>{children}</Ctx.Provider>;
}
