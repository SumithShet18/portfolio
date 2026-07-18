"use client";

import { useState } from "react";

/** Per-class F1 from EmotiSense IEMOCAP held-out test (README) */
const CLASS_F1: { emotion: string; f1: number; precision: number; recall: number }[] = [
  { emotion: "happy", f1: 0.73, precision: 0.87, recall: 0.63 },
  { emotion: "sad", f1: 0.68, precision: 0.69, recall: 0.67 },
  { emotion: "neutral", f1: 0.64, precision: 0.56, recall: 0.76 },
  { emotion: "angry", f1: 0.61, precision: 0.59, recall: 0.63 },
  { emotion: "frustrated", f1: 0.59, precision: 0.6, recall: 0.57 },
];

const ABLATION = [
  { label: "Audio only", value: 50.37 },
  { label: "Text only", value: 56.54 },
  { label: "Fusion head", value: 61.78 },
  { label: "Full fusion", value: 65.17 },
];

const emotionColor = (emotion: string) => {
  const colors: Record<string, string> = {
    happy: "#00ff88",
    sad: "#5b9aff",
    angry: "#ff6b9d",
    neutral: "#8b93a7",
    frustrated: "#ffb347",
  };
  return colors[emotion] ?? "#8b93a7";
};

export function EmotionChart() {
  const [tab, setTab] = useState<"f1" | "ablation">("f1");

  return (
    <div className="uv-shine-card rounded-xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-sm font-bold tracking-tight text-foreground">
            IEMOCAP held-out results
          </h3>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">
            EmotiSense · 5-class · Session 5 test
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("f1")}
            className={`chip ${tab === "f1" ? "chip-active" : ""}`}
          >
            Per-class F1
          </button>
          <button
            type="button"
            onClick={() => setTab("ablation")}
            className={`chip ${tab === "ablation" ? "chip-active" : ""}`}
          >
            Ablation
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-white/[0.06] bg-background/50 px-3 py-3">
          <p className="font-display text-xl font-bold text-accent" data-tnum>
            65.17%
          </p>
          <p className="mt-0.5 font-mono text-[9px] uppercase text-muted">
            Accuracy
          </p>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-background/50 px-3 py-3">
          <p className="font-display text-xl font-bold text-accent" data-tnum>
            64.90%
          </p>
          <p className="mt-0.5 font-mono text-[9px] uppercase text-muted">
            Macro F1
          </p>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-background/50 px-3 py-3 sm:col-span-1 col-span-2">
          <p className="font-display text-xl font-bold text-foreground" data-tnum>
            7,380
          </p>
          <p className="mt-0.5 font-mono text-[9px] uppercase text-muted">
            IEMOCAP utts
          </p>
        </div>
      </div>

      {tab === "f1" ? (
        <div className="mt-6 space-y-3">
          {CLASS_F1.map((row) => (
            <div key={row.emotion}>
              <div className="mb-1 flex items-center justify-between gap-2">
                <span
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: emotionColor(row.emotion) }}
                >
                  {row.emotion}
                </span>
                <span className="font-mono text-[11px] text-muted tabular-nums">
                  F1 {row.f1.toFixed(2)} · P {row.precision.toFixed(2)} · R{" "}
                  {row.recall.toFixed(2)}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${row.f1 * 100}%`,
                    backgroundColor: emotionColor(row.emotion),
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {ABLATION.map((row) => (
            <div key={row.label}>
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-foreground">
                  {row.label}
                </span>
                <span className="font-mono text-[11px] text-accent tabular-nums">
                  {row.value.toFixed(2)}%
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-500"
                  style={{ width: `${(row.value / 70) * 100}%` }}
                />
              </div>
            </div>
          ))}
          <p className="pt-2 font-mono text-[10px] leading-relaxed text-muted">
            Fusion beats single-modality and head-only baselines — both streams
            contribute under gated residual fusion.
          </p>
        </div>
      )}
    </div>
  );
}
