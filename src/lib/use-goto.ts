"use client";
import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useScrollTo } from "@/components/providers/smooth-scroll";

/** Go to a home-page section: smooth-scroll when already home, otherwise navigate to `/#id`. */
export function useGoSection() {
  const pathname = usePathname();
  const router = useRouter();
  const scrollTo = useScrollTo();
  return useCallback((id: string) => {
    if (pathname === "/") {
      if (id !== "hero" && location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
      scrollTo(`#${id}`);
    } else {
      router.push(id === "hero" ? "/" : `/#${id}`);
    }
  }, [pathname, router, scrollTo]);
}
