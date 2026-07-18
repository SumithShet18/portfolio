"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion";

const links = [
  {
    href: "/projects",
    label: "Projects",
    teaser: "Shipped systems. Measured latency. Broken and rebuilt.",
    meta: "10 systems",
    accent: "accent" as const,
  },
  {
    href: "/about",
    label: "About",
    teaser: "Education, stack, and the longer story behind the work.",
    meta: "RVCE · AIML",
    accent: "violet" as const,
  },
  {
    href: "/contact",
    label: "Contact",
    teaser: "Open for ML engineering, computer vision, and applied AI roles.",
    meta: "Get in touch",
    accent: "accent" as const,
  },
];

const accentMap = {
  accent: "group-hover:border-accent/40 group-hover:shadow-[0_0_40px_-12px_rgba(46,230,166,0.35)]",
  violet:
    "group-hover:border-accent-secondary/40 group-hover:shadow-[0_0_40px_-12px_rgba(139,92,246,0.35)]",
  hot: "group-hover:border-accent-hot/40 group-hover:shadow-[0_0_40px_-12px_rgba(255,107,157,0.3)]",
};

const textAccent = {
  accent: "group-hover:text-accent",
  violet: "group-hover:text-accent-secondary",
  hot: "group-hover:text-accent-hot",
};

export function ExploreNav() {
  return (
    <section className="relative px-6 pb-28 pt-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-accent">Explore</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Where to next
              </h2>
            </div>
            <p className="hidden max-w-xs text-right text-sm text-muted sm:block">
              Four doors. Pick one — or hit ⌘K.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {links.map((l, i) => (
            <Reveal key={l.href}>
              <Link
                href={l.href}
                className={`group glow-card corner-brackets relative flex h-full flex-col justify-between rounded-xl p-6 transition-all duration-300 sm:p-8 ${accentMap[l.accent]}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted/60">
                      0{i + 1}
                    </span>
                    <span className="chip !py-0.5">{l.meta}</span>
                  </div>
                  <h3
                    className={`mt-5 font-display text-2xl font-bold tracking-tight text-foreground transition-colors ${textAccent[l.accent]}`}
                  >
                    {l.label}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                    {l.teaser}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <span className="eyebrow text-muted transition-colors group-hover:text-foreground">
                    Enter
                  </span>
                  <span
                    className={`font-display text-xl text-muted transition-all duration-300 group-hover:translate-x-1 ${textAccent[l.accent]}`}
                  >
                    →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
