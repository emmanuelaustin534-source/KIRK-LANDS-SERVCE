import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Phone } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/data/site";

type Variant = "primary" | "secondary" | "outline" | "outline-dark" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,color,box-shadow,transform] duration-200 focus-visible:outline-offset-4 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  // Orange is reserved for the most important action. Text is navy for WCAG AA contrast.
  primary:
    "bg-accent text-navy-800 shadow-glow-orange hover:bg-accent-dark hover:text-navy-900",
  secondary: "bg-blue-500 text-white hover:bg-blue-600",
  outline: "border border-white/40 bg-white/5 text-white hover:bg-white/15",
  "outline-dark": "border border-navy-200 bg-white text-navy-800 hover:bg-blue-50",
  ghost: "text-blue-600 hover:bg-blue-50",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-6 text-base",
  lg: "h-14 px-8 text-base sm:text-lg",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ variant, size, className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

type LinkButtonProps = CommonProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

/** Internal link styled as a button. */
export function LinkButton({ href, variant, size, className, children, ...rest }: LinkButtonProps) {
  return (
    <Link href={href} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

interface BookButtonProps {
  size?: Size;
  variant?: Variant;
  className?: string;
  children?: ReactNode;
}

/** Every "Book Now" button on the site. Opens the live booking link in a new tab. */
export function BookButton({ size, variant = "primary", className, children }: BookButtonProps) {
  return (
    <a
      href={siteConfig.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses(variant, size, className)}
    >
      {children ?? "Book Now"}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Phone link with the correct tel: number. */
export function CallButton({ size, variant = "outline", className, children }: BookButtonProps) {
  return (
    <a href={siteConfig.phoneHref} className={buttonClasses(variant, size, className)}>
      <Phone className="size-4" aria-hidden="true" />
      {children ?? siteConfig.phoneDisplay}
    </a>
  );
}
