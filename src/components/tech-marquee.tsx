"use client";

import { motion } from "framer-motion";

const techs = [
  "PyTorch",
  "Computer Vision",
  "OpenCV",
  "YOLO",
  "Deep SORT",
  "EfficientNet",
  "Grad-CAM",
  "Transformers",
  "MentalBERT",
  "HuBERT",
  "Whisper",
  "Cross-Modal Fusion",
  "CNN / LSTM",
  "IEMOCAP eval",
  "FastAPI",
  "Docker",
  "TensorRT",
  "Jetson Nano",
  "Spark",
  "React",
  "MLOps",
];

export function TechMarquee() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />
      <motion.div
        className="flex w-max gap-10"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 32, ease: "linear", repeat: Infinity }}
      >
        {[...techs, ...techs].map((t, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.1em] text-muted/60"
          >
            <span className="h-1 w-1 rounded-full bg-accent/50" />
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
