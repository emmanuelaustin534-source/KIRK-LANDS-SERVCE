"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SceneHost } from "@/components/three/SceneHost";
import { JourneyScene } from "@/components/three/scenes";
import { JourneyPoster } from "@/components/three/posters";
import { journeyStore } from "@/components/three/journeyStore";
import { FlipCard } from "@/components/ui/FlipCard";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Section";
import { registerGsap, ScrollTrigger } from "@/lib/gsap";
import { useMinWidth, usePrefersReducedMotion, useQualityTier } from "@/lib/quality";
import { steps } from "@/data/steps";

const SECTION_LABEL =
  "Animated 3D journey: floating glass cards for booking, a confirmation badge, an aeroplane crossing the sky, airport runway lights, and a car arriving at a lit pickup point.";

function stepFor(progress: number): number {
  if (progress < 0.33) return 0;
  if (progress < 0.75) return 1;
  return 2;
}

/** Desktop: the section pins and scroll drives the 3D camera. */
function PinnedJourney() {
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const lastStep = useRef(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const gsap = registerGsap();
    const section = root.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=380%",
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          journeyStore.progress = self.progress;
          const next = stepFor(self.progress);
          if (next !== lastStep.current) {
            lastStep.current = next;
            setStep(next);
          }
        },
      });
      if (bar.current) {
        gsap.fromTo(
          bar.current,
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "+=380%", scrub: true } },
        );
      }
    }, section);

    return () => {
      ctx.revert();
      journeyStore.progress = 0;
    };
  }, []);

  const active = steps[step];

  return (
    <section ref={root} aria-label="The Journey: how it works" className="bg-night on-dark relative h-dvh overflow-hidden">
      <SceneHost scene={JourneyScene} poster={<JourneyPoster />} className="absolute inset-0" label={SECTION_LABEL} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900/70 via-transparent to-navy-900/50" />

      <div className="container-page relative z-10 flex h-full flex-col justify-between py-24 sm:py-28">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-accent uppercase">The Journey</p>
          <h2 className="mt-2 text-3xl font-semibold text-white sm:text-5xl">How It Works</h2>
        </div>

        <div className="flex items-end justify-between gap-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="glass-dark max-w-md rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Icon name={active.icon} className="size-6" />
                </span>
                <span className="font-display text-4xl font-semibold text-white/40">0{active.id}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">{active.title}</h3>
              <p className="mt-2 text-lg text-navy-100">{active.text}</p>
            </motion.div>
          </AnimatePresence>

          <ol aria-hidden="true" className="hidden flex-col gap-3 sm:flex">
            {steps.map((item) => (
              <li key={item.id} className="flex items-center gap-3 text-sm font-semibold text-white">
                <span className={item.id === active.id ? "size-3 rounded-full bg-accent" : "size-3 rounded-full bg-white/30"} />
                {item.title}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-1.5 bg-white/10">
        <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
      </div>
    </section>
  );
}

/** Mobile, reduced motion and no-WebGL: no pinning, three simple stacked cards. */
function StackedJourney() {
  return (
    <section aria-labelledby="journey-heading" className="bg-night on-dark relative overflow-hidden py-16 sm:py-24">
      <div className="absolute inset-0 opacity-60" aria-hidden="true">
        <JourneyPoster />
      </div>
      <div className="container-page relative z-10">
        <SectionHeading dark eyebrow="The Journey" id="journey-heading" title="How It Works" text="Three simple steps from booking to your front door." />
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((item) => (
            <li key={item.id}>
              <FlipCard step={item} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The Journey section. Picks the pinned 3D version or the stacked fallback at runtime. */
export function Journey() {
  const tier = useQualityTier();
  const wide = useMinWidth(768);
  const reduced = usePrefersReducedMotion();
  const pinned = tier !== "static" && wide && !reduced;
  return pinned ? <PinnedJourney /> : <StackedJourney />;
}
