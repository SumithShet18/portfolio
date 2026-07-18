import type { Metadata } from "next";
import { Reveal } from "@/components/motion";
import { TechMarquee } from "@/components/tech-marquee";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sumith S Shet — AI/ML engineer at RVCE, Bengaluru. Computer vision, multimodal models, NLP, and production ML systems.",
  alternates: { canonical: "/about" },
};

/** Skills that separate an AIML engineer from a pure software engineer */
const skills = [
  {
    group: "Machine Learning Systems",
    blurb:
      "Not just calling a model API — designing the training, eval, and inference path so results hold outside the notebook.",
    items: [
      "Supervised & representation learning",
      "Train / val / test discipline",
      "Ablation & error analysis",
      "Class imbalance & weighted loss",
      "Partial fine-tuning strategies",
      "Metric-driven iteration (F1, EER, latency)",
    ],
  },
  {
    group: "Computer Vision",
    blurb:
      "From pixels to decisions — detection, classification, tracking, and explainability on real visual data.",
    items: [
      "OpenCV pipelines",
      "CNN architectures (ResNet, EfficientNet)",
      "Object detection (YOLO)",
      "Multi-object tracking (Deep SORT)",
      "Image classification & transfer learning",
      "Grad-CAM / saliency for model audit",
      "Preprocessing, augmentation, domain shift",
    ],
  },
  {
    group: "NLP & Multimodal AI",
    blurb:
      "Language + signal in one system — transformers, speech, and fusion when one modality is not enough.",
    items: [
      "Transformers (BERT / MentalBERT)",
      "Speech models (HuBERT, Whisper)",
      "Cross-modal attention fusion",
      "Tokenization & mean pooling",
      "IEMOCAP-style evaluation protocols",
      "Explainability (attention, Integrated Gradients)",
    ],
  },
  {
    group: "Deep Learning Engineering",
    blurb:
      "PyTorch-first implementation: architectures you can train, debug, and ship.",
    items: [
      "PyTorch",
      "CNN / LSTM / Transformer stacks",
      "1D signal models (ECG)",
      "Checkpointing & experiment hygiene",
      "Mixed precision (AMP)",
      "TensorRT-oriented optimization",
    ],
  },
  {
    group: "Data & Evaluation",
    blurb:
      "AIML work is only as good as the data path and the held-out numbers.",
    items: [
      "Dataset design & splits",
      "Feature engineering",
      "Streaming & batch analytics (Spark)",
      "Reproducible preprocessing",
      "Held-out benchmarking",
      "Confusion matrices & class-wise F1",
    ],
  },
  {
    group: "MLOps & Productization",
    blurb:
      "Turning a checkpoint into something others can call, measure, and maintain.",
    items: [
      "FastAPI model serving",
      "Docker packaging",
      "SQLite / PostgreSQL / Supabase",
      "Inference APIs & history stores",
      "Latency & resource profiling",
      "Frontend for ML products (React)",
    ],
  },
];

const visionFocus = {
  title: "Computer vision in practice",
  body: "Vision is where theory meets messy reality — lighting, occlusion, camera angle, and class imbalance. I build CV systems that go beyond a single accuracy number: detection and tracking for dense scenes, EfficientNet-class classifiers with Grad-CAM so decisions can be inspected, and end-to-end paths from frame ingest to a result a person can act on.",
  pillars: [
    {
      title: "Perception",
      points: [
        "Object detection with YOLO-family models",
        "Tracking identities across frames (Deep SORT)",
        "Classification with transfer learning (EfficientNet)",
      ],
    },
    {
      title: "Pipeline",
      points: [
        "OpenCV for capture, resize, normalize, ROI",
        "Consistent train/eval preprocessing",
        "Handling real-world noise, not only clean datasets",
      ],
    },
    {
      title: "Trust",
      points: [
        "Grad-CAM / saliency for visual explanation",
        "Per-class metrics, not headline accuracy alone",
        "Deployable inference paths (API + UI when needed)",
      ],
    },
  ],
};

const differentiators = [
  {
    title: "Systems, not demos",
    text: "Training code, evaluation, serving, and UI — the loop that makes ML usable, not a frozen notebook.",
  },
  {
    title: "Constraint-aware design",
    text: "Architecture chosen for the hardware and latency budget, not the newest paper by default.",
  },
  {
    title: "Evidence over claims",
    text: "Held-out metrics, ablations, and error analysis (e.g. EmotiSense on IEMOCAP) before calling something done.",
  },
];

const education = {
  institution: "R.V. College of Engineering (RVCE), Bengaluru",
  degree: "Bachelor of Engineering (B.E.)",
  branch: "Artificial Intelligence & Machine Learning",
  duration: "2023–2027",
  status: "Expected Graduation: 2027",
  overview:
    "AIML-focused curriculum: core CS (DSA, OS, networks, databases) plus machine learning, deep learning, computer vision, NLP, and project-based systems work. Emphasis on building intelligent systems that are engineered end-to-end — not only theoretical models.",
};

const puc = {
  institution: "Vidya Mandir PU College, Malleshwaram, Bengaluru",
  degree: "PUC (PCME)",
  duration: "2020–2022",
  score: "90%",
  coreSubjects: ["Mathematics", "Physics", "Chemistry", "Electronics"],
};

