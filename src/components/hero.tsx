"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { UvArrowButton, UvGradientButton, UvSocialLinks } from "@/components/uiverse";

const focus = [
  "Computer vision",
  "NLP / multimodal",
  "On-device ML",
  "MLOps",
];

function PortraitPanel() {
  return (
    <div className="mx-auto w-full max-w-sm lg:ml-auto lg:mr-0 lg:max-w-md">
      <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-surface-1/90 shadow-[0_28px_70px_-30px_rgba(0,0,0,0.75)] ring-1 ring-white/[0.04]">
        {/* Portrait — 4:5 headshot crop for portfolio use */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-2">
          {site.photo ? (
            <>
              <Image
                src={site.photo}
                alt={`Portrait of ${site.name}`}
                fill
                sizes="(max-width: 1024px) 24rem, 26rem"
                className="object-cover object-[center_18%]"
                priority
                quality={90}
              />
              {/* Soft bottom fade into card body */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface-1/90 to-transparent"
                aria-hidden
              />
            </>
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center gap-3"
              aria-hidden
            >
              <span className="flex h-28 w-28 items-center justify-center rounded-full bg-accent/10 ring-1 ring-accent/25">
                <span className="font-display text-5xl font-bold text-accent">
                  S
                </span>
              </span>
            </div>
          )}
        </div>

        <div className="border-t border-white/[0.06] px-5 py-4 sm:px-6">
          <Link
            href="/about"
            className="inline-flex text-sm text-accent transition-colors hover:text-accent-secondary"
          >
            About me →
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        <div className="mb-7 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/8 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Open to opportunities
          </span>
          <span className="inline-flex items-center rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
            Incoming · Flytium Drones
          </span>
        </div>

        <p className="eyebrow mb-3 text-accent-secondary">{site.role}</p>

        <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {site.name}
        </h1>

        <p className="mt-5 max-w-xl text-lg font-medium leading-snug text-foreground/90 sm:text-xl">
          I build ML systems that{" "}
          <span className="text-gradient">ship and hold</span> — trained for
          real constraints, not just demos.
        </p>

        <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
          Final-year AI/ML engineer at RVCE, Bengaluru. Incoming AIML and
          computer vision intern at{" "}
          <a
            href="https://www.flytiumdrones.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline decoration-white/15 underline-offset-2 transition-colors hover:text-accent hover:decoration-accent/40"
          >
            Flytium Drones
          </a>{" "}
          (from Aug 2026) — product software with an applied ML / CV focus.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <UvArrowButton href="/projects">View projects</UvArrowButton>
          <UvGradientButton href="/contact">Get in touch</UvGradientButton>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <UvSocialLinks />
          <span className="hidden h-6 w-px bg-white/10 sm:block" />
          <div className="flex flex-wrap gap-2">
            {focus.map((f) => (
              <span key={f} className="chip">
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5">
        <PortraitPanel />
      </div>
    </div>
  );
}
