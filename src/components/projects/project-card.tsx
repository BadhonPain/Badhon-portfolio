import Image from "next/image";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
};

function ProjectPreview({ project }: { project: Project }) {
  const initials = project.title
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="relative overflow-hidden rounded-md border border-border/80 bg-background">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--border)_55%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_55%,transparent)_1px,transparent_1px)] bg-[size:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,color-mix(in_srgb,var(--accent)_18%,transparent),transparent_45%)]"
      />
      <div className="relative flex aspect-[16/10] flex-col justify-between p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase">
            Featured project
          </span>
          <span className="rounded-md border border-accent/20 bg-accent/10 px-2 py-1 font-mono text-[0.6875rem] text-accent">
            {initials}
          </span>
        </div>
        <div>
          <p className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {project.title}
          </p>
          {!project.image ? (
            <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
              Preview placeholder — replace with a real screenshot via the
              project data file.
            </p>
          ) : null}
        </div>
      </div>
      {project.image ? (
        <Image
          src={project.image}
          alt={project.imageAlt ?? `${project.title} preview`}
          fill
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          sizes="(min-width: 1280px) 40vw, (min-width: 768px) 50vw, 100vw"
        />
      ) : null}
    </div>
  );
}

function ActionLink({
  href,
  label,
  projectTitle,
  primary = false,
}: {
  href: string;
  label: string;
  projectTitle: string;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} for ${projectTitle} (opens in new tab)`}
      className={cn(
        "group/link inline-flex min-h-11 items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out active:translate-y-px",
        primary
          ? "border border-transparent bg-accent text-background hover:bg-accent/90"
          : "border border-border bg-surface text-foreground hover:border-accent/40 hover:bg-surface-raised",
      )}
    >
      <span>{label}</span>
      <ArrowUpRight
        className="size-4 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isSoftware = project.category === "software";
  const isAcademic = project.category === "academic";

  if (isSoftware) {
    return (
      <article className="group grid gap-5 rounded-sm border border-border/80 bg-surface-raised/70 p-5 transition-[border-color,box-shadow,background-color] duration-200 ease-out hover:border-accent/25 hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)] sm:p-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] xl:items-center">
        <ProjectPreview project={project} />
        <div className="flex min-w-0 flex-col">
          <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
            Software Project
          </p>
          <h3 className="mt-3 text-2xl sm:text-3xl">{project.title}</h3>
          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
            {project.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <ActionLink
                href={project.liveUrl}
                label="Live Demo"
                projectTitle={project.title}
                primary
              />
            ) : null}
            <ActionLink
              href={project.githubUrl}
              label="View Repository"
              projectTitle={project.title}
            />
          </div>
        </div>
      </article>
    );
  }

  if (isAcademic) {
    return (
      <article className="group flex h-full flex-col rounded-sm border border-border/80 bg-surface-raised/70 p-6 transition-[border-color,box-shadow,background-color] duration-200 ease-out hover:border-accent/25 hover:shadow-[0_8px_30px_rgba(0,0,0,0.16)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
              Academic Project
            </p>
            <h3 className="mt-3 text-xl sm:text-2xl">{project.title}</h3>
          </div>
          {project.academicTerm ? (
            <span className="shrink-0 rounded-md border border-accent/20 bg-accent/10 px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-accent">
              Term {project.academicTerm}
            </span>
          ) : null}
        </div>
        <p className="mt-4 flex-1 text-sm leading-7 text-muted">
          {project.description}
        </p>
        <div className="mt-6">
          <ActionLink
            href={project.githubUrl}
            label="View Repository"
            projectTitle={project.title}
          />
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col rounded-sm border border-border/80 bg-surface/80 p-5 transition-[border-color,box-shadow,background-color] duration-200 ease-out hover:border-accent/25 hover:bg-surface-raised/40 hover:shadow-[0_8px_24px_rgba(0,0,0,0.14)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
            {project.category === "problem-solving"
              ? "Problem Solving"
              : "Learning & Coursework"}
          </p>
          <h3 className="mt-2 text-lg font-semibold">{project.title}</h3>
        </div>
        {project.courseLabel ? (
          <span className="shrink-0 rounded-md border border-border bg-surface-raised px-2 py-1 font-mono text-[0.625rem] tracking-wide text-muted">
            {project.courseLabel}
          </span>
        ) : null}
      </div>

      <p className="mt-3 flex-1 text-sm leading-6 text-muted">
        {project.description}
      </p>

      <div className="mt-5">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} repository (opens in new tab)`}
          className="group/link inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground transition-colors duration-200 ease-out hover:text-accent"
        >
          <FolderGit2 className="size-4" aria-hidden="true" />
          <span>View Repository</span>
          <ArrowUpRight
            className="size-4 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}
