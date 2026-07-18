import Link from "next/link";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { Spotlight } from "@/components/spotlight";
import { Counter } from "@/components/counter";
import { UvTipChip } from "@/components/uiverse";

function ExternalLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] uppercase tracking-wider text-muted transition-colors hover:text-accent"
        >
          GitHub ↗
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] uppercase tracking-wider text-accent transition-colors hover:text-accent-secondary"
        >
          Live demo ↗
        </a>
      )}
    </div>
  );
}

export function FeaturedCard({ project }: { project: Project }) {
  return (
    <Spotlight>
      {/* Card is a div — never nest <a> inside the case-study Link */}
      <article className="uv-shine-card group relative flex flex-col p-6 transition-transform duration-300 sm:p-8">
        <div className="relative z-[1] flex flex-wrap items-start justify-between gap-3">
          <span className="chip chip-active !border-accent/30">
            {project.domain}
          </span>
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-xs text-muted tabular-nums"
              data-tnum
            >
              {project.year}
            </span>
            <span
              className={
                project.status === "shipped" ? "chip chip-active" : "chip"
              }
            >
              {project.status}
            </span>
          </div>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="relative z-[1] mt-6 block outline-none"
        >
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            {project.tagline}
          </p>
        </Link>

        {project.metrics.length > 0 && (
          <div className="uv-metric-strip relative z-[1] mt-8">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <span
                  className="relative z-[1] font-mono text-base text-accent tabular-nums sm:text-lg"
                  data-tnum
                >
                  <Counter value={m.value} />
                </span>
                <span className="relative z-[1] mt-0.5 block font-mono text-[9px] uppercase tracking-wider text-muted sm:text-[10px]">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="relative z-[1] mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((s) => (
              <UvTipChip
                key={s}
                label={s}
                tip={`Stack · ${s}`}
                className="!cursor-default"
              />
            ))}
          </div>
          <div className="flex flex-col items-end gap-2">
            <ExternalLinks project={project} />
            <Link
              href={`/projects/${project.slug}`}
              className="eyebrow text-muted transition-all hover:text-accent group-hover:translate-x-1 group-hover:text-accent"
            >
              Case study →
            </Link>
          </div>
        </div>
      </article>
    </Spotlight>
  );
}

function StatusDot({ status }: { status: Project["status"] }) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center gap-1.5 eyebrow",
        status === "shipped" ? "text-accent" : "text-muted",
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "shipped" ? "bg-accent live-dot" : "bg-muted",
        )}
      />
      {status}
    </span>
  );
}

export function SecondaryCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col px-3 py-4 transition-all duration-200 hover:bg-white/[0.03] sm:px-4">
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-baseline gap-3">
            <span className="shrink-0 font-mono text-xs text-muted/70 tabular-nums">
              {project.year}
            </span>
            <h4 className="truncate font-display text-sm font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover:text-accent">
              {project.title}
            </h4>
          </div>
          <StatusDot status={project.status} />
        </div>

        <p className="mt-2 text-xs leading-relaxed text-muted">
          {project.tagline}
        </p>
        {project.stack.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 6).map((s) => (
              <span
                key={s}
                className="border border-white/[0.06] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted/70"
              >
                {s}
              </span>
            ))}
          </div>
        )}
      </Link>
      {(project.github || project.liveUrl) && (
        <div className="mt-3">
          <ExternalLinks project={project} />
        </div>
      )}
    </article>
  );
}
