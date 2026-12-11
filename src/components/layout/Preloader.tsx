"use client";

import { useEffect } from "react";
import { Logo } from "@/components/ui/Logo";
import { PRELOAD_STORAGE_KEY } from "@/lib/preload";

/** Branded preloader. Shown once per session. Without JavaScript it stays hidden. */
export function Preloader() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("preload")) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = window.setTimeout(() => root.classList.add("preload-out"), reduced ? 200 : 1500);
    const remove = window.setTimeout(
      () => {
        root.classList.remove("preload", "preload-out");
        try {
          sessionStorage.setItem(PRELOAD_STORAGE_KEY, "1");
        } catch {
          /* storage unavailable, ignore */
        }
      },
      reduced ? 300 : 2200,
    );
    return () => {
      window.clearTimeout(hold);
      window.clearTimeout(remove);
    };
  }, []);

  return (
    <div className="preloader bg-night on-dark" aria-hidden="true">
      <div className="flex flex-col items-center gap-8">
        <Logo asLink={false} variant="light" className="scale-125" />
        <div className="preloader-route">
          <span />
        </div>
      </div>
    </div>
  );
}
