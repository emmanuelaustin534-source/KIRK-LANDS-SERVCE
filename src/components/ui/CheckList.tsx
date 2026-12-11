import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

/** A list with check icons in blue circles. */
export function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-ink">
          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <Check className="size-3.5" aria-hidden="true" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps. */
export function NumberedSteps({ items, dark }: { items: readonly string[]; dark?: boolean }) {
  return (
    <ol className="space-y-4">
      {items.map((item, index) => (
        <li key={item} className="flex items-start gap-4">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent font-display text-lg font-semibold text-navy-800">
            {index + 1}
          </span>
          <span className={cn("pt-1", dark ? "text-navy-100" : "text-ink")}>{item}</span>
        </li>
      ))}
    </ol>
  );
}
