import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { site } from "@/lib/site";
import { resume, formatLastUpdated } from "@/lib/resume";
import {
  experience,
  formatExperienceRange,
  isIncoming,
} from "@/lib/experience";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Sumith S Shet — final-year AI/ML engineer at RVCE, Bengaluru. Download PDF or scan the HTML version.",
  alternates: { canonical: "/resume" },
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="eyebrow text-accent border-b border-white/[0.06] pb-2">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-28 sm:pt-32">
      {/* 1. Header */}
      <Reveal>
        <p className="eyebrow text-accent">Resume</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {site.name}
        </h1>
        <p className="mt-2 text-base text-muted sm:text-lg">{resume.title}</p>

        <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2 text-sm text-muted">
          <a
            href={site.gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            {resume.emailDisplay}
          </a>
          <span className="text-white/15" aria-hidden>
            ·
          </span>
          <a
            href={resume.phoneHref}
            className="transition-colors hover:text-accent"
          >
            {resume.phone}
          </a>
          <span className="text-white/15" aria-hidden>
            ·
          </span>
          <span>Bengaluru, India</span>
          <span className="text-white/15" aria-hidden>
            ·
          </span>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <span className="text-white/15" aria-hidden>
            ·
          </span>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
        </div>
      </Reveal>

      {/* 2. Action row */}
      <Reveal>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={resume.pdfPath}
            download={resume.pdfFileName}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Download PDF
          </a>
          <Link href="/contact" className="btn-ghost">
            Contact
          </Link>
          <span className="font-mono text-[11px] text-muted/70">
            Last updated: {formatLastUpdated(resume.lastUpdated)}
          </span>
        </div>
      </Reveal>

      {/* 3. Education */}
      <Reveal>
        <section className="mt-12">
          <SectionTitle>Education</SectionTitle>
          <div className="mt-4">
            <h3 className="font-display text-base font-bold text-foreground sm:text-lg">
              {resume.education.institution}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {resume.education.degree}
            </p>
            <p className="mt-1 text-sm text-muted">
              Graduating {resume.education.graduating}
              <span className="text-muted/50">
                {" "}
                · {resume.education.duration}
              </span>
            </p>
            <p className="mt-1 font-mono text-[11px] text-muted/60">
              USN {resume.education.usn}
            </p>
          </div>
        </section>
      </Reveal>

      {/* 4. Experience */}
      <Reveal>
        <section className="mt-10">
          <SectionTitle>Experience</SectionTitle>
          <div className="mt-4 space-y-6">
            {experience.map((exp) => {
              const incoming = isIncoming(exp);
              return (
                <div key={exp.company + exp.role}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-foreground">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-[11px] text-muted tabular-nums">
                      {formatExperienceRange(exp)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-muted">
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-accent"
                    >
                      {exp.company}
                    </a>
                    {incoming && (
                      <span className="ml-2 chip chip-active !py-0.5">
                        Incoming
                      </span>
                    )}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {exp.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-sm leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* 5. Projects — one line each */}
      <Reveal>
        <section className="mt-10">
          <SectionTitle>Projects</SectionTitle>
          <ul className="mt-4 divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {resume.projects.map((p) => (
              <li key={p.portfolioSlug}>
                <Link
                  href={`/projects/${p.portfolioSlug}`}
                  className="group flex items-start justify-between gap-4 py-3.5 transition-colors hover:bg-white/[0.02]"
                >
                  <div className="min-w-0">
                    <span className="font-display text-sm font-semibold text-foreground group-hover:text-accent">
                      {p.title}
                    </span>
                    <span className="text-sm text-muted">
                      {" "}
                      — {p.oneLiner}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted group-hover:text-accent">
                    View →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      {/* 6. Skills */}
      <Reveal>
        <section className="mt-10">
          <SectionTitle>Skills</SectionTitle>
          <div className="mt-4 space-y-4">
            {resume.skills.map((row) => (
              <div key={row.group}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  {row.group}
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {row.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 7. Certifications */}
      <Reveal>
        <section className="mt-10">
          <SectionTitle>Certifications</SectionTitle>
          <div className="mt-4 flex flex-wrap gap-2">
            {resume.certifications.map((c) => (
              <span key={c} className="chip">
                {c}
              </span>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 8. Extracurricular */}
      <Reveal>
        <section className="mt-10">
          <SectionTitle>Extracurricular</SectionTitle>
          <p className="mt-4 text-sm text-muted">{resume.extracurricular}</p>
        </section>
      </Reveal>

      {/* Bottom PDF */}
      <Reveal>
        <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-white/[0.06] pt-8">
          <a
            href={resume.pdfPath}
            download={resume.pdfFileName}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Download PDF
          </a>
          <span className="font-mono text-[11px] text-muted/60">
            Same file recruiters can forward · keep HTML + PDF in sync
          </span>
        </div>
      </Reveal>
    </div>
  );
}
