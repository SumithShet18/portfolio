"use client";

import {
  experience,
  formatExperienceRange,
  isIncoming,
} from "@/lib/experience";
import { Reveal } from "@/components/motion";

export function LandingExperience() {
  if (experience.length === 0) return null;

  return (
    <section className="relative px-6 py-16 sm:py-20">
      <div className="divider-glow absolute left-0 right-0 top-0" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="eyebrow text-accent">Experience</p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Where I&apos;m building next
          </h2>
        </Reveal>

        <div className="mt-8 space-y-4">
          {experience.map((exp) => {
            const incoming = isIncoming(exp);
            return (
              <Reveal key={exp.company + exp.role}>
                <article className="rounded-2xl border border-white/[0.1] bg-surface-1/60 p-6 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.6)] sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={
                        incoming ? "chip chip-active" : "chip chip-active"
                      }
                    >
                      {incoming ? "Incoming" : "Current"}
                    </span>
                    <span className="font-mono text-[11px] text-muted tabular-nums">
                      {formatExperienceRange(exp)}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-foreground transition-colors hover:text-accent"
                        >
                          {exp.company}
                        </a>
                      </p>
                    </div>
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:text-accent"
                    >
                      Website ↗
                    </a>
                  </div>

                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                    {exp.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.focus.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
