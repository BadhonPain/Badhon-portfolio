import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import {
  BLOG_CATEGORIES,
  type BlogCategory,
  type BlogPost,
  type BlogPostMeta,
  type BlogPostWithCompiledSource,
  BlogContentError,
} from "./types";

const BLOG_CONTENT_DIR = path.join(process.cwd(), "content", "blog");
const MDX_EXTENSION = ".mdx";
const WORDS_PER_MINUTE = 220;

const dateStringSchema = z
  .string()
  .trim()
  .superRefine((value, ctx) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      ctx.addIssue({
        code: "custom",
        message: "must be a valid ISO date in YYYY-MM-DD format",
      });
      return;
    }
    const date = new Date(`${value}T00:00:00.000Z`);
    if (
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    ) {
      ctx.addIssue({
        code: "custom",
        message: "must be a real calendar date in YYYY-MM-DD format",
      });
    }
  });

const frontmatterSchema = z.object({
  title: z.string().trim().min(1, "title is required"),
  description: z.string().trim().min(1, "description is required"),
  date: dateStringSchema,
  updatedAt: z
    .union([dateStringSchema, z.null()])
    .optional()
    .transform((v) => v ?? null),
  category: z.enum(BLOG_CATEGORIES, {
    message: `category must be one of: ${BLOG_CATEGORIES.join(", ")}`,
  }),
  tags: z
    .array(z.string().trim().min(1, "tags must not contain empty strings"))
    .min(1, "tags must contain at least one tag"),
  featured: z.boolean({ message: "featured must be a boolean" }),
  published: z.boolean({ message: "published must be a boolean" }),
  coverImage: z
    .union([z.string().trim().min(1, "coverImage must not be empty"), z.null()])
    .optional()
    .transform((v) => v ?? null),
});

type ParsedFrontmatter = z.infer<typeof frontmatterSchema>;

function assertContentDirExists(): void {
  if (!fs.existsSync(BLOG_CONTENT_DIR)) {
    throw new BlogContentError(
      `content directory not found at ${BLOG_CONTENT_DIR}`,
      { file: "content/blog" },
    );
  }
}

function getMdxFileNames(): string[] {
  assertContentDirExists();
  return fs
    .readdirSync(BLOG_CONTENT_DIR)
    .filter((name) => name.toLowerCase().endsWith(MDX_EXTENSION))
    .sort((a, b) => a.localeCompare(b));
}

function slugFromFileName(fileName: string): string {
  const slug = fileName.slice(0, -MDX_EXTENSION.length).trim();
  if (!slug) {
    throw new BlogContentError("file name must produce a non-empty slug", {
      file: fileName,
    });
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new BlogContentError(
      "slug must be lowercase kebab-case (letters, numbers, hyphens)",
      { file: fileName, field: "slug" },
    );
  }
  return slug;
}

function normalizeDateValue(
  value: unknown,
  field: string,
  file: string,
): unknown {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      throw new BlogContentError("must be a valid date", { file, field });
    }
    return value.toISOString().slice(0, 10);
  }
  return value;
}

function normalizeFrontmatter(
  raw: Record<string, unknown>,
  file: string,
): Record<string, unknown> {
  return {
    ...raw,
    date: normalizeDateValue(raw.date, "date", file),
    updatedAt:
      raw.updatedAt === undefined || raw.updatedAt === null
        ? null
        : normalizeDateValue(raw.updatedAt, "updatedAt", file),
  };
}

function formatZodIssues(issues: z.ZodIssue[], file: string): BlogContentError {
  const first = issues[0];
  const field = first?.path.length ? first.path.join(".") : undefined;
  const details = issues
    .map((issue) => {
      const pathLabel = issue.path.length
        ? issue.path.join(".")
        : "frontmatter";
      return `${pathLabel}: ${issue.message}`;
    })
    .join("; ");
  return new BlogContentError(`invalid frontmatter — ${details}`, {
    file,
    field,
  });
}

function parseMdxFile(fileName: string): BlogPost {
  const fullPath = path.join(BLOG_CONTENT_DIR, fileName);
  let rawFile: string;
  try {
    rawFile = fs.readFileSync(fullPath, "utf8");
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "unable to read file";
    throw new BlogContentError(`could not be read: ${message}`, {
      file: fileName,
    });
  }

  let parsed: matter.GrayMatterFile<string>;
  try {
    parsed = matter(rawFile);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "invalid frontmatter syntax";
    throw new BlogContentError(`invalid frontmatter: ${message}`, {
      file: fileName,
    });
  }

  if (
    !parsed.data ||
    typeof parsed.data !== "object" ||
    Array.isArray(parsed.data)
  ) {
    throw new BlogContentError("frontmatter must be a YAML object", {
      file: fileName,
    });
  }

  const normalized = normalizeFrontmatter(
    parsed.data as Record<string, unknown>,
    fileName,
  );
  const result = frontmatterSchema.safeParse(normalized);
  if (!result.success) {
    throw formatZodIssues(result.error.issues, fileName);
  }

  const frontmatter: ParsedFrontmatter = result.data;
  validateFrontmatterConsistency(frontmatter, fileName);

  const slug = slugFromFileName(fileName);
  const content = parsed.content.trim();
  if (!content) {
    throw new BlogContentError("MDX content must not be empty", {
      file: fileName,
    });
  }

  return {
    ...frontmatter,
    slug,
    readingTimeMinutes: calculateReadingTimeMinutes(content),
    content,
  };
}

