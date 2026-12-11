"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import type { Step } from "@/data/steps";

/**
 * 3D flip card for the How It Works steps. Hover or focus flips it on desktop,
 * tap or Enter flips it on touch screens. All the text is also in the front face.
 */
export function FlipCard({ step }: { step: Step }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="perspective-1000 group">
      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        aria-pressed={flipped}
        aria-label={`Step ${step.id}: ${step.title}. ${step.text} Press to show more detail.`}
        className="relative block h-64 w-full cursor-pointer text-left"
      >
        <span
          className={cn(
            "preserve-3d absolute inset-0 block transition-transform duration-700 ease-out motion-reduce:transition-none",
            flipped && "rotate-y-180",
          )}
        >
          <span className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-white/15 bg-white/10 p-6 shadow-lift backdrop-blur-md">
            <span className="flex items-center justify-between">
              <span className="flex size-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Icon name={step.icon} className="size-6" />
              </span>
              <span className="font-display text-5xl font-semibold text-white/30">0{step.id}</span>
            </span>
            <span>
              <span className="block font-display text-2xl font-semibold text-white">{step.title}</span>
              <span className="mt-2 block text-navy-100">{step.text}</span>
            </span>
          </span>
          <span className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-center rounded-3xl bg-white p-6 shadow-lift">
            <span className="text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase">
              Step {step.id}
            </span>
            <span className="mt-2 block font-display text-xl font-semibold text-navy-800">{step.title}</span>
            <span className="mt-3 block text-ink-muted">{step.detail}</span>
          </span>
        </span>
      </button>
    </div>
  );
}
