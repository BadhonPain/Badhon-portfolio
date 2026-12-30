import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { BlogPostMeta } from "@/lib/blog/types";

type ArticleNavProps = {
  previous: BlogPostMeta | null;
  next: BlogPostMeta | null;
};

export function ArticleNav({ previous, next }: ArticleNavProps) {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Adjacent articles"
      className="mt-14 border-t border-border/70 pt-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`/blog/${previous.slug}`}
            className="group border border-border/70 bg-surface/20 p-5 transition-colors hover:border-accent/25 hover:bg-surface/40"
          >
            <p className="inline-flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.12em] text-muted uppercase">
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Previous
            </p>
            <p className="mt-3 text-base font-semibold tracking-[-0.02em] text-foreground group-hover:text-accent">
              {previous.title}
            </p>
            <p className="mt-2 font-mono text-[0.625rem] tracking-[0.1em] text-muted uppercase">
              {previous.category}
            </p>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next ? (
          <Link
            href={`/blog/${next.slug}`}
            className="group border border-border/70 bg-surface/20 p-5 text-left transition-colors hover:border-accent/25 hover:bg-surface/40 sm:text-right"
          >
            <p className="inline-flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.12em] text-muted uppercase sm:justify-end">
              Next
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </p>
            <p className="mt-3 text-base font-semibold tracking-[-0.02em] text-foreground group-hover:text-accent">
              {next.title}
            </p>
            <p className="mt-2 font-mono text-[0.625rem] tracking-[0.1em] text-muted uppercase">
              {next.category}
            </p>
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
