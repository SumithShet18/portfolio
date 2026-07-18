"use client";

import { Reveal } from "@/components/motion";

export function ThesisSection() {
  return (
    <section className="relative px-6 py-16 sm:py-24">
      <div className="divider-glow absolute left-0 right-0 top-0" />
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="uv-liquid corner-brackets p-8 sm:p-12">
            <p className="eyebrow mb-5 text-accent">How I work</p>
            <blockquote className="font-display text-xl font-medium leading-relaxed tracking-tight text-foreground sm:text-2xl sm:leading-relaxed">
              I like problems where the numbers are real — a model that has to
              hit{" "}
              <span className="text-gradient-accent">38ms on a Jetson</span>,
              not a leaderboard score.
            </blockquote>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              I start from a frozen baseline and earn every layer I unfreeze
              from there. Most of the actual work is deciding what needs to
              change, not what could be added.
            </p>

            <div className="mt-8 grid gap-4 border-t border-white/[0.06] pt-6 sm:grid-cols-3">
              {[
                {
                  k: "Model",
                  v: "The right architecture for the constraint, not the newest paper",
                },
                {
                  k: "Data",
                  v: "Pipelines built to reproduce, not just to work once",
                },
                {
                  k: "Inference",
                  v: "Tuned for the hardware it runs on, not a benchmark GPU",
                },
              ].map((row) => (
                <div key={row.k}>
                  <p className="eyebrow text-accent">{row.k}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {row.v}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