function validateFrontmatterConsistency(
  frontmatter: ParsedFrontmatter,
  file: string,
): void {
  if (frontmatter.updatedAt && frontmatter.updatedAt < frontmatter.date) {
    throw new BlogContentError("updatedAt must be the same as or after date", {
      file,
      field: "updatedAt",
    });
  }
}

export function calculateReadingTimeMinutes(source: string): number {
  // Exclude fenced code blocks for a more realistic reading-time estimate.
  const withoutCode = source.replace(/```[\s\S]*?```/g, " ");
  const withoutInlineCode = withoutCode.replace(/`[^`]*`/g, " ");
  const withoutMdxImports = withoutInlineCode.replace(
    /^\s*(import|export)\s.+$/gm,
    " ",
  );
  const withoutTags = withoutMdxImports.replace(/<[^>]+>/g, " ");
  const plainText = withoutTags
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1") // images -> alt text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // links -> label
    .replace(/[#>*_~\-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const wordCount = plainText ? plainText.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
}

function compareByDateDesc(a: BlogPostMeta, b: BlogPostMeta): number {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1;
  return a.slug.localeCompare(b.slug);
}

function loadAllPosts(): BlogPost[] {
  const files = getMdxFileNames();
  const posts = files.map(parseMdxFile);

  const slugs = new Map<string, string>();
  for (const post of posts) {
    const existing = slugs.get(post.slug);
    if (existing) {
      throw new BlogContentError(
        `duplicate slug "${post.slug}" (also defined by ${existing})`,
        { file: `${post.slug}${MDX_EXTENSION}`, field: "slug" },
      );
    }
    slugs.set(post.slug, `${post.slug}${MDX_EXTENSION}`);
  }

  return posts.sort(compareByDateDesc);
}

export function getAllPosts(): BlogPost[] {
  return loadAllPosts();
}

export function getPublishedPosts(): BlogPost[] {
  return loadAllPosts().filter((post) => post.published);
}

export function getPublishedPostMetas(): BlogPostMeta[] {
  return getPublishedPosts().map(toPostMeta);
}

export function getPostBySlug(slug: string): BlogPost | null {
  const normalized = slug.trim();
  if (!normalized) return null;
  const post = loadAllPosts().find((entry) => entry.slug === normalized);
  if (!post || !post.published) return null;
  return post;
}

export function getPostMetaBySlug(slug: string): BlogPostMeta | null {
  const post = getPostBySlug(slug);
  return post ? toPostMeta(post) : null;
}

export function getPostSourceBySlug(
  slug: string,
): BlogPostWithCompiledSource | null {
  const post = getPostBySlug(slug);
  if (!post) return null;
  return {
    ...toPostMeta(post),
    source: post.content,
  };
}

export function getFeaturedPost(): BlogPostMeta | null {
  const published = getPublishedPosts();
  if (published.length === 0) return null;

  const featured = published.filter((post) => post.featured);
  if (featured.length > 1) {
    const names = featured
      .map((post) => `${post.slug}${MDX_EXTENSION}`)
      .join(", ");
    throw new BlogContentError(
      `multiple published posts are marked featured (${names}); mark only one as featured`,
      { file: names, field: "featured" },
    );
  }

  const selected = featured[0] ?? published[0];
  return toPostMeta(selected);
}

export function getPostsByCategory(category: BlogCategory): BlogPostMeta[] {
  return getPublishedPosts()
    .filter((post) => post.category === category)
    .map(toPostMeta);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPostMeta[] {
  const current = getPostBySlug(slug);
  if (!current) return [];

  const currentTags = new Set(current.tags.map((tag) => tag.toLowerCase()));

  return getPublishedPosts()
    .filter((post) => post.slug !== current.slug)
    .map((post) => {
      const sharedTags = post.tags.filter((tag) =>
        currentTags.has(tag.toLowerCase()),
      ).length;
      const sameCategory = post.category === current.category ? 1 : 0;
      return { post, score: sameCategory * 10 + sharedTags };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => {
      if (a.score !== b.score) return b.score - a.score;
      return compareByDateDesc(a.post, b.post);
    })
    .slice(0, Math.max(0, limit))
    .map((entry) => toPostMeta(entry.post));
}

export function getAllPostSlugs(): string[] {
  return getPublishedPosts().map((post) => post.slug);
}

export function getAdjacentPosts(slug: string): {
  previous: BlogPostMeta | null;
  next: BlogPostMeta | null;
} {
  const posts = getPublishedPosts(); // newest first
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return { previous: null, next: null };
  // "Previous" = older, "Next" = newer in chronological reading order
  const newer = index > 0 ? posts[index - 1] : null;
  const older = index < posts.length - 1 ? posts[index + 1] : null;
  return {
    previous: older ? toPostMeta(older) : null,
    next: newer ? toPostMeta(newer) : null,
  };
}

export function toPostMeta(post: BlogPost): BlogPostMeta {
  const { content, ...meta } = post;
  void content;
  return meta;
}

export function getBlogContentDir(): string {
  return BLOG_CONTENT_DIR;
}
