"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { ToastProvider } from "@/components/ui/Toast";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ScrollRefresh } from "@/components/layout/ScrollRefresh";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <SmoothScroll />
        <ScrollRefresh />
        {children}
      </ToastProvider>
    </MotionConfig>
  );
}
