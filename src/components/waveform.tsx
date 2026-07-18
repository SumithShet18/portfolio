"use client";

export function Waveform({
  variant = "divider",
  amplitude = 3,
}: {
  variant?: "divider" | "full";
  amplitude?: number;
}) {
  const bars = Array.from({ length: 60 }, (_, i) => {
    const h = Math.sin((i / 60) * Math.PI * 4) * amplitude + 1;
    return (
      <span
        key={i}
        className="block bg-muted/30"
        style={{
          width: 2,
          height: Math.max(1, Math.round(h)),
          marginRight: 3,
        }}
      />
    );
  });

  return (
    <div
      className="flex items-center"
      style={variant === "full" ? { height: "100%" } : { height: 8 }}
      aria-hidden="true"
    >
      {bars}
    </div>
  );
}
