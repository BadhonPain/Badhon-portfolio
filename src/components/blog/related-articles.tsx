import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogPostMeta } from "@/lib/blog/types";
import { formatBlogDate, formatReadingTime } from "@/lib/blog/format";

type RelatedArticlesProps = {
  posts: BlogPostMeta[];
};

export function RelatedArticles({ posts }: RelatedArticlesProps) {
  if (posts.length === 0) return null;

  return (
    <section
      aria-labelledby="related-articles-heading"
      className="mt-14 border-t border-border/70 pt-10"
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
            Keep reading
          </p>
          <h2
            id="related-articles-heading"
            className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-foreground"
          >
            Related articles
          </h2>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="border border-border/70 bg-surface/20 p-5 transition-colors hover:border-accent/25 hover:bg-surface/40"
          >
            <p className="font-mono text-[0.625rem] tracking-[0.12em] text-muted uppercase">
              <span className="text-accent/90">{post.category}</span>
              <span aria-hidden="true" className="px-2 text-border">
                /
              </span>
              <span>{formatReadingTime(post.readingTimeMinutes)}</span>
            </p>
            <h3 className="mt-3 text-lg leading-tight font-semibold tracking-[-0.02em] text-foreground">
              <Link
                href={`/blog/${post.slug}`}
                className="transition-colors hover:text-accent"
              >
                {post.title}
              </Link>
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              {post.description}
            </p>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/60 pt-4">
              <time
                dateTime={post.date}
                className="font-mono text-[0.625rem] tracking-[0.08em] text-muted uppercase"
              >
                {formatBlogDate(post.date)}
              </time>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.1em] text-foreground uppercase hover:text-accent"
                aria-label={`Read ${post.title}`}
              >
                Read <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
