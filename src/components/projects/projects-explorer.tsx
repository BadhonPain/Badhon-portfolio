"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Project, ProjectCategory } from "@/data/projects";
import { projectCategoryLabels, projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "@/components/projects/project-card";

type FilterValue = "all" | ProjectCategory;

const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "software", label: "Software" },
  { value: "academic", label: "Academic" },
  { value: "learning", label: "Learning" },
  { value: "problem-solving", label: "Problem Solving" },
];

function getFilteredProjects(value: FilterValue): Project[] {
  if (value === "all") return projects;
  return projects.filter((project) => project.category === value);
}

function ProjectGroup({
  title,
  description,
  projects: groupProjects,
  layout,
}: {
  title: string;
  description: string;
  projects: Project[];
  layout: "featured" | "academic" | "compact";
}) {
  if (groupProjects.length === 0) return null;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {title}
          </h3>
          <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
        </div>
        <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
          {groupProjects.length} {groupProjects.length === 1 ? "item" : "items"}
        </p>
      </div>

      <div
        className={cn(
          layout === "featured" && "grid gap-5",
          layout === "academic" && "grid gap-4 md:grid-cols-2",
          layout === "compact" && "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
        )}
      >
        {groupProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export function ProjectsExplorer() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const reduceMotion = useReducedMotion();

  const visible = getFilteredProjects(activeFilter);
  const software = visible.filter((project) => project.category === "software");
  const academic = visible.filter((project) => project.category === "academic");
  const learning = visible.filter((project) => project.category === "learning");
  const problemSolving = visible.filter(
    (project) => project.category === "problem-solving",
  );

  return (
    <div className="flex flex-col gap-8">
      <div
        className="flex flex-wrap gap-2"
        role="radiogroup"
        aria-label="Project category filter"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => setActiveFilter(filter.value)}
              className={cn(
                "inline-flex min-h-11 items-center rounded-md border px-4 py-2 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out active:translate-y-px",
                isActive
                  ? "border-accent/40 bg-accent/10 text-accent"
                  : "border-border bg-surface text-muted hover:border-accent/30 hover:text-foreground",
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <p className="text-sm text-muted" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "entry" : "entries"}
        {activeFilter === "all"
          ? " across all categories."
          : ` in ${projectCategoryLabels[activeFilter]}.`}
      </p>

      <motion.div
        key={activeFilter}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="flex flex-col gap-12"
      >
        <ProjectGroup
          title="Software Projects"
          description="Primary projects with live demos and repositories."
          projects={software}
          layout="featured"
        />
        <ProjectGroup
          title="Academic Projects"
          description="University projects built as part of coursework."
          projects={academic}
          layout="academic"
        />
        <ProjectGroup
          title="Learning & Coursework"
          description="Repositories for learning, practice, and course work."
          projects={learning}
          layout="compact"
        />
        <ProjectGroup
          title="Problem Solving"
          description="Competitive programming and practice repositories."
          projects={problemSolving}
          layout="compact"
        />
      </motion.div>
    </div>
  );
}
