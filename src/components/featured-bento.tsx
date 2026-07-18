"use client";

import Link from "next/link";
import { projects } from "@/lib/projects";
import { Reveal } from "@/components/motion";
import { Counter } from "@/components/counter";
import { Spotlight } from "@/components/spotlight";
import { UvGradientButton } from "@/components/uiverse";

const featured = projects.filter((p) => p.featured).slice(0, 3);

export function FeaturedBento() {
  if (featured.length === 0) return null;

  const [hero, ...rest] = featured;

  return (
    <section className="relative px-6 py-20 sm:py-28">
      <div className="divider-glow absolute left-0 right-0 top-0" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-accent">Featured systems</p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Shipped. Measured.{" "}
                <span className="text-gradient-accent">Held.</span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="btn-ghost !min-h-10 !px-4 !py-2 text-[10px]"
            >
              All projects →
            </Link>
          </div>
        </Reveal>

        <div className="bento-grid">
          {/* Hero card — spans 2×2 on desktop */}
          <Reveal className="bento-span-2 bento-span-2-row">
            <Spotlight>
              <Link
                href={`/projects/${hero.slug}`}
                className="uv-shine-card corner-brackets group flex h-full min-h-[280px] flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="chip chip-active">{hero.domain}</span>
                    <span className="font-mono text-[10px] text-muted tabular-nums">
                      {hero.year}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-3xl">
                    {hero.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                    {hero.tagline}
                  </p>
                </div>

                {hero.metrics.length > 0 && (
                  <div className="uv-metric-strip mt-8">
                    {hero.metrics.map((m) => (
                      <div key={m.label}>
                        <p
                          className="relative z-[1] font-mono text-base text-accent tabular-nums sm:text-lg"
                          data-tnum
                        >
                          <Counter value={m.value} />
                        </p>
                        <p className="relative z-[1] mt-0.5 font-mono text-[9px] uppercase tracking-wider text-muted">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {hero.stack.slice(0, 3).map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="eyebrow text-muted transition-all group-hover:translate-x-1 group-hover:text-accent">
                    Case →
                  </span>
                </div>
              </Link>
            </Spotlight>
          </Reveal>

          {rest.map((p, i) => (
            <Reveal
              key={p.slug}
              className={i === 0 ? "bento-span-2" : "bento-span-2"}
            >
              <Link
                href={`/projects/${p.slug}`}
                className="uv-shine-card group flex h-full min-h-[180px] flex-col justify-between p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="chip">{p.domain.split(" ")[0]}</span>
                    <span className="font-mono text-[10px] text-muted">
                      {p.year}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight transition-colors group-hover:text-accent sm:text-xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {p.tagline}
                  </p>
                </div>
                {p.metrics.length > 0 && (
                  <div className="mt-4 flex gap-4 border-t border-white/[0.06] pt-3">
                    {p.metrics.slice(0, 2).map((m) => (
                      <div key={m.label}>
                        <p className="font-mono text-sm text-accent tabular-nums">
                          {m.value}
                        </p>
                        <p className="font-mono text-[9px] uppercase text-muted">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </Link>
            </Reveal>
          ))}

          {/* CTA tile */}
          <Reveal className="bento-span-2">
            <div className="uv-liquid corner-brackets flex h-full min-h-[140px] flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="eyebrow text-accent">Open for roles</p>
                <p className="mt-2 font-display text-lg font-bold tracking-tight sm:text-xl">
                  Hire an edge-first ML engineer
                </p>
                <p className="mt-1 text-xs text-muted">
                  Latency budgets. Production pipelines. Sub-hour reply.
                </p>
              </div>
              <UvGradientButton href="/contact">Contact →</UvGradientButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