const classX = {
  institution: "Carmel High School, Bengaluru",
  degree: "Class X (ICSE)",
  duration: "2019–2020",
  score: "93.2%",
  coreSubjects: [
    "Mathematics",
    "English",
    "Science",
    "Social Studies",
    "Computer Applications",
  ],
};

const featureCards = [
  {
    title: "CS foundation",
    items: [
      "Data Structures & Algorithms",
      "OOP & Software Engineering",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Distributed & cloud basics",
    ],
  },
  {
    title: "AIML core",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Natural Language Processing",
      "Multimodal learning",
      "Explainable AI",
    ],
  },
  {
    title: "Applied practice",
    items: [
      "End-to-end ML products",
      "Training & evaluation loops",
      "Model serving & APIs",
      "Data pipelines",
      "Technical writing / reports",
      "Open-source projects",
    ],
  },
];

const interests = [
  "Computer Vision",
  "Multimodal AI",
  "NLP / Speech",
  "Applied Deep Learning",
  "MLOps",
  "On-device inference",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-28 sm:pt-32">
      <Reveal>
        <p className="eyebrow text-accent">About</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Applied ML that{" "}
          <span className="text-gradient">actually ships</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
          Final-year AIML engineer at RVCE. I sit between research and product:
          computer vision, multimodal models, and the evaluation + deployment
          work that separates a trained weight file from a system someone can
          trust.
        </p>
      </Reveal>

      {/* What sets AIML apart */}
      <Reveal>
        <div className="mt-16">
          <Eyebrow>How AIML is different</Eyebrow>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Software engineers ship features. AIML engineers also own{" "}
            <span className="text-foreground">uncertainty</span> — data quality,
            generalization, metrics, and failure modes. That&apos;s the bar I
            work to.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {differentiators.map((d) => (
              <div
                key={d.title}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
              >
                <h3 className="font-display text-sm font-semibold text-foreground">
                  {d.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {d.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-20">
          <Eyebrow>Stack</Eyebrow>
          <div className="mt-6">
            <TechMarquee />
          </div>
        </div>
      </Reveal>

      {/* Skills */}
      <Reveal>
        <div className="mt-20">
          <Eyebrow>Skills</Eyebrow>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Grouped by how an AIML engineer actually works — not a flat laundry
            list of tools.
          </p>
          <div className="mt-8 space-y-5">
            {skills.map((group) => (
              <div
                key={group.group}
                className="glow-card rounded-xl p-5 sm:p-6"
              >
                <h3 className="eyebrow text-accent">{group.group}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  {group.blurb}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="chip hover:border-accent/40 hover:text-accent"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Computer Vision deep-dive */}
      <Reveal>
        <div className="mt-20">
          <Eyebrow>Computer vision</Eyebrow>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            {visionFocus.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {visionFocus.body}
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {visionFocus.pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5"
              >
                <h3 className="eyebrow text-accent">{p.title}</h3>
                <ul className="mt-3 space-y-2">
                  {p.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            Related work: pedestrian perception (YOLO + Deep SORT), medical /
            domain classifiers with EfficientNet, and visual explainability via
            Grad-CAM — plus production-minded packaging when the model leaves
            the lab.
          </p>
        </div>
      </Reveal>

      {/* Education */}
      <Reveal>
        <div className="mt-20">
          <Eyebrow>Education</Eyebrow>

          <div className="mt-6 glow-card rounded-xl p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <span className="chip chip-active">{education.degree}</span>
              <span
                className="font-mono text-xs text-muted tabular-nums"
                data-tnum
              >
                {education.duration}
              </span>
            </div>
            <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              {education.institution}
            </h3>
            <p className="mt-1 font-mono text-sm text-accent">
              {education.branch}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/[0.06] pt-5">
              <div className="flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Duration
                </span>
                <span className="mt-1 font-mono text-sm text-foreground">
                  {education.duration}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Status
                </span>
                <span className="mt-1 flex items-center gap-2 font-mono text-sm text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {education.status}
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
              {education.overview}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {featureCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-accent/30"
                >
                  <h4 className="eyebrow text-accent">{card.title}</h4>
                  <ul className="mt-3 space-y-1.5">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="font-mono text-[11px] leading-relaxed text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-white/[0.06] pt-4">
              <p className="eyebrow text-muted">Focus areas</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {interests.map((i) => (
                  <span key={i} className="chip">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {[puc, classX].map((edu) => (
            <div
              key={edu.institution}
              className="mt-4 glow-card rounded-xl p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="chip">{edu.degree}</span>
                <span className="font-mono text-xs text-muted tabular-nums">
                  {edu.duration}
                </span>
              </div>
              <h3 className="mt-3 font-display text-base font-bold tracking-tight text-foreground">
                {edu.institution}
              </h3>
              <div className="mt-3 flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Score
                </span>
                <span className="mt-1 font-mono text-sm text-accent tabular-nums">
                  {edu.score}
                </span>
              </div>
              <p className="mt-3 eyebrow text-muted">Core Subjects</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {edu.coreSubjects.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
