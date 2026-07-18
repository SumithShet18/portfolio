export function Eyebrow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={`eyebrow text-accent ${className}`}>{children}</span>;
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="chip">{children}</span>;
}

export function Metric({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col border-l border-accent/20 pl-3">
      <span
        className="font-mono text-lg text-foreground tabular-nums"
        data-tnum
      >
        {value}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
        {label}
      </span>
    </div>
  );
}

export function StatCallout({
  value,
  label,
  accent = false,
}: {
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-col">
      <span
        className={
          accent
            ? "font-display text-5xl font-bold leading-none tracking-[-0.02em] text-gradient-accent sm:text-6xl"
            : "font-display text-5xl font-bold leading-none tracking-[-0.02em] text-foreground sm:text-6xl"
        }
        data-tnum
        style={{ fontVariationSettings: "'wght' 700" }}
      >
        {value}
      </span>
      <span className="mt-2 eyebrow text-muted">{label}</span>
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="eyebrow text-accent">{eyebrow}</p>}
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
