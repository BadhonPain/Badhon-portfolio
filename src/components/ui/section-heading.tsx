import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface SectionHeadingProps extends Omit<
  ComponentPropsWithoutRef<"div">,
  "title"
> {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: HeadingLevel;
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Heading = "h2",
  headingId,
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-3", className)} {...props}>
      {eyebrow ? (
        <p className="font-mono text-sm tracking-wide text-accent">{eyebrow}</p>
      ) : null}
      <Heading id={headingId} className="text-balance">
        {title}
      </Heading>
      {description ? (
        <p className="text-base leading-7 text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
