export const BLOG_CATEGORIES = [
  "DSA & Problem Solving",
  "Programming",
  "Web Development",
  "Computer Science",
  "Engineering Journal",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogFrontmatter = {
  title: string;
  description: string;
  date: string;
  updatedAt: string | null;
  category: BlogCategory;
  tags: string[];
  featured: boolean;
  published: boolean;
  coverImage: string | null;
};

export type BlogPostMeta = BlogFrontmatter & {
  slug: string;
  readingTimeMinutes: number;
};

export type BlogPost = BlogPostMeta & {
  content: string;
};

export type BlogPostWithCompiledSource = BlogPostMeta & {
  /** Raw MDX source (frontmatter stripped) for compilation/rendering. */
  source: string;
};

export class BlogContentError extends Error {
  readonly file: string;
  readonly field?: string;

  constructor(message: string, options: { file: string; field?: string }) {
    super(message);
    this.name = "BlogContentError";
    this.file = options.file;
    this.field = options.field;
  }
}

export function formatBlogContentError(error: BlogContentError): string {
  const location = error.field
    ? `${error.file} (field: ${error.field})`
    : error.file;
  return `[blog content] ${location}: ${error.message}`;
}
