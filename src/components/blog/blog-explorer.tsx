"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { BLOG_CATEGORIES, type BlogPostMeta } from "@/lib/blog/types";
import { formatBlogDate, formatReadingTime } from "@/lib/blog/format";
import { cn } from "@/lib/utils";

type BlogExplorerProps = {
  posts: BlogPostMeta[];
};

type CategoryFilter = "All" | (typeof BLOG_CATEGORIES)[number];

export function BlogExplorer({ posts }: BlogExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const availableCategories = useMemo(() => {
    const present = new Set(posts.map((post) => post.category));
    return BLOG_CATEGORIES.filter((category) => present.has(category));
  }, [posts]);

  const filters = useMemo<CategoryFilter[]>(
    () => ["All", ...availableCategories],
    [availableCategories],
  );

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [activeCategory, posts]);

  return (
    <section
      aria-labelledby="latest-notes-heading"
      className="border-b border-border/70 py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <Reveal>
          <div className="grid gap-8 border-b border-border/70 pb-8 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
                Latest notes
              </p>
              <h2
                id="latest-notes-heading"
                className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl"
              >
                Writing from the workbench.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted lg:justify-self-end">
              Notes on concepts, problem solving, and the practical side of
              building software.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                id="category-filter-label"
                className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase"
              >
                Browse by category
              </p>
              <div
                role="radiogroup"
                aria-labelledby="category-filter-label"
                className="mt-3 flex flex-wrap gap-2"
              >
                {filters.map((category) => {
                  const active = category === activeCategory;
                  const count =
                    category === "All"
                      ? posts.length
                      : posts.filter((post) => post.category === category)
                          .length;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setActiveCategory(category)}
                      className={cn(
                        "inline-flex min-h-10 items-center gap-2 rounded-sm border px-3 py-2 font-mono text-[0.6875rem] tracking-[0.1em] uppercase transition-[border-color,background-color,color] duration-200",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                        active
                          ? "border-accent/40 bg-accent/10 text-accent"
                          : "border-border/80 bg-transparent text-muted hover:border-accent/20 hover:text-foreground",
                      )}
                    >
                      <span>{category}</span>
                      <span
                        className={cn(
                          "text-[0.625rem]",
                          active ? "text-accent/80" : "text-muted/70",
                        )}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
              {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
            </p>
          </div>
        </Reveal>

        <div className="mt-10" aria-live="polite">
          {filteredPosts.length === 0 ? (
            <div className="border border-dashed border-border/80 bg-surface/30 px-6 py-10 text-center sm:px-10">
              <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
                No articles in this category
              </p>
              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">
                There are no published notes here yet. Try another category or
                check back later.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {filteredPosts.map((post, index) => (
                <BlogPostItem
                  key={post.slug}
                  post={post}
                  prominent={index === 0 && filteredPosts.length > 1}
                />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

type BlogPostItemProps = {
  post: BlogPostMeta;
  prominent: boolean;
};

function BlogPostItem({ post, prominent }: BlogPostItemProps) {
  return (
    <Reveal delay={prominent ? 0.05 : 0.02}>
      <article
        className={cn(
          "group h-full border border-border/80 bg-surface/35 transition-[border-color,background-color] duration-200 hover:border-accent/25 hover:bg-surface/60",
          prominent && "lg:col-span-2",
        )}
      >
        <div
          className={cn(
            "grid h-full",
            prominent
              ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
              : "grid-cols-1",
          )}
        >
          <Link
            href={`/blog/${post.slug}`}
            className={cn(
              "relative block overflow-hidden border-b border-border/70 bg-surface-raised/40",
              prominent
                ? "min-h-[14rem] sm:min-h-[18rem] lg:min-h-full lg:border-r lg:border-b-0"
                : "min-h-[12rem] sm:min-h-[13rem]",
            )}
            aria-label={`Read article: ${post.title}`}
            tabIndex={-1}
          >
            {post.coverImage ? (
              <>
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  sizes={
                    prominent
                      ? "(min-width: 1024px) 44vw, 100vw"
                      : "(min-width: 1024px) 36vw, 100vw"
                  }
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent"
                />
              </>
            ) : (
              <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--border)_24%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_24%,transparent)_1px,transparent_1px)] bg-[size:40px_40px] opacity-25"
                />
                <p className="relative font-mono text-[0.625rem] tracking-[0.18em] text-accent/75 uppercase">
                  {post.category}
                </p>
                <p
                  className={cn(
                    "relative max-w-sm font-heading font-semibold tracking-[-0.03em] text-foreground/88",
                    prominent
                      ? "text-2xl leading-[1.08] sm:text-3xl"
                      : "text-xl leading-[1.12] sm:text-2xl",
                  )}
                >
                  {post.title}
                </p>
              </div>
            )}
          </Link>

          <div
            className={cn(
              "flex flex-col p-5 sm:p-6",
              prominent && "lg:justify-center lg:p-8",
            )}
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.625rem] tracking-[0.14em] text-muted uppercase">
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

            <h3
              className={cn(
                "mt-4 font-semibold tracking-[-0.02em] text-balance text-foreground",
                prominent
                  ? "text-xl leading-tight sm:text-2xl"
                  : "text-lg leading-tight sm:text-xl",
              )}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="transition-colors duration-200 hover:text-accent"
              >
                {post.title}
              </Link>
            </h3>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
              {post.description}
            </p>

            <div className="mt-5 flex items-center justify-between gap-4 border-t border-border/60 pt-4">
              <p className="truncate text-xs text-muted/80">
                {post.tags.slice(0, 3).join(" · ")}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.12em] text-foreground uppercase transition-colors duration-200 hover:text-accent"
                aria-label={`Read ${post.title}`}
              >
                <span>Read</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
