import type { Metadata } from "next";
import { Suspense } from "react";
import { projects, domainOrder } from "@/lib/projects";
import { ProjectsClient } from "@/components/projects-client";
import { UvLoader } from "@/components/uiverse";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Public GitHub projects by Sumith S Shet — CardioEdge, EmotiSense, EIPR-Agent, AcuSound, and more.",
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
