"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Page transition: a quick fade only. No transform is used on purpose, because a transformed
 * ancestor would break the pinned "Journey" section (position: fixed inside transforms).
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
