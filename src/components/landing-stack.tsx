"use client";

import { TechMarquee } from "@/components/tech-marquee";
import { Reveal } from "@/components/motion";

export function LandingStack() {
  return (
    <section className="relative px-6 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow text-accent">Stack</p>
              <h2 className="mt-2 font-display text-xl font-bold tracking-tight sm:text-2xl">
                Tools I actually ship with
              </h2>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted/60">
              PyTorch · TensorRT · YOLO · Docker · more
            </p>
          </div>
        </Reveal>
        <TechMarquee />
      </div>
    </section>
  );
}
