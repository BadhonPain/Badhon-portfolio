import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ShareArticle } from "./share-article";
import { formatBlogDate, formatReadingTime } from "@/lib/blog/format";
import type { BlogPostMeta } from "@/lib/blog/types";

type ArticleHeaderProps = {
  post: BlogPostMeta;
};

export function ArticleHeader({ post }: ArticleHeaderProps) {
  return (
    <header className="border-b border-border/70 py-10 sm:py-14 lg:py-16">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-4xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.12em] text-muted uppercase transition-colors hover:text-accent"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back to blog</span>
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
              <span className="text-accent/90">{post.category}</span>
              <span aria-hidden="true" className="text-border">
                /
              </span>
              <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
              {post.updatedAt ? (
                <>
                  <span aria-hidden="true" className="text-border">
                    /
                  </span>
                  <span>
                    Updated{" "}
                    <time dateTime={post.updatedAt}>
                      {formatBlogDate(post.updatedAt)}
                    </time>
                  </span>
                </>
              ) : null}
              <span aria-hidden="true" className="text-border">
                /
              </span>
              <span>{formatReadingTime(post.readingTimeMinutes)}</span>
            </div>

            <h1 className="mt-5 max-w-4xl text-[clamp(2rem,5vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance text-foreground">
              {post.title}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">
              {post.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-border/70 bg-surface/40 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.08em] text-muted uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <ShareArticle title={post.title} text={post.description} />
            </div>
          </div>
        </Reveal>

        {post.coverImage ? (
          <Reveal delay={0.05}>
            <div className="mx-auto mt-10 max-w-5xl">
              <div className="relative aspect-[16/8] overflow-hidden border border-border/70 bg-surface-raised/40">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(min-width: 1280px) 72rem, 100vw"
                />
              </div>
            </div>
          </Reveal>
        ) : null}
      </Container>
    </header>
  );
}
