export type Project = {
  slug: string;
  title: string;
  tagline: string;
  domain: string;
  year: string;
  status: "shipped" | "prototype";
  summary: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  featured: boolean;
  /** Public GitHub repository */
  github?: string;
  /** Live demo / deployment URL if any */
  liveUrl?: string;
  language?: string;
};

/**
 * Domain order for /projects filters and grouping.
 * Aligned to public repos on https://github.com/SumithShet18
 */
export const domainOrder = [
  "Edge AI & Healthcare",
  "Multimodal AI",
  "Computer Vision",
  "AI Agents & Platforms",
  "Big Data & Healthcare",
  "Security & Biometrics",
  "Quantum Computing",
];

/**
 * Projects: featured = main cards; rest = secondary list under domains.
 */
export const projects: Project[] = [
  // ── Featured ──────────────────────────────────────────
  {
    slug: "cardioedge",
    title: "CardioEdge",
    tagline:
      "Real-time ECG arrhythmia classification on Jetson Nano. Raspberry Pi nodes stream heartbeats over MQTT — TensorRT inference, PostgreSQL storage, anomaly alerts back to devices.",
    domain: "Edge AI & Healthcare",
    year: "2025",
    status: "shipped",
    summary:
      "Edge healthcare monitoring: Raspberry Pi nodes stream MIT-BIH/PTB heartbeats via MQTT (HiveMQ) to a Jetson Nano running a TensorRT-optimized 1D-CNN + LSTM. Inference results land in PostgreSQL with anomaly alerts relayed to source devices. Built for scalable, low-latency cardiac monitoring without a cloud hop on the critical path.",
    stack: [
      "Jetson Nano",
      "TensorRT",
      "1D-CNN/LSTM",
      "MQTT",
      "HiveMQ",
      "PostgreSQL",
      "Raspberry Pi",
    ],
    metrics: [
      { value: "Edge", label: "inference path" },
      { value: "MQTT", label: "sensor mesh" },
      { value: "TRT", label: "optimized model" },
    ],
    featured: true,
    github: "https://github.com/SumithShet18/CardioEdge",
    language: "Jupyter Notebook",
  },
  {
    slug: "emotisense",
    title: "EmotiSense",
    tagline:
      "Audio-in multimodal emotion AI: Whisper → MentalBERT + HuBERT with cross-modal gated fusion. 65.2% accuracy / 64.9% macro F1 on IEMOCAP — with explainable modality gates and Integrated Gradients.",
    domain: "Multimodal AI",
    year: "2026",
    status: "shipped",
    summary:
      "End-to-end multimodal emotion detection platform. Single entry point is audio (record or upload): faster-whisper transcribes speech, fine-tuned MentalBERT (bert-base-uncased, last 3 layers) encodes the transcript, fine-tuned HuBERT (hubert-base-ls960) encodes raw audio, then cross-modal attention with learned gated residual fusion drives a 5-class head (angry, happy, sad, neutral, frustrated; excited→happy per IEMOCAP protocol). Product surface includes XAI (token attention, modality contribution %, Integrated Gradients), per-stage performance profiling, history dashboard, interactive architecture walkthrough, and a 7-section printable PDF report. Stack: React 18 + TypeScript + Tailwind + Vite frontend; FastAPI + PyTorch backend; SQLite local or Supabase cloud.",
    stack: [
      "MentalBERT",
      "HuBERT",
      "Whisper",
      "Cross-Modal Attention",
      "PyTorch",
      "FastAPI",
      "React",
      "TypeScript",
      "SQLite / Supabase",
    ],
    metrics: [
      { value: "65.2%", label: "test accuracy" },
      { value: "64.9%", label: "macro F1" },
      { value: "7,380", label: "IEMOCAP utts" },
    ],
    featured: true,
    github: "https://github.com/SumithShet18/EmotiSense",
    language: "TypeScript",
  },
  {
    slug: "eipr-agent",
    title: "EIPR-Agent",
    tagline:
      "Multi-agent AI for startup evaluation: five specialized agents cover opportunity, IP strategy, business architecture, finance, and synthesis — live demo + API.",
    domain: "AI Agents & Platforms",
    year: "2026",
    status: "shipped",
    summary:
      "Entrepreneurial and financial decision-support system: describe a business idea and five AI agents (mapped to the EIPR curriculum) produce a comprehensive case study — opportunity discovery, IP strategy, business planning, financial feasibility. Next.js + FastAPI + PostgreSQL, multi-LLM (incl. Groq), deployed on Vercel + Render.",
    stack: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "Multi-Agent LLM",
      "Groq",
      "Docker",
    ],
    metrics: [
      { value: "5", label: "AI agents" },
      { value: "Live", label: "demo + API" },
      { value: "Multi-LLM", label: "providers" },
    ],
    featured: true,
    github: "https://github.com/SumithShet18/startup-investment-feasibility",
    liveUrl: "https://eipr-phi.vercel.app",
    language: "Python",
  },

  // ── Secondary (not featured cards) ────────────────────
  {
    slug: "pedestrian-traffic",
    title: "AI-Based Smart Pedestrian Traffic Management System",
    tagline:
      "YOLOv8 + OpenCV for real-time pedestrian detection, traffic monitoring, and adaptive signal control — Smart City–aligned crossing and crowd workflows.",
    domain: "Computer Vision",
    year: "2024",
    status: "prototype",
    summary:
      "DTL (Design Thinking Lab) project: AI-powered smart pedestrian traffic management using YOLOv8 and OpenCV for real-time pedestrian detection, traffic monitoring, and adaptive signal control. Computer vision workflows for crowd analysis, intelligent crossing management, and AI-driven urban traffic safety aligned with Smart City infrastructure concepts.",
    stack: [
      "YOLOv8",
      "OpenCV",
      "Python",
      "AI Cameras",
      "Real-Time Video Analytics",
    ],
    metrics: [
      { value: "YOLOv8", label: "detection" },
      { value: "Real-time", label: "video path" },
      { value: "2024", label: "DTL lab" },
    ],
    featured: false,
  },
  {
    slug: "vascular-dementia",
    title:
      "AI-Based Explainable Vascular Dementia Detection & Progression Analysis",
    tagline:
      "MRI pipeline + EfficientNetB3 for 4-class dementia severity (Normal → Severe) with Grad-CAM heatmaps, plus LSTM temporal progression and lifestyle recommendations.",
    domain: "Computer Vision",
    year: "2026",
    status: "prototype",
    summary:
      "6th semester project: MRI preprocessing (CLAHE, denoising, normalization) with EfficientNetB3 transfer learning for four-class vascular dementia severity classification (Normal, Mild, Moderate, Severe), explained via Grad-CAM heatmaps. Includes an LSTM temporal progression module for longitudinal MRI monitoring, adaptive retraining workflow, and a personalized lifestyle recommendation engine.",
    stack: [
      "EfficientNetB3",
      "TensorFlow",
      "LSTM",
      "Grad-CAM",
      "OpenCV",
      "MRI Processing",
      "Transfer Learning",
    ],
    metrics: [
      { value: "4", label: "severity classes" },
      { value: "Grad-CAM", label: "explainability" },
      { value: "LSTM", label: "progression" },
    ],
    featured: false,
  },
  {
    slug: "acusound",
    title: "AcuSound",
    tagline:
      "Respiratory disease screening from lung audio: EfficientNet-B0 + FastAPI + Telegram bot + Spark streaming into Hadoop/Hive for large-scale analytics.",
    domain: "Big Data & Healthcare",
    year: "2026",
    status: "prototype",
    summary:
      "AI-powered respiratory disease detection combining deep learning inference with a big-data analytics pipeline. EfficientNet-B0 classifies auscultation audio; events stream through Spark Structured Streaming into HDFS/Hive. Interfaces include Telegram bot, React Native app, FastAPI backend, LLM explanations, and PDF reports.",
    stack: [
      "EfficientNet-B0",
      "FastAPI",
      "Spark Streaming",
      "Hadoop",
      "Hive",
      "Telegram Bot",
      "React Native",
    ],
    metrics: [
      { value: "Audio", label: "input modality" },
      { value: "Spark", label: "streaming path" },
      { value: "HDFS", label: "analytics store" },
    ],
    featured: false,
    github: "https://github.com/SumithShet18/Acu-Sound",
    language: "Jupyter Notebook",
  },
  {
    slug: "keystroke-dynamics",
    title: "Keystroke Dynamics Auth",
    tagline:
      "CNN–BiLSTM + metric learning authenticates users from typing rhythm. CMU DSL dataset, embedding verification, no raw keystroke storage.",
    domain: "Security & Biometrics",
    year: "2025",
    status: "prototype",
    summary:
      "Production-oriented behavioral biometrics: CNN + Bidirectional LSTM trained with triplet loss on CMU DSL. Frontend enroll/verify flow (React + Vite); FastAPI serves frozen PyTorch embeddings compared by L2 distance to a fixed threshold. Privacy-preserving — templates only, no raw key logs.",
    stack: [
      "CNN-BiLSTM",
      "PyTorch",
      "FastAPI",
      "React",
      "TypeScript",
      "Metric Learning",
    ],
    metrics: [
      { value: "64-D", label: "embedding" },
      { value: "CMU DSL", label: "dataset" },
      { value: "Real-time", label: "verify path" },
    ],
    featured: false,
    github: "https://github.com/SumithShet18/KEYSTROKE_DYNAMICS",
    language: "TypeScript",
  },
  {
    slug: "fed-ids-pqc",
    title: "FED-IDS-PQC",
    tagline:
      "Federated intrusion detection with post-quantum cryptographic verification across distributed nodes.",
    domain: "Security & Biometrics",
    year: "2025",
    status: "prototype",
    summary:
      "Research prototype for federated learning–based intrusion detection with post-quantum signature verification to protect model integrity across the federation. Python implementation exploring edge-friendly security for collaborative threat detection.",
    stack: ["Python", "Federated Learning", "Post-Quantum Crypto", "IDS"],
    metrics: [],
    featured: false,
    github: "https://github.com/SumithShet18/FED-IDS-PQC",
    language: "Python",
  },
  {
    slug: "grover-sat-qiskit",
    title: "Grover SAT (Qiskit)",
    tagline:
      "End-to-end Grover 3-SAT solver: verified oracles, amplitude amplification, success sweeps, circuit scaling, and classical DPLL baseline. 94–100% success on benchmarks.",
    domain: "Quantum Computing",
    year: "2026",
    status: "prototype",
    summary:
      "MQC-EL research project: Grover's algorithm for 3-SAT in Qiskit with oracle construction, optimal iteration analysis, success-probability sweeps, circuit scaling, and classical DPLL comparison. Achieves 94–100% success across four benchmark instances; IEEE-format paper included.",
    stack: ["Qiskit", "Grover's Algorithm", "3-SAT", "DPLL Baseline", "Python"],
    metrics: [
      { value: "94–100%", label: "success rate" },
      { value: "4", label: "benchmarks" },
      { value: "IEEE", label: "paper format" },
    ],
    featured: false,
    github: "https://github.com/SumithShet18/grover-sat-qiskit",
    language: "Python",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(limit = 3) {
  return projects.filter((p) => p.featured).slice(0, limit);
}
