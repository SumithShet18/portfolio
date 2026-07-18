"use client";

import { motion } from "framer-motion";

export function RevealText({
  children,
  as: Tag = "p",
  className,
}: {
  children: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
}) {
  // Keep multi-space collapses out; split on whitespace, rejoin with real gaps
  const words = children.trim().split(/\s+/);

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline">
          <span className="relative inline-block overflow-hidden align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: i * 0.04,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
