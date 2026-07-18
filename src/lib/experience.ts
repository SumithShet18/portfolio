export type Experience = {
  company: string;
  url: string;
  role: string;
  /** ISO date YYYY-MM-DD */
  start: string;
  end: string | null;
  focus: string[];
  summary: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    company: "Flytium Drones",
    url: "https://www.flytiumdrones.com",
    role: "AI/ML & Computer Vision Intern",
    start: "2026-08-06",
    end: null,
    focus: ["Product software", "AIML", "Computer vision"],
    summary:
      "Contributing to product software for Flytium’s drone platform, with a focus on the AIML engineer track — including computer vision and applied machine learning for real product systems.",
    bullets: [
      "Contribute to product software for the Flytium drone platform.",
      "Work on the AIML / computer vision track within the product software effort.",
      "Apply machine learning and vision methods in a real product context, not notebook-only demos.",
    ],
  },
];

export function formatExperienceRange(exp: Experience) {
  const start = new Date(exp.start + "T00:00:00");
  const startLabel = start.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
  if (!exp.end) return `${startLabel} – Present`;
  const end = new Date(exp.end + "T00:00:00");
  const endLabel = end.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
  return `${startLabel} – ${endLabel}`;
}

/** True if start date is in the future (local calendar day). */
export function isIncoming(exp: Experience, now = new Date()) {
  const start = new Date(exp.start + "T00:00:00");
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return start > today;
}
