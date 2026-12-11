"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Stars } from "@/components/ui/Stars";
import { testimonials } from "@/data/testimonials";

/** Testimonials slider. Buttons and dots are keyboard accessible. */
export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const current = testimonials[index];

  const go = (next: number) => setIndex((next + count) % count);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative rounded-[2rem] border border-line bg-white p-8 shadow-card sm:p-12">
        <Quote className="absolute top-6 right-6 size-10 text-blue-100 sm:size-14" aria-hidden="true" />
        <div aria-live="polite" className="min-h-48">
          <AnimatePresence mode="wait">
            <motion.figure
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
            >
              <Stars rating={current.rating} />
              <blockquote className="mt-5 font-display text-2xl leading-snug font-medium text-navy-800 sm:text-3xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold text-navy-800">{current.name}</span>
                {current.title && <span className="text-ink-muted">, {current.title}</span>}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous review"
          className="flex size-11 items-center justify-center rounded-full border border-line-strong bg-white text-navy-800 hover:bg-blue-50"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <div className="flex gap-2" role="group" aria-label="Choose a review">
          {testimonials.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show review ${i + 1} of ${count}`}
              aria-current={i === index}
              className="flex size-6 items-center justify-center"
            >
              <span className={i === index ? "h-2.5 w-7 rounded-full bg-blue-500" : "size-2.5 rounded-full bg-line-strong"} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next review"
          className="flex size-11 items-center justify-center rounded-full border border-line-strong bg-white text-navy-800 hover:bg-blue-50"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
