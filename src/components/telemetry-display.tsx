"use client";

const metrics = [
  { label: "Latency", value: "38ms" },
  { label: "Nodes", value: "5" },
  { label: "Model", value: "4.2MB" },
  { label: "Speedup", value: "6×" },
];

export function TelemetryDisplay() {
  return (
    <div className="glow-card corner-brackets rounded-xl p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="eyebrow text-accent">Live</span>
        <span className="eyebrow text-muted">· Pipeline Telemetry</span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/[0.06] bg-white/[0.04] sm:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-background/70 px-4 py-4">
            <span
              className="font-display text-xl font-bold leading-none tracking-[-0.02em] text-accent sm:text-2xl"
              data-tnum
              style={{ fontVariationSettings: "'wght' 700" }}
            >
              {m.value}
            </span>
            <span className="mt-1.5 block eyebrow text-muted">{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
