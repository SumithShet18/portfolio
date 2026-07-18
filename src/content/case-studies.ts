export type PipelineStage = {
  label: string;
  description: string;
  detail?: string;
};

export type CaseStudy = {
  context: string;
  approach: string;
  wrongTurn: { title: string; description: string };
  result: { title: string; points: string[] };
  stages?: PipelineStage[];
};

/** Case studies keyed by project slug (see src/lib/projects.ts) */
export const caseStudies: Record<string, CaseStudy> = {
  cardioedge: {
    context:
      "Remote cardiac monitoring needs sub-second decisions. A cloud round-trip can cost hundreds of milliseconds — so the critical path belongs on the edge.",
    approach:
      "Raspberry Pi nodes stream MIT-BIH/PTB heartbeat segments over MQTT (HiveMQ) to a Jetson Nano. A TensorRT-optimized 1D-CNN + LSTM classifies arrhythmias locally; results persist in PostgreSQL and anomaly alerts return to source devices.",
    wrongTurn: {
      title: "Cloud-first inference",
      description:
        "Sending every window to a remote GPU added network jitter and made alerts unreliable under concurrent publishers. Local MQTT + on-device TensorRT cut the critical path and removed the cloud hop for classification.",
    },
    result: {
      title: "Edge path that holds",
      points: [
        "Sensor → MQTT → Jetson TensorRT inference → PostgreSQL + device alerts",
        "Zero cloud dependency on the arrhythmia critical path",
        "Designed for multi-node mesh publishers (HiveMQ)",
        "Quantized/optimized model path for Jetson Nano footprint",
      ],
    },
    stages: [
      {
        label: "Sensor",
        description: "Pi nodes prepare heartbeat windows from MIT-BIH/PTB-style streams",
        detail:
          "Edge nodes segment and publish ECG windows suitable for 1D temporal models.",
      },
      {
        label: "Ingest",
        description: "MQTT (HiveMQ) carries segments with reliable delivery semantics",
        detail:
          "Broker-centric mesh keeps publishers decoupled from the inference worker.",
      },
      {
        label: "Infer",
        description: "TensorRT 1D-CNN + LSTM on Jetson Nano",
        detail:
          "Optimized engine for low-latency classification on constrained edge hardware.",
      },
      {
        label: "Store",
        description: "PostgreSQL persists predictions and metadata",
        detail: "Results available for dashboards, audit, and offline review.",
      },
      {
        label: "Alert",
        description: "Anomalies relayed back to source devices",
        detail: "Closed loop from edge inference to operator-facing signals.",
      },
    ],
  },
  emotisense: {
    context:
      "Speech-only emotion models top out around ~50% on IEMOCAP; text-only misses prosody. Affective computing needs both modalities fused carefully — and a real product path (API, UI, history, XAI), not a notebook demo.",
    approach:
      "Audio-only entry: faster-whisper (base) transcribes speech. Fine-tuned MentalBERT encodes the transcript; fine-tuned HuBERT encodes raw audio (last 3 of 12 layers unfrozen each; ~54M/205M trainable). Independent LayerNorm → cross-modal attention (text=query, audio=key/value, 8 heads) → learned gated residual fusion → 5-class classifier. Built as a full stack: React/TS analyze + explain + history + architecture + PDF report; FastAPI with predict/explain/history/performance endpoints; SQLite or Supabase.",
    wrongTurn: {
      title: "CLS pooling and unconstrained dual input",
      description:
        "CLS tokens underperformed mean pooling on both encoders. A separate free-text input also muddied evaluation. The system was cleaned to audio-only (Whisper derives text), mean pooling, and residual fusion so the strong text pathway stays intact while audio contributes through a learned gate.",
    },
    result: {
      title: "Measured multimodal fusion + product shell",
      points: [
        "Held-out IEMOCAP: 65.17% accuracy, 64.90% macro F1 (5 classes)",
        "Ablation: text-only 56.54% · audio-only 50.37% · fusion head-only 61.78%",
        "XAI: token attention, modality contribution %, Integrated Gradients",
        "Product: analyze UI, history dashboard, pipeline walkthrough, 7-section PDF report",
      ],
    },
    stages: [
      {
        label: "Audio in",
        description: "Record or upload — single entry point",
        detail: "No free-text field; all text is derived from speech via Whisper.",
      },
      {
        label: "Whisper",
        description: "faster-whisper base transcription + VAD filter",
        detail: "Beam search (size 3); transcript feeds MentalBERT.",
      },
      {
        label: "MentalBERT",
        description: "Fine-tuned bert-base-uncased (last 3 layers)",
        detail: "768-d text embedding; mean pooling over tokens.",
      },
      {
        label: "HuBERT",
        description: "Fine-tuned hubert-base-ls960 (last 3 layers, CNN frozen)",
        detail: "VAD trim + normalize → 768-d audio embedding.",
      },
      {
        label: "Fusion",
        description: "Cross-attention + gated residual",
        detail:
          "fused = text + gate × attended; modality contribution from gate/L2 norms.",
      },
      {
        label: "Classify",
        description: "Linear 768→256→5 + Softmax",
        detail:
          "angry · happy · sad · neutral · frustrated (excited merged to happy).",
      },
    ],
  },
  "eipr-agent": {
    context:
      "Startup evaluation spans opportunity, IP, architecture, and finance. A single LLM chat collapses that structure; specialized agents preserve curriculum-aligned depth.",
    approach:
      "Five agents map to EIPR units: Opportunity Scout, IP Strategist, Business Architect, Financial Analyst, Pedagogical Synthesizer. Next.js UI + FastAPI orchestration + PostgreSQL; multi-provider LLMs including Groq; live on Vercel/Render.",
    wrongTurn: {
      title: "One mega-prompt",
      description:
        "A single long prompt mixed concerns and produced uneven depth. Agent specialization + structured synthesis improved coverage of IP and financial feasibility sections.",
    },
    result: {
      title: "Shipped multi-agent product",
      points: [
        "Live demo: https://eipr-phi.vercel.app",
        "API docs on Render for integration testing",
        "Exportable case-study style outputs for teaching and analysis",
        "Multi-LLM routing for cost/latency tradeoffs",
      ],
    },
  },
};
