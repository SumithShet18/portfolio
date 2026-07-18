"use client";

import { Hero } from "@/components/hero";
import { CanvasWaveform } from "@/components/canvas-waveform";

export function Beat01() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-16 pt-28 md:pt-32">
      <CanvasWaveform />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-background via-background/90 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background/80 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <Hero />
      </div>
    </section>
  );
}
