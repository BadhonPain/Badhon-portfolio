import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { formatBlogDate, formatReadingTime } from "@/lib/blog/format";
import type { BlogPostMeta } from "@/lib/blog/types";

type FeaturedPostProps = {
  post: BlogPostMeta;
};

export function FeaturedPost({ post }: FeaturedPostProps) {
  return (
    <section
      aria-labelledby="featured-post-heading"
      className="border-b border-border/70 py-12 sm:py-14 lg:py-16"
    >
      <Container>
        <Reveal>
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
              Featured
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px flex-1 bg-border/70 sm:block"
            />
            <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
              Selected note
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <article className="grid gap-0 border border-border/80 bg-surface/40 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <Link
              href={`/blog/${post.slug}`}
              className="group relative block min-h-[16rem] overflow-hidden border-b border-border/70 bg-surface-raised/50 sm:min-h-[22rem] lg:min-h-full lg:border-r lg:border-b-0"
              aria-label={`Read featured article: ${post.title}`}
            >
              {post.coverImage ? (
                <>
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    sizes="(min-width: 1024px) 52vw, 100vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent"
                  />
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--border)_28%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_28%,transparent)_1px,transparent_1px)] bg-[size:48px_48px] opacity-25"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute top-0 right-0 h-40 w-40 bg-[radial-gradient(circle_at_top_right,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_70%)]"
                  />
                  <p className="relative font-mono text-[0.6875rem] tracking-[0.18em] text-accent/80 uppercase">
                    {post.category}
                  </p>
                  <p className="relative max-w-md font-heading text-3xl leading-[1.05] font-semibold tracking-[-0.03em] text-foreground/90 sm:text-4xl">
                    {post.title}
                  </p>
                </div>
              )}
              <div className="absolute right-4 bottom-4 flex size-10 items-center justify-center border border-border/80 bg-background/70 text-muted backdrop-blur-sm transition-colors duration-200 group-hover:border-accent/30 group-hover:text-accent">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </div>
            </Link>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
                <span className="text-accent/90">{post.category}</span>
                <span aria-hidden="true" className="text-border">
                  /
                </span>
                <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                <span aria-hidden="true" className="text-border">
                  /
                </span>
                <span>{formatReadingTime(post.readingTimeMinutes)}</span>
              </div>

              <h2
                id="featured-post-heading"
                className="mt-5 max-w-2xl text-2xl leading-tight font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-3xl lg:text-4xl"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="transition-colors duration-200 hover:text-accent"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-muted">
                {post.description}
              </p>

              <div className="mt-8 flex items-center gap-5 border-t border-border/70 pt-6">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-foreground uppercase transition-colors duration-200 hover:text-accent"
                >
                  <span>Read article</span>
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                {post.tags.length > 0 ? (
                  <p className="hidden text-sm text-muted sm:block">
                    {post.tags.slice(0, 3).join(" · ")}
                  </p>
                ) : null}
              </div>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}
