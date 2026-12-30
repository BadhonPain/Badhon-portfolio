import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  calculateReadingTimeMinutes,
  getAdjacentPosts,
  getAllPostSlugs,
  getAllPosts,
  getFeaturedPost,
  getPostBySlug,
  getPostsByCategory,
  getPublishedPostMetas,
  getRelatedPosts,
} from "./posts";
import { extractToc } from "./toc";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const tempFiles: string[] = [];

function writeTemp(name: string, content: string) {
  const full = path.join(BLOG_DIR, name);
  fs.writeFileSync(full, content, "utf8");
  tempFiles.push(full);
}

function cleanup() {
  for (const file of tempFiles.splice(0)) {
    if (fs.existsSync(file)) fs.unlinkSync(file);
  }
}

afterEach(cleanup);

const post = (overrides: Record<string, string>) => `---
title: "${overrides.title ?? "Title"}"
description: "${overrides.description ?? "Description"}"
date: "${overrides.date ?? "2026-01-01"}"
updatedAt: ${overrides.updatedAt ?? "null"}
category: "${overrides.category ?? "Programming"}"
tags:
${(overrides.tags ?? "Test")
  .split(",")
  .map((t) => `  - ${t.trim()}`)
  .join("\n")}
featured: ${overrides.featured ?? "false"}
published: ${overrides.published ?? "false"}
coverImage: ${overrides.coverImage ?? "null"}
---

## Hello

This is a test post body.
`;

describe("blog content", () => {
  it("loads posts and excludes drafts from public queries", () => {
    const all = getAllPosts();
    assert.ok(all.length >= 1);
    const published = getPublishedPostMetas();
    assert.ok(published.every((p) => p.published === true));
    const draft = all.find((p) => p.published === false);
    if (draft) {
      assert.equal(getPostBySlug(draft.slug), null);
      assert.equal(getAllPostSlugs().includes(draft.slug), false);
    }
  });

  it("calculates reading time from content", () => {
    const minutes = calculateReadingTimeMinutes("word ".repeat(500));
    assert.equal(minutes, 3);
  });

  it("extracts toc headings with stable ids", () => {
    const toc = extractToc(
      "## Intro\n\nText\n\n### Details\n\n```ts\n## ignored\n```\n## Intro",
    );
    assert.deepEqual(
      toc.map((t) => [t.level, t.id, t.text]),
      [
        [2, "intro", "Intro"],
        [3, "details", "Details"],
        [2, "intro-1", "Intro"],
      ],
    );
  });

  it("filters published posts by category and excludes drafts", () => {
    writeTemp(
      "zz-pub-prog.mdx",
      post({
        title: "Pub",
        published: "true",
        category: "Programming",
        date: "2026-02-01",
        tags: "A,B",
      }),
    );
    writeTemp(
      "zz-draft-prog.mdx",
      post({
        title: "Draft",
        published: "false",
        category: "Programming",
        date: "2026-02-02",
        tags: "A",
      }),
    );
    const prog = getPostsByCategory("Programming");
    assert.ok(prog.some((p) => p.slug === "zz-pub-prog"));
    assert.ok(!prog.some((p) => p.slug === "zz-draft-prog"));
    assert.ok(prog.every((p) => p.published === true));
  });

  it("returns featured published post", () => {
    const featured = getFeaturedPost();
    // There is at least one published post in real content now.
    if (getPublishedPostMetas().length > 0) {
      assert.ok(featured);
      assert.equal(featured?.published, true);
    }
  });

  it("throws on multiple featured published posts", () => {
    writeTemp(
      "zz-feat-a.mdx",
      post({
        title: "A",
        published: "true",
        featured: "true",
        date: "2026-01-01",
        tags: "A",
      }),
    );
    writeTemp(
      "zz-feat-b.mdx",
      post({
        title: "B",
        published: "true",
        featured: "true",
        date: "2026-01-02",
        tags: "A",
      }),
    );
    assert.throws(
      () => getFeaturedPost(),
      /multiple published posts are marked featured/,
    );
  });

  it("returns adjacent posts and related posts using published content only", () => {
    writeTemp(
      "zz-a.mdx",
      post({
        title: "A",
        published: "true",
        date: "2024-01-01",
        category: "Programming",
        tags: "ZzTag,Code",
      }),
    );
    writeTemp(
      "zz-b.mdx",
      post({
        title: "B",
        published: "true",
        date: "2024-02-01",
        category: "Programming",
        tags: "ZzTag",
      }),
    );
    writeTemp(
      "zz-c.mdx",
      post({
        title: "C",
        published: "true",
        date: "2024-03-01",
        category: "Web Development",
        tags: "ZzTag",
      }),
    );
    const adj = getAdjacentPosts("zz-b");
    assert.equal(adj.next?.slug, "zz-c");
    assert.equal(adj.previous?.slug, "zz-a");
    const related = getRelatedPosts("zz-b");
    assert.ok(related.some((p) => p.slug === "zz-a"));
    assert.ok(related.every((p) => p.slug !== "zz-b"));
    assert.ok(related.every((p) => p.published === true));
  });

  it("reports invalid frontmatter with file and field", () => {
    writeTemp(
      "zz-bad.mdx",
      post({ title: "Bad", date: "not-a-date", published: "false", tags: "A" }),
    );
    assert.throws(
      () => getAllPosts(),
      (err: unknown) => {
        const e = err as { message?: string; file?: string; field?: string };
        assert.equal(e.file, "zz-bad.mdx");
        assert.equal(e.field, "date");
        assert.match(String(e.message), /invalid frontmatter/);
        return true;
      },
    );
  });
});
