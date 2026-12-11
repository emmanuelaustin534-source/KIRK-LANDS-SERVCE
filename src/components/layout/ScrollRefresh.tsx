"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { registerGsap, ScrollTrigger } from "@/lib/gsap";

/** Refreshes ScrollTrigger after route changes and once web fonts have loaded. */
export function ScrollRefresh() {
  const pathname = usePathname();

  useEffect(() => {
    registerGsap();
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    registerGsap();
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
