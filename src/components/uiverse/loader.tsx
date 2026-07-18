import { cn } from "@/lib/utils";

/** Uiverse.io by aryamitra06 — bar equalizer loader */
export function UvLoader({
  className,
  label = "Loading",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn("flex flex-col items-center gap-3", className)}
      role="status"
    >
      <div className="uv-loader" aria-hidden>
        <span className="uv-bar" />
        <span className="uv-bar" />
        <span className="uv-bar" />
      </div>
      {label && (
        <span className="uv-label font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          {label}
        </span>
      )}
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function UvPageLoader({ label = "Routing…" }: { label?: string }) {
  return (
    <div className="uv-page-loader" role="status" aria-live="polite">
      <UvLoader label={label} />
    </div>
  );
}
