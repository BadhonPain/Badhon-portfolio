"use client";

import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  function handleClick() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex min-h-11 items-center gap-2 self-start rounded-md px-1 py-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-foreground"
      aria-label="Back to top"
    >
      <span>Back to top</span>
      <ArrowUp className="size-4" aria-hidden="true" />
    </button>
  );
}
