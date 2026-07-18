"use client";

import { useEffect, useRef, useState } from "react";

type Stage = {
  label: string;
  description: string;
  detail?: string;
};

function useScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const tick = () => {
            const rect = el.getBoundingClientRect();
            const wh = window.innerHeight;
            const p = Math.max(
              0,
              Math.min(1, (wh - rect.top) / (rect.height + wh)),
            );
            setProgress(p);
            raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return { ref, progress };
}

function VerticalPipeline({ stages }: { stages: Stage[] }) {
  const { ref, progress } = useScrollProgress();
  const [hovered, setHovered] = useState<number | null>(null);
  const N = stages.length;
  const h = 80;
  const totalHeight = N * h + 40;
  const visibleCount = Math.min(N, Math.floor(progress * (N + 1)));

  return (
    <div ref={ref} className="w-full">
      <svg
        viewBox={`0 0 400 ${totalHeight + 60}`}
        className="w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pulse-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={totalHeight}>
            <stop offset="0" stopColor="#4FE3C1" stopOpacity="0.6" />
            <stop offset="1" stopColor="#4FE3C1" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <path
          d={`M 50 0 L 50 ${totalHeight}`}
          stroke="currentColor"
          className="text-white/[0.06]"
          strokeWidth="1.5"
          fill="none"
        />

        <path
          d={`M 50 0 L 50 ${totalHeight}`}
          stroke="url(#pulse-line)"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray={totalHeight}
          strokeDashoffset={totalHeight * (1 - Math.min(1, progress * 1.05))}
          style={{ transition: "stroke-dashoffset 0.1s linear" }}
        />

        {stages.map((stage, i) => {
          const y = 20 + i * h;
          const revealed = i < visibleCount;
          const isActive = i === visibleCount - 1 && progress < 1;
          const isHovered = hovered === i;

          return (
            <g
              key={stage.label}
              opacity={revealed ? 1 : 0.2}
              style={{ cursor: revealed ? "pointer" : "default" }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <circle
                cx={50}
                cy={y}
                r={isHovered ? 16 : 14}
                fill={revealed ? "#0F1011" : "none"}
                stroke={isHovered ? "#e4e7eb" : revealed ? "#4FE3C1" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
                strokeWidth={isHovered ? 2 : 1.5}
              />
              <text
                x={50}
                y={y + 4.5}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fontFamily="Geist Mono, monospace"
                fill={revealed ? "#4FE3C1" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
              >
                {String(i + 1).padStart(2, "0")}
              </text>

              {isActive && (
                <circle
                  cx={50}
                  cy={y}
                  r={18}
                  fill="none"
                  stroke="#4FE3C1"
                  strokeWidth="1"
                >
                  <animate
                    attributeName="r"
                    values="16;20;16"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.4;0.1;0.4"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              <text
                x={80}
                y={y - 2}
                fontSize="13"
                fontWeight="600"
                fontFamily="Space Grotesk, sans-serif"
                fill={revealed ? "#e4e7eb" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
              >
                {stage.label}
              </text>
              <text
                x={80}
                y={y + 12}
                fontSize="11"
                fontFamily="Geist Mono, monospace"
                fill={revealed ? "#a8b0ba" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
              >
                {stage.description}
              </text>

              {isHovered && stage.detail && revealed && (
                <g>
                  <rect
                    x={250}
                    y={y - 12}
                    width={140}
                    height={36}
                    fill="#141516"
                    stroke="#4FE3C1"
                    strokeWidth="1"
                    rx={0}
                  />
                  <text
                    x={255}
                    y={y + 10}
                    fontSize="9"
                    fontFamily="Geist Mono, monospace"
                    fill="#a8b0ba"
                  >
                    {stage.detail.length > 38
                      ? stage.detail.slice(0, 38) + "…"
                      : stage.detail}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const dualBranchStages: Stage[] = [
  { label: "Text Input", description: "Transcribed speech as tokenized text", detail: "Speech-to-text via Whisper tiny. Text is tokenized with BERT's WordPiece tokenizer, truncating or padding to 128 tokens per sample." },
  { label: "BERT Encoder", description: "Contextual embeddings from transformer layers", detail: "bert-base-uncased produces 768-dimensional contextual embeddings. The [CLS] token representation is used as the text branch output." },
  { label: "Audio Input", description: "Raw waveform sampled at 16kHz", detail: "Audio is resampled to 16kHz mono and normalized to zero mean / unit variance. Variable-length segments are padded or truncated to 4-second windows." },
  { label: "HuBERT Encoder", description: "Self-supervised audio representations", detail: "facebook/hubert-base-ls960 generates frame-level audio representations. Mean pooling across the time dimension produces a single 768-dim vector." },
  { label: "Cross-Modal Attention", description: "Text attends over audio, fused joint representation", detail: "Multi-head attention with 8 heads. Text embeddings serve as queries; audio embeddings serve as keys/values. The fused output captures inter-modal dependencies that late fusion misses." },
  { label: "Classification", description: "6-class emotion output with confidence", detail: "A 2-layer MLP projects the fused 768-dim vector to 6 logits. Softmax yields per-class confidence scores. The highest-confidence class is the final prediction." },
];

function DualBranchPipeline() {
  const { ref, progress } = useScrollProgress();
  const [hovered, setHovered] = useState<number | null>(null);
  const N = dualBranchStages.length;
  const visibleCount = Math.min(N, Math.floor(progress * (N + 1)));

  const leftBranch = [dualBranchStages[0], dualBranchStages[1]];
  const bottomBranch = [dualBranchStages[2], dualBranchStages[3]];
  const merge = [dualBranchStages[4], dualBranchStages[5]];

  const cxn = (i: number) => i < visibleCount;

  const addHover = (i: number, revealed: boolean) => ({
    style: { cursor: revealed ? "pointer" as const : "default" as const },
    onMouseEnter: () => setHovered(i),
    onMouseLeave: () => setHovered(null),
  });

  return (
    <div ref={ref} className="w-full">
      <svg
        viewBox="0 0 700 360"
        className="w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="branch-line-top">
            <stop offset="0" stopColor="#4FE3C1" stopOpacity="0.6" />
            <stop offset="1" stopColor="#4FE3C1" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="branch-line-bot">
            <stop offset="0" stopColor="#4FE3C1" stopOpacity="0.6" />
            <stop offset="1" stopColor="#4FE3C1" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="branch-line-merge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#4FE3C1" stopOpacity="0.6" />
            <stop offset="1" stopColor="#4FE3C1" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <path
          d="M 80 80 L 620 80"
          stroke="currentColor"
          className="text-white/[0.06]"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M 80 240 L 620 240"
          stroke="currentColor"
          className="text-white/[0.06]"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M 620 80 L 620 160 L 80 160 L 80 240"
          stroke="currentColor"
          className="text-white/[0.06]"
          strokeWidth="1.5"
          fill="none"
        />

        <path
          d="M 110 80 L 470 80"
          stroke="url(#branch-line-top)"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="360"
          strokeDashoffset={360 * (1 - Math.min(1, (visibleCount) / 2))}
          style={{ transition: "stroke-dashoffset 0.1s linear" }}
        />
        <path
          d="M 110 240 L 470 240"
          stroke="url(#branch-line-bot)"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="360"
          strokeDashoffset={360 * (1 - Math.min(1, Math.max(0, visibleCount - 2) / 2))}
          style={{ transition: "stroke-dashoffset 0.1s linear" }}
        />
        <path
          d="M 470 80 L 470 160 L 230 160 L 230 240"
          stroke="url(#branch-line-merge)"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="480"
          strokeDashoffset={
            480 * (1 - Math.min(1, Math.max(0, visibleCount - 4) / 2))
          }
          style={{ transition: "stroke-dashoffset 0.1s linear" }}
        />

        {leftBranch.map((stage, i) => {
          const x = 140 + i * 170;
          const revealed = cxn(i);
          const isHovered = hovered === i;
          return (
            <g key={stage.label} {...addHover(i, revealed)}>
              <rect
                x={x}
                y={55}
                width={140}
                height={50}
                rx={0}
                fill={revealed ? "#0F1011" : "none"}
                stroke={isHovered ? "#e4e7eb" : revealed ? "#4FE3C1" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
                strokeWidth={isHovered ? 1.5 : 1}
              />
              <text
                x={x + 70}
                y={75}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fontFamily="Space Grotesk, sans-serif"
                fill={revealed ? "#e4e7eb" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
              >
                {stage.label}
              </text>
              <text
                x={x + 70}
                y={92}
                textAnchor="middle"
                fontSize="9"
                fontFamily="Geist Mono, monospace"
                fill={revealed ? "#a8b0ba" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
              >
                {stage.description}
              </text>
              {isHovered && stage.detail && revealed && (
                <g>
                  <rect
                    x={x - 70}
                    y={112}
                    width={280}
                    height={28}
                    fill="#141516"
                    stroke="#4FE3C1"
                    strokeWidth="1"
                    rx={0}
                  />
                  <text
                    x={x - 65}
                    y={130}
                    fontSize="9"
                    fontFamily="Geist Mono, monospace"
                    fill="#a8b0ba"
                  >
                    {stage.detail.length > 56
                      ? stage.detail.slice(0, 56) + "…"
                      : stage.detail}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {bottomBranch.map((stage, i) => {
          const x = 140 + i * 170;
          const idx = i + 2;
          const revealed = cxn(idx);
          const isHovered = hovered === idx;
          return (
            <g key={stage.label} {...addHover(idx, revealed)}>
              <rect
                x={x}
                y={215}
                width={140}
                height={50}
                rx={0}
                fill={revealed ? "#0F1011" : "none"}
                stroke={isHovered ? "#e4e7eb" : revealed ? "#4FE3C1" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
                strokeWidth={isHovered ? 1.5 : 1}
              />
              <text
                x={x + 70}
                y={235}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fontFamily="Space Grotesk, sans-serif"
                fill={revealed ? "#e4e7eb" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
              >
                {stage.label}
              </text>
              <text
                x={x + 70}
                y={252}
                textAnchor="middle"
                fontSize="9"
                fontFamily="Geist Mono, monospace"
                fill={revealed ? "#a8b0ba" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
              >
                {stage.description}
              </text>
              {isHovered && stage.detail && revealed && (
                <g>
                  <rect
                    x={x - 70}
                    y={272}
                    width={280}
                    height={28}
                    fill="#141516"
                    stroke="#4FE3C1"
                    strokeWidth="1"
                    rx={0}
                  />
                  <text
                    x={x - 65}
                    y={290}
                    fontSize="9"
                    fontFamily="Geist Mono, monospace"
                    fill="#a8b0ba"
                  >
                    {stage.detail.length > 56
                      ? stage.detail.slice(0, 56) + "…"
                      : stage.detail}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {merge.map((stage, i) => {
          const x = 230 + i * 170;
          const idx = i + 4;
          const revealed = cxn(idx);
          const isHovered = hovered === idx;
          return (
            <g key={stage.label} {...addHover(idx, revealed)}>
              <rect
                x={x}
                y={135}
                width={160}
                height={50}
                rx={0}
                fill={revealed ? "#0F1011" : "none"}
                stroke={isHovered ? "#e4e7eb" : revealed ? "#4FE3C1" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
                strokeWidth={isHovered ? 1.5 : 1}
              />
              <text
                x={x + 80}
                y={155}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fontFamily="Space Grotesk, sans-serif"
                fill={revealed ? "#e4e7eb" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
              >
                {stage.label}
              </text>
              <text
                x={x + 80}
                y={172}
                textAnchor="middle"
                fontSize="9"
                fontFamily="Geist Mono, monospace"
                fill={revealed ? "#a8b0ba" : "currentColor"}
                className={revealed ? "" : "text-white/[0.15]"}
              >
                {stage.description}
              </text>
              {isHovered && stage.detail && revealed && (
                <g>
                  <rect
                    x={x - 55}
                    y={192}
                    width={270}
                    height={28}
                    fill="#141516"
                    stroke="#4FE3C1"
                    strokeWidth="1"
                    rx={0}
                  />
                  <text
                    x={x - 50}
                    y={210}
                    fontSize="9"
                    fontFamily="Geist Mono, monospace"
                    fill="#a8b0ba"
                  >
                    {stage.detail.length > 54
                      ? stage.detail.slice(0, 54) + "…"
                      : stage.detail}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function PipelineDiagram({
  stages,
  variant = "vertical",
}: {
  stages?: Stage[];
  variant?: "vertical" | "dual-branch";
}) {
  if (variant === "dual-branch") {
    return <DualBranchPipeline />;
  }

  if (!stages || stages.length === 0) return null;

  return <VerticalPipeline stages={stages} />;
}
