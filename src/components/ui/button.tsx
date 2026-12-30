import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-background hover:bg-accent/90 active:bg-accent/85 border border-transparent",
  secondary:
    "bg-surface-raised text-foreground border border-border hover:border-accent/50 hover:bg-surface active:bg-surface",
  ghost:
    "bg-transparent text-foreground border border-transparent hover:bg-surface-raised active:bg-surface",
};

export function Button({
  variant = "primary",
  leadingIcon,
  trailingIcon,
  className,
  type = "button",
  disabled = false,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-[background-color,border-color,color,opacity,transform] duration-200 ease-out",
        "active:translate-y-px disabled:pointer-events-none disabled:translate-y-0 disabled:opacity-50",
        variantStyles[variant],
        className,
      )}
      disabled={disabled}
      {...props}
    >
      {leadingIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {leadingIcon}
        </span>
      ) : null}
      {children}
      {trailingIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {trailingIcon}
        </span>
      ) : null}
    </button>
  );
}
