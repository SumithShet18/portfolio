/**
 * Scannable portfolio resume — structure for /resume HTML.
 * Project one-liners from real portfolio / repo data (not invented metrics).
 */

export const resume = {
  title: "Final-year AI/ML Engineer, RVCE Bengaluru",
  lastUpdated: "2026-07-18",
  phone: "+91 74834 36893",
  phoneHref: "tel:+917483436893",
  emailDisplay: "sumithshet45@gmail.com",
  pdfPath: "/resume/Sumith_S_Shet_CV.pdf",
  pdfFileName: "Sumith_S_Shet_CV.pdf",

  education: {
    institution: "RV College of Engineering, Bengaluru",
    degree: "B.E., Artificial Intelligence & Machine Learning",
    graduating: "May 2027",
    duration: "2023 – 2027",
    usn: "1RV23AI108",
  },

  /** One line per project → portfolio case study */
  projects: [
    {
      title: "EmotiSense",
      oneLiner:
        "Multimodal emotion AI (MentalBERT + HuBERT + cross-modal fusion) — 65.2% accuracy / 64.9% macro F1 on held-out IEMOCAP (5-class)",
      portfolioSlug: "emotisense",
    },
    {
      title: "CardioEdge",
      oneLiner:
        "Real-time ECG classification on Jetson Nano — MQTT sensor mesh, TensorRT path, anomaly alerts",
      portfolioSlug: "cardioedge",
    },
    {
      title: "EIPR-Agent",
      oneLiner:
        "Multi-agent startup evaluation platform — 5 specialized agents, live demo + API",
      portfolioSlug: "eipr-agent",
    },
    {
      title: "AcuSound",
      oneLiner:
        "Respiratory disease screening with deep learning + Spark/Hadoop analytics pipeline",
      portfolioSlug: "acusound",
    },
    {
      title: "Keystroke Dynamics",
      oneLiner:
        "Behavioral biometric auth via CNN–BiLSTM embeddings on CMU DSL (no raw keystroke storage)",
      portfolioSlug: "keystroke-dynamics",
    },
    {
      title: "FED-IDS-PQC",
      oneLiner:
        "Federated intrusion detection with post-quantum cryptographic verification",
      portfolioSlug: "fed-ids-pqc",
    },
    {
      title: "Grover SAT (Qiskit)",
      oneLiner:
        "End-to-end Grover 3-SAT solver in Qiskit — 94–100% success on benchmark instances",
      portfolioSlug: "grover-sat-qiskit",
    },
    {
      title: "Vascular Dementia Detection",
      oneLiner:
        "EfficientNetB3 + Grad-CAM MRI severity classification with LSTM progression modeling",
      portfolioSlug: "vascular-dementia",
    },
    {
      title: "Pedestrian Traffic Management",
      oneLiner:
        "YOLOv8 + OpenCV real-time pedestrian detection and Smart City–aligned traffic workflows",
      portfolioSlug: "pedestrian-traffic",
    },
  ],

  skills: [
    {
      group: "Languages / frameworks",
      items: [
        "Python",
        "PyTorch",
        "TensorFlow",
        "FastAPI",
        "React",
        "TypeScript",
        "Next.js",
      ],
    },
    {
      group: "ML / DL",
      items: [
        "Transformers",
        "CNNs",
        "LSTMs",
        "Fine-tuning",
        "Cross-modal fusion",
        "Transfer learning",
        "YOLO",
        "Grad-CAM",
      ],
    },
    {
      group: "Systems / deployment",
      items: [
        "TensorRT",
        "MQTT",
        "Docker",
        "Jetson Nano",
        "Spark",
        "PostgreSQL",
        "Whisper",
      ],
    },
    {
      group: "Tools",
      items: ["OpenCV", "Git", "Hugging Face", "Jupyter", "Linux"],
    },
  ],

  certifications: ["Python", "GenAI"],

  extracurricular:
    "Dhi Club (RVCE AIML community) · NSS · College cricket",
} as const;

export function formatLastUpdated(isoDate: string) {
  const d = new Date(isoDate + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
