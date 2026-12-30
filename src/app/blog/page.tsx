import type { Metadata } from "next";
import { BlogIntro } from "@/components/blog/blog-intro";
import { FeaturedPost } from "@/components/blog/featured-post";
import { BlogExplorer } from "@/components/blog/blog-explorer";
import { BlogEmptyState } from "@/components/blog/blog-empty-state";
import { BlogClosing } from "@/components/blog/blog-closing";
import { getFeaturedPost, getPublishedPostMetas } from "@/lib/blog/posts";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Writing by Badhon Pain about computer science, programming, software engineering, and lessons learned while building things.",
  alternates: {
    canonical: "/blog",
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    title: "Blog | Badhon Pain",
    description:
      "Notes and essays on computer science, programming, software engineering, and the lessons learned while building things.",
    url: new URL("/blog", siteUrl),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Badhon Pain",
    description:
      "Notes and essays on computer science, programming, software engineering, and the lessons learned while building things.",
  },
};

export default function BlogPage() {
  const posts = getPublishedPostMetas();
  const featured = getFeaturedPost();
  const listPosts = featured
    ? posts.filter((post) => post.slug !== featured.slug)
    : posts;

  return (
    <>
      <BlogIntro />
      {featured ? <FeaturedPost post={featured} /> : null}
      {listPosts.length > 0 ? <BlogExplorer posts={listPosts} /> : null}
      {posts.length === 0 ? <BlogEmptyState /> : null}
      <BlogClosing />
    </>
  );
}
