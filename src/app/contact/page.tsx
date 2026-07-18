import type { Metadata } from "next";
import { Reveal } from "@/components/motion";
import { RevealText } from "@/components/reveal-text";
import { Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";
import {
  UvArrowButton,
  UvGradientButton,
  UvSocialLinks,
} from "@/components/uiverse";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sumith S Shet — AI/ML engineer at RVCE. Open to internships, full-time roles, and collaboration.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-28 sm:pt-32">
      <Reveal>
        <Eyebrow>Contact</Eyebrow>
        <RevealText
          as="h1"
          className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl"
        >
          {"Let's build something that works, not just something that demos."}
        </RevealText>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
          AI/ML engineer finishing my final year at RVCE, Bengaluru.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <UvArrowButton href={site.gmailUrl} external>
            Send email
          </UvArrowButton>
          <UvGradientButton href={site.linkedin} external>
            LinkedIn
          </UvGradientButton>
        </div>
        <div className="mt-8">
          <UvSocialLinks size="lg" />
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {[
            {
              label: "Email",
              value: "sumithshet45@gmail.com",
              href: site.gmailUrl,
            },
            {
              label: "Phone",
              value: "+91 74834 36893",
              href: "tel:+917483436893",
            },
            {
              label: "Location",
              value: "Bengaluru, India",
            },
            {
              label: "Status",
              value: "Available",
              live: true,
            },
          ].map((row) => (
            <div key={row.label} className="uv-shine-card uv-liquid p-5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {row.label}
              </span>
              {row.href ? (
                <a
                  href={row.href}
                  target={row.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    row.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="mt-2 block font-mono text-sm text-foreground transition-colors hover:text-accent"
                >
                  {row.value}
                </a>
              ) : row.live ? (
                <span className="mt-2 flex items-center gap-2">
                  <span className="uv-live-badge !px-2 !py-1">
                    <span className="uv-pulse" />
                    {row.value}
                  </span>
                </span>
              ) : (
                <span className="mt-2 block font-mono text-sm text-foreground">
                  {row.value}
                </span>
              )}
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="uv-liquid corner-brackets mt-12 p-6 sm:p-8">
          <p className="eyebrow text-accent-secondary">
            What I&apos;m looking for
          </p>
          <ul className="mt-4 space-y-3">
            {[
              "Machine Learning / AI Engineer roles — internships or full-time",
              "Computer Vision (OpenCV, deep learning-based perception)",
              "NLP and LLM-based systems",
              "Applied ML / Data Science roles",
              "MLOps and model deployment",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-muted"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
