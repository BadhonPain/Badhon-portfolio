import { ArrowUpRight } from "lucide-react";
import type { JourneyMilestone } from "@/data/experience";

type JourneyItemProps = {
  milestone: JourneyMilestone;
  index: number;
  isLast: boolean;
};

export function JourneyItem({ milestone, index, isLast }: JourneyItemProps) {
  return (
    <div className="relative grid gap-4 pl-10 sm:pl-12 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-8">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 flex h-full w-6 flex-col items-center"
      >
        <span className="flex size-6 items-center justify-center rounded-full border border-accent/40 bg-accent/10">
          <span className="size-2 rounded-full bg-accent" />
        </span>
        {!isLast ? (
          <span className="mt-2 w-px flex-1 bg-linear-to-b from-accent/35 to-border/30" />
        ) : null}
      </div>

      <div className="pt-0.5">
        <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase">
          Milestone {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 text-xl sm:text-2xl">{milestone.title}</h3>
      </div>

      <article className="rounded-sm border border-border/80 bg-surface-raised/70 p-5 transition-colors duration-200 hover:border-accent/20 sm:p-6">
        <p className="text-sm leading-7 text-muted sm:text-base">
          {milestone.summary}
        </p>

        <ul className="mt-5 space-y-3">
          {milestone.points.map((point) => (
            <li
              key={point}
              className="flex gap-3 text-sm leading-6 text-foreground/92"
            >
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/80"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {milestone.links && milestone.links.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
            {milestone.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                aria-label={
                  link.external
                    ? `${link.label} (opens in new tab)`
                    : link.label
                }
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-150 hover:text-accent"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : null}
      </article>
    </div>
  );
}
