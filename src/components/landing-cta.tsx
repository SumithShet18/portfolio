"use client";

import { Reveal } from "@/components/motion";
import { UvArrowButton, UvGradientButton, UvSocialLinks } from "@/components/uiverse";

export function LandingCta() {
  return (
    <section className="relative px-6 pb-28 pt-8 sm:pb-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="uv-shine-card uv-liquid corner-brackets overflow-hidden p-8 sm:p-12">
            <div className="uv-dot-grid pointer-events-none absolute inset-0 opacity-30" />

            <div className="relative z-[1] grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="eyebrow text-accent">Contact</p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Let&apos;s build something that{" "}
                  <span className="text-gradient">works</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  Final-year AIML at RVCE · Incoming AIML/CV intern at Flytium
                  Drones · open to roles and collaborations in ML, computer
                  vision, NLP, and MLOps.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <UvArrowButton href="/contact">Contact me</UvArrowButton>
                  <UvGradientButton href="/projects">See the work</UvGradientButton>
                </div>
              </div>

              <div className="lg:col-span-4 lg:justify-self-end">
                <p className="eyebrow mb-4 text-muted">Elsewhere</p>
                <UvSocialLinks size="lg" />
                <p className="mt-5 font-mono text-[10px] uppercase tracking-wider text-muted/60">
                  Bengaluru · UTC+5:30
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
