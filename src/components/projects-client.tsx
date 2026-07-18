"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/lib/projects";
import { FeaturedCard, SecondaryCard } from "@/components/project-card";
import { ProjectFilter } from "@/components/project-filter";
import { Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/motion";

export function ProjectsClient({
  groups,
  groupOrder,
  projects,
}: {
  groups: Record<string, Project[]>;
  groupOrder: string[];
  projects: Project[];
}) {
  const [activeDomain, setActiveDomain] = useState("all");

  const shipped = useMemo(
    () => projects.filter((p) => p.status === "shipped").length,
    [projects],
  );
  const featuredAll = useMemo(
    () => projects.filter((p) => p.featured),
    [projects],
  );
  const domainCount = useMemo(
    () => new Set(projects.map((p) => p.domain)).size,
    [projects],
  );

  const visibleGroups = useMemo(() => {
    if (activeDomain === "all") return groupOrder.filter((d) => groups[d]);
    return groups[activeDomain] ? [activeDomain] : [];
  }, [activeDomain, groupOrder, groups]);

  const showGlobalFeatured = activeDomain === "all" && featuredAll.length > 0;

  return (
    <>
      <Reveal>
        <div className="max-w-2xl">
          <p className="eyebrow text-accent">Projects</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Built in public on{" "}
            <span className="text-gradient">GitHub</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Seven public repositories — edge healthcare, multimodal emotion AI,
            multi-agent platforms, biometrics, federated security, and quantum
            SAT. Grouped by domain; open-source links on every card.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-10 grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.04]">
          {[
            { v: String(projects.length), l: "Repos" },
            { v: String(shipped), l: "Shipped", accent: true },
            { v: String(domainCount), l: "Domains" },
          ].map((s) => (
            <div key={s.l} className="bg-background/80 px-4 py-3">
              <p
                className={
                  s.accent
                    ? "font-display text-xl font-bold text-accent"
                    : "font-display text-xl font-bold text-foreground"
                }
                data-tnum
              >
                {s.v}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-10">
          <ProjectFilter
            domains={groupOrder.filter((d) => groups[d])}
            active={activeDomain}
            onChange={setActiveDomain}
          />
        </div>
      </Reveal>

      {/* Featured band — only on All */}
      {showGlobalFeatured && (
        <div className="mt-14">
          <Reveal>
            <div className="mb-6 flex items-center gap-4">
              <Eyebrow>Featured systems</Eyebrow>
              <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
            </div>
          </Reveal>
          <div className="space-y-6">
            {featuredAll.map((p) => (
              <Reveal key={p.slug}>
                <FeaturedCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {/* Domain groups — secondary only when All (featured already shown); all when filtered */}
      <div className={showGlobalFeatured ? "mt-16 space-y-14" : "mt-14 space-y-14"}>
        <AnimatePresence mode="popLayout">
          {visibleGroups.map((domain) => {
            const domainProjects = groups[domain];
            const list =
              activeDomain === "all"
                ? domainProjects.filter((p) => !p.featured)
                : domainProjects;

            if (list.length === 0) return null;

            const featuredInFilter =
              activeDomain !== "all"
                ? list.filter((p) => p.featured)
                : [];
            const secondaryInFilter =
              activeDomain !== "all"
                ? list.filter((p) => !p.featured)
                : list;

            return (
              <motion.div
                key={domain}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-4">
                  <Eyebrow>{domain}</Eyebrow>
                  <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                  <span className="font-mono text-[10px] text-muted/50 tabular-nums">
                    {list.length}
                  </span>
                </div>

                {featuredInFilter.length > 0 && (
                  <div className="mt-6 space-y-6">
                    {featuredInFilter.map((p) => (
                      <Reveal key={p.slug}>
                        <FeaturedCard project={p} />
                      </Reveal>
                    ))}
                  </div>
                )}

                {secondaryInFilter.length > 0 && (
                  <div className="mt-6 divide-y divide-white/[0.05] overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.015]">
                    {secondaryInFilter.map((p) => (
                      <Reveal key={p.slug}>
                        <SecondaryCard project={p} />
                      </Reveal>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {visibleGroups.every((d) => {
        const domainProjects = groups[d];
        const list =
          activeDomain === "all"
            ? domainProjects.filter((p) => !p.featured)
            : domainProjects;
        return list.length === 0;
      }) &&
        !showGlobalFeatured && (
          <p className="mt-12 text-sm text-muted">
            No projects in this domain yet.
          </p>
        )}
    </>
  );
}
