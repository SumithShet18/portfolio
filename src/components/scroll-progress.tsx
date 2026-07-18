"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <div
      className="fixed right-0 top-0 z-50 h-full w-[3px] bg-white/[0.04]"
      aria-hidden="true"
    >
      <motion.div
        className="h-full w-full origin-top bg-gradient-to-b from-accent via-accent-secondary to-accent-hot"
        style={{ scaleY }}
      />
    </div>
  );
}
