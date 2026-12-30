import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends ComponentPropsWithoutRef<"div"> {
  hoverable?: boolean;
}

export function Card({
  hoverable = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-surface-raised p-6 text-foreground",
        hoverable &&
          "transition-[border-color,background-color] duration-150 hover:border-accent/40 hover:bg-surface-raised/90",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
