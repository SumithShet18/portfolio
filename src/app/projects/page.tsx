import type { Metadata } from "next";
import { Suspense } from "react";
import { projects, domainOrder } from "@/lib/projects";
import { ProjectsClient } from "@/components/projects-client";
import { UvLoader } from "@/components/uiverse";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Sumith S Shet — CardioEdge, EmotiSense, FED-IDS-PQC, AcuSound, Keystroke Dynamics, and more on GitHub.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const groups: Record<string, typeof projects> = {};
  for (const p of projects) {
    if (!groups[p.domain]) groups[p.domain] = [];
    groups[p.domain].push(p);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-28 sm:pt-32">
      <Suspense
        fallback={
          <div className="flex h-40 items-center justify-center">
            <UvLoader label="Loading projects" />
          </div>
        }
      >
        <ProjectsClient
          groups={groups}
          groupOrder={domainOrder}
          projects={projects}
        />
      </Suspense>
    </div>
  );
}
