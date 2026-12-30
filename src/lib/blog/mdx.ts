import { compileMDX } from "next-mdx-remote/rsc";
import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import type { ReactNode } from "react";

type MdxComponents = MDXRemoteProps["components"];

export type CompiledMdx = {
  content: ReactNode;
  frontmatter: Record<string, unknown>;
};

export type CompileMdxOptions = {
  source: string;
  components?: MdxComponents;
  parseFrontmatter?: boolean;
};

/**
 * Compile trusted, repo-authored MDX source on the server.
 * Uses next-mdx-remote/rsc with safe defaults (JS expressions blocked).
 */
export async function compileBlogMdx({
  source,
  components,
  parseFrontmatter = false,
}: CompileMdxOptions): Promise<CompiledMdx> {
  const { content, frontmatter } = await compileMDX<Record<string, unknown>>({
    source,
    components,
    options: {
      parseFrontmatter,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypePrettyCode,
            {
              theme: "github-dark",
              keepBackground: false,
              defaultLang: "plaintext",
            },
          ],
        ],
        format: "mdx",
      },
      // Trusted local content only. Keep JS expressions blocked by default.
      blockJS: true,
      blockDangerousJS: true,
    },
  });

  return { content, frontmatter };
}
