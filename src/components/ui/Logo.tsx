import Link from "next/link";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/data/site";

interface LogoProps {
  /** "light" = white wordmark for dark backgrounds. "dark" = navy wordmark for light backgrounds. */
  variant?: "light" | "dark";
  className?: string;
  asLink?: boolean;
}

/**
 * LOGO SLOT. Currently a text wordmark. To use the client's real logo, replace the contents of
 * this component with an <Image> pointing at /images/logo-light.svg and /images/logo-dark.svg.
 */
export function Logo({ variant = "light", className, asLink = true }: LogoProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 40 40"
        className="size-9 shrink-0 sm:size-10"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="40" height="40" rx="11" fill={variant === "light" ? "#0B5FFF" : "#0A2647"} />
        <path
          d="M9 29 C 14 29, 15 13, 20 13 S 26 27, 31 27"
          fill="none"
          stroke="#fff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="31" cy="27" r="3" fill="#FF7A00" />
      </svg>
      <span
        className={cn(
          "font-display text-lg leading-none font-semibold tracking-tight sm:text-xl",
          variant === "light" ? "text-white" : "text-navy-800",
        )}
      >
        Kirkland JP
        <span className="block text-[0.62rem] font-medium tracking-[0.28em] uppercase opacity-80 sm:text-[0.66rem]">
          Services
        </span>
      </span>
    </span>
  );

  if (!asLink) return content;
  return (
    <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-flex rounded-lg">
      {content}
    </Link>
  );
}
