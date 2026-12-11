import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { SplitText } from "@/components/ui/SplitText";
import { cn } from "@/lib/cn";

interface PageHeroProps {
  title: string;
  intro?: string;
  eyebrow?: string;
  crumbs: readonly Crumb[];
  /** Buttons or links under the intro. */
  actions?: ReactNode;
  /** Small 3D object or illustration on the right. */
  visual?: ReactNode;
  children?: ReactNode;
}

/** Dark navy hero used at the top of every inner page. The navbar sits transparent on top of it. */
export function PageHero({ title, intro, eyebrow, crumbs, actions, visual, children }: PageHeroProps) {
  return (
    <section className="bg-night on-dark grain relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="container-page relative z-10">
        <Breadcrumbs items={crumbs} />
        <div className={cn("grid items-center gap-10", visual && "lg:grid-cols-2")}>
          <div>
            {eyebrow && (
              <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-accent uppercase">{eyebrow}</p>
            )}
            <SplitText
              as="h1"
              text={title}
              className="text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-6xl"
            />
            {intro && <p className="mt-5 max-w-xl text-lg text-navy-100">{intro}</p>}
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
            {children}
          </div>
          {visual && <div className="relative">{visual}</div>}
        </div>
      </div>
    </section>
  );
}
