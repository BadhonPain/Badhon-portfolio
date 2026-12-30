import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { ArticleHeader } from "@/components/blog/article-header";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ArticleNav } from "@/components/blog/article-nav";
import { RelatedArticles } from "@/components/blog/related-articles";
import { mdxComponents } from "@/components/blog/mdx-components";
import { compileBlogMdx } from "@/lib/blog/mdx";
import {
  getAdjacentPosts,
  getAllPostSlugs,
  getPostSourceBySlug,
  getRelatedPosts,
} from "@/lib/blog/posts";
import { extractToc } from "@/lib/blog/toc";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostSourceBySlug(slug);
  if (!post) {
    return {
      title: "Article not found",
      robots: { index: false, follow: false },
    };
  }

  const url = new URL(`/blog/${post.slug}`, siteUrl);
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: `${post.date}T00:00:00.000Z`,
      modifiedTime: post.updatedAt
        ? `${post.updatedAt}T00:00:00.000Z`
        : `${post.date}T00:00:00.000Z`,
      authors: ["Badhon Pain"],
      tags: post.tags,
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostSourceBySlug(slug);
  if (!post) notFound();

  const toc = extractToc(post.source);
  const { content } = await compileBlogMdx({
    source: post.source,
    components: mdxComponents,
  });
  const { previous, next } = getAdjacentPosts(post.slug);
  const related = getRelatedPosts(post.slug, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: `${post.date}T00:00:00.000Z`,
    dateModified: post.updatedAt
      ? `${post.updatedAt}T00:00:00.000Z`
      : `${post.date}T00:00:00.000Z`,
    author: {
      "@type": "Person",
      name: "Badhon Pain",
      url: siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: "Badhon Pain",
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    keywords: post.tags,
    articleSection: post.category,
    image: post.coverImage ? [`${siteUrl}${post.coverImage}`] : undefined,
  };

  return (
    <>
      <ReadingProgress targetId="article-content" />
      <ArticleHeader post={post} />
      <section className="py-10 sm:py-12 lg:py-14">
        <Container>
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
            <div className="min-w-0">
              {toc.length >= 2 ? (
                <div className="mb-8 lg:hidden">
                  <TableOfContents items={toc} collapsible />
                </div>
              ) : null}

              <article id="article-content" className="mx-auto max-w-3xl">
                <div className="min-w-0">{content}</div>
                <ArticleNav previous={previous} next={next} />
                <RelatedArticles posts={related} />
              </article>
            </div>

            {toc.length >= 2 ? (
              <aside className="hidden lg:block">
                <div className="sticky top-24 border-l border-border/60 pl-6">
                  <TableOfContents items={toc} />
                </div>
              </aside>
            ) : null}
          </div>
        </Container>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </>
  );
}
