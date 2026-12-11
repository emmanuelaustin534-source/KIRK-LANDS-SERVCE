"use client";

import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/cn";
import { getLenis } from "@/lib/lenis";
import { useScrollPast } from "@/lib/useScrollPast";

export function BackToTop() {
  const visible = useScrollPast(900);

  const goTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={goTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed right-4 bottom-20 z-[60] flex size-11 items-center justify-center rounded-full bg-navy-800 text-white shadow-lift transition-[opacity,transform] duration-300 hover:bg-blue-600 lg:right-6 lg:bottom-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
