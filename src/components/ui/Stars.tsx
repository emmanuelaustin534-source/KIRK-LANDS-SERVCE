import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

/** Five-star display. Decorative icons plus a text label for screen readers. */
export function Stars({ rating = 5, className }: { rating?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)}>
      <span className="sr-only">{rating} out of 5 stars</span>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={cn("size-4", i < rating ? "fill-accent text-accent" : "text-line-strong")}
        />
      ))}
    </span>
  );
}
