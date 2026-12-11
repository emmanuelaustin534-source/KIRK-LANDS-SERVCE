"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { BookButton } from "@/components/ui/Button";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/cn";
import { useScrollPast } from "@/lib/useScrollPast";
import { isGroup, mainNav, type NavGroup } from "@/data/nav";

function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopGroup({ item, scrolled, pathname }: { item: NavGroup; scrolled: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLLIElement>(null);
  const active = isActive(pathname, item.href);

  const onKeyDown = (event: KeyboardEvent<HTMLLIElement>) => {
    if (event.key === "Escape") {
      setOpen(false);
      wrapper.current?.querySelector("button")?.focus();
    }
  };

  return (
    <li
      ref={wrapper}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!wrapper.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <div className="flex items-center">
        <Link
          href={item.href}
          aria-current={active ? "page" : undefined}
          className={cn(
            "rounded-full px-3 py-2 text-sm font-medium transition-colors",
            scrolled ? "text-navy-800 hover:bg-blue-50" : "text-white hover:bg-white/10",
            active && (scrolled ? "text-blue-600" : "text-accent"),
          )}
        >
          {item.label}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          aria-label={`${item.label} menu`}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "-ml-1.5 rounded-full p-1.5",
            scrolled ? "text-navy-800 hover:bg-blue-50" : "text-white hover:bg-white/10",
          )}
        >
          <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-1/2 z-50 w-72 -translate-x-1/2 pt-3"
          >
            <ul className="glass rounded-2xl p-2 shadow-lift">
              {item.children.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-xl px-3 py-2.5 text-sm font-medium text-navy-800 hover:bg-blue-50 hover:text-blue-600",
                      pathname === child.href && "bg-blue-50 text-blue-600",
                    )}
                  >
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Navbar() {
  const scrolled = useScrollPast(24);
  const pathname = usePathname();
  const [menuOpenFor, setMenuOpenFor] = useState<string | null>(null);
  // The menu closes by itself on navigation because it is only "open" for the path it was opened on.
  const menuOpen = menuOpenFor === pathname;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300",
          scrolled ? "glass shadow-card" : "bg-transparent",
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-20">
          <Logo variant={scrolled ? "dark" : "light"} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.map((item) =>
                isGroup(item) ? (
                  <DesktopGroup key={item.href} item={item} scrolled={scrolled} pathname={pathname} />
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className={cn(
                        "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                        scrolled ? "text-navy-800 hover:bg-blue-50" : "text-white hover:bg-white/10",
                        isActive(pathname, item.href) && (scrolled ? "text-blue-600" : "text-accent"),
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <MagneticWrap className="hidden lg:inline-flex">
              <BookButton size="sm" />
            </MagneticWrap>
            <button
              type="button"
              onClick={() => setMenuOpenFor(pathname)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className={cn(
                "flex size-11 items-center justify-center rounded-full lg:hidden",
                scrolled ? "text-navy-800 hover:bg-blue-50" : "text-white hover:bg-white/10",
              )}
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpenFor(null)} />
    </>
  );
}
