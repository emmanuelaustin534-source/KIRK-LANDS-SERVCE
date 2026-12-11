"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { BookButton, CallButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { setScrollLocked } from "@/lib/lenis";
import { isGroup, mainNav } from "@/data/nav";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Full-screen animated menu for phones and tablets. Closes on Escape and on link click. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    setScrollLocked(true);
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      setScrollLocked(false);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-night on-dark fixed inset-0 z-[80] flex flex-col overflow-y-auto lg:hidden"
        >
          <div className="container-page flex h-16 shrink-0 items-center justify-between sm:h-20">
            <Logo variant="light" />
            <button
              ref={closeButton}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="container-page flex-1 pt-4 pb-10">
            <ul className="space-y-1">
              {mainNav.map((item, index) => {
                const delay = 0.05 + index * 0.04;
                if (isGroup(item)) {
                  const isOpen = expanded === item.href;
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay, duration: 0.35 }}
                    >
                      <div className="flex items-center justify-between border-b border-white/10">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="flex-1 py-4 font-display text-2xl font-semibold text-white"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-label={`Show ${item.label} links`}
                          onClick={() => setExpanded(isOpen ? null : item.href)}
                          className="flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10"
                        >
                          <ChevronDown
                            className={cn("size-5 transition-transform", isOpen && "rotate-180")}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                      {isOpen && (
                        <ul className="space-y-0.5 py-2 pl-3">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={onClose}
                                className="block rounded-lg px-3 py-2.5 text-base text-navy-100 hover:bg-white/10 hover:text-white"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.li>
                  );
                }
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay, duration: 0.35 }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="block border-b border-white/10 py-4 font-display text-2xl font-semibold text-white"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <BookButton size="lg" className="w-full" />
              <CallButton size="lg" className="w-full" />
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
