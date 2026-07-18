"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

/**
 * Keep first paint visible. Animate only a light enter — never leave
 * the tree at opacity:0 on the server (that looks like a "blank site").
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <motion.div
      key={path}
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
