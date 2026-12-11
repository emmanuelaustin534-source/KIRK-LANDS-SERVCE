import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Dark navy gradient section. */
  dark?: boolean;
  /** White background instead of the page surface colour. */
  white?: boolean;
  "aria-labelledby"?: string;
}

export function Section({ children, className, id, dark, white, ...rest }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-16 sm:py-20 lg:py-24",
        dark ? "bg-night on-dark" : white ? "bg-white" : "bg-surface",
        className,
      )}
      {...rest}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

interface HeadingProps {
  eyebrow?: string;
  title: string;
  text?: string;
  dark?: boolean;
  align?: "left" | "center";
  id?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({ eyebrow, title, text, dark, align = "left", id, as: Tag = "h2" }: HeadingProps) {
  return (
    <div className={cn("mb-10 max-w-2xl sm:mb-14", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-xs font-semibold tracking-[0.22em] uppercase",
            dark ? "text-blue-200" : "text-blue-600",
          )}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={cn(
          "text-3xl leading-tight font-semibold sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-white" : "text-navy-800",
        )}
      >
        {title}
      </Tag>
      {text && (
        <p className={cn("mt-4 text-base sm:text-lg", dark ? "text-navy-100" : "text-ink-muted")}>
          {text}
        </p>
      )}
    </div>
  );
}

/** Small tag used for [SUGGESTED] style labels, badges and chips. */
export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700",
        className,
      )}
    >
      {children}
    </span>
  );
}
