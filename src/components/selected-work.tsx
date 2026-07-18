"use client";

import Link from "next/link";
import { projects } from "@/lib/projects";
import { Reveal } from "@/components/motion";
import { Counter } from "@/components/counter";
import { UvArrowButton } from "@/components/uiverse";

const selected = projects.filter((p) => p.featured).slice(0, 3);

export function SelectedWork() {
  return (
    <section className="relative px-6 py-20 sm:py-28">
      <div className="divider-glow absolute left-0 right-0 top-0" />

      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="eyebrow text-accent">Selected work</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Systems with{" "}
                <span className="text-gradient-accent">real numbers</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Featured from{" "}
                <a
                  href="https://github.com/SumithShet18"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent transition-colors hover:text-accent-secondary"
                >
                  github.com/SumithShet18
                </a>{" "}
                — CardioEdge, EmotiSense, and EIPR-Agent.
              </p>
            </div>
            <Link
              href="/projects"
              className="btn-ghost !min-h-10 !px-4 !py-2 text-[10px]"
            >
              All projects →
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 space-y-4">
          {selected.map((project, i) => (
            <Reveal key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="uv-shine-card group grid gap-6 p-6 transition-transform duration-300 sm:grid-cols-12 sm:p-8"
              >
                <div className="relative z-[1] sm:col-span-1">
                  <span className="font-mono text-xs text-muted/50 tabular-nums">
                    0{i + 1}
                  </span>
                </div>

                <div className="relative z-[1] sm:col-span-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="chip chip-active">{project.domain}</span>
                    <span className="font-mono text-[10px] text-muted">
                      {project.year}
                    </span>
                    <span
                      className={
                        project.status === "shipped"
                          ? "chip text-accent"
                          : "chip"
                      }
                    >
                      {project.status}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                    {project.tagline}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-[1] flex flex-col justify-between sm:col-span-5">
                  {project.metrics.length > 0 ? (
                    <div className="grid grid-cols-3 gap-3">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-lg border border-white/[0.06] bg-background/40 px-3 py-3"
                        >
                          <p
                            className="font-mono text-sm font-semibold text-accent tabular-nums sm:text-base"
                            data-tnum
                          >
                            <Counter value={m.value} />
                          </p>
                          <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-muted">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-muted">{project.summary}</p>
                  )}
                  <span className="mt-6 eyebrow text-muted transition-all group-hover:translate-x-1 group-hover:text-accent sm:self-end">
                    Read case study →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex justify-center">
            <UvArrowButton href="/projects">Browse full portfolio</UvArrowButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
