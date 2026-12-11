import type { CSSProperties, ElementType } from "react";
import { cn } from "@/lib/cn";

interface SplitTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  /** Delay before the first word, in seconds. */
  delay?: number;
  id?: string;
}

/**
 * Word-by-word headline reveal. Runs on CSS alone (transform only), so it works before hydration,
 * and prefers-reduced-motion switches it off. The full text stays in the DOM for screen readers.
 */
export function SplitText({ text, as: Tag = "span", className, delay = 0.1, id }: SplitTextProps) {
  const words = text.split(" ");
  return (
    <Tag id={id} className={className} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden="true" className="split-mask">
          <span
            className={cn("split-word")}
            style={{ "--i": index, "--base": `${delay}s` } as CSSProperties}
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
