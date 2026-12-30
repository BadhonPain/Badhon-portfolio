"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";

type ShareArticleProps = {
  title: string;
  text: string;
};

export function ShareArticle({ title, text }: ShareArticleProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "shared" | "error">(
    "idle",
  );

  async function handleShare() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url });
        setStatus("shared");
        window.setTimeout(() => setStatus("idle"), 1600);
        return;
      }
      await navigator.clipboard.writeText(url);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 1600);
    } catch (error) {
      // User cancelling native share is not an error worth alarming.
      if (error instanceof DOMException && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        setStatus("copied");
        window.setTimeout(() => setStatus("idle"), 1600);
      } catch {
        setStatus("error");
        window.setTimeout(() => setStatus("idle"), 1600);
      }
    }
  }

  const label =
    status === "copied"
      ? "Link copied"
      : status === "shared"
        ? "Shared"
        : status === "error"
          ? "Copy failed"
          : "Share";

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex min-h-10 items-center gap-2 rounded-sm border border-border/80 bg-surface/40 px-3 py-2 font-mono text-[0.6875rem] tracking-[0.1em] text-muted uppercase transition-colors hover:border-accent/25 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      aria-label="Share this article"
    >
      {status === "copied" || status === "shared" ? (
        <Check className="size-3.5 text-accent" aria-hidden="true" />
      ) : status === "error" ? (
        <Link2 className="size-3.5" aria-hidden="true" />
      ) : (
        <Share2 className="size-3.5" aria-hidden="true" />
      )}
      <span>{label}</span>
    </button>
  );
}
