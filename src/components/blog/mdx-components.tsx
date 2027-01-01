import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import { CodeBlock } from "./code-block";
import { RustOwnershipChallenge } from "./RustOwnershipChallenge";
import { cn } from "@/lib/utils";

function Anchor(props: ComponentPropsWithoutRef<"a">) {
  const href = props.href ?? "";
  const className =
    "text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:decoration-accent";
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link {...props} href={href} className={cn(className, props.className)} />
    );
  }
  return (
    <a
      {...props}
      className={cn(className, props.className)}
      target="_blank"
      rel="noreferrer noopener"
    />
  );
}

export const mdxComponents = {
  RustOwnershipChallenge,
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h2
      {...props}
      className={cn(
        "mt-10 mb-4 scroll-mt-24 font-heading text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-[1.75rem]",
        props.className,
      )}
    />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      {...props}
      className={cn(
        "mt-12 mb-4 scroll-mt-24 font-heading text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-[1.75rem]",
        props.className,
      )}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      {...props}
      className={cn(
        "mt-9 mb-3 scroll-mt-24 font-heading text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl",
        props.className,
      )}
    />
  ),
  h4: (props: ComponentPropsWithoutRef<"h4">) => (
    <h4
      {...props}
      className={cn(
        "mt-8 mb-3 scroll-mt-24 font-heading text-lg font-semibold text-foreground",
        props.className,
      )}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p
      {...props}
      className={cn(
        "my-5 text-base leading-8 text-foreground/88",
        props.className,
      )}
    />
  ),
  a: Anchor,
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      {...props}
      className={cn(
        "my-5 list-disc space-y-2 pl-6 text-base leading-8 text-foreground/88 marker:text-accent/70",
        props.className,
      )}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      {...props}
      className={cn(
        "my-5 list-decimal space-y-2 pl-6 text-base leading-8 text-foreground/88 marker:text-muted",
        props.className,
      )}
    />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li {...props} className={cn("pl-1", props.className)} />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      {...props}
      className={cn(
        "my-7 border-l-2 border-accent/50 bg-surface/40 px-5 py-4 text-foreground/85 [&_p]:my-0",
        props.className,
      )}
    />
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr {...props} className={cn("my-10 border-border/70", props.className)} />
  ),
  figure: (props: ComponentPropsWithoutRef<"figure">) => (
    <figure {...props} className={cn("my-7", props.className)} />
  ),
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="my-7 overflow-x-auto border border-border/70">
      <table
        {...props}
        className={cn(
          "w-full min-w-[32rem] border-collapse text-left text-sm",
          props.className,
        )}
      />
    </div>
  ),
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th
      {...props}
      className={cn(
        "border-b border-border/70 bg-surface/60 px-4 py-3 font-semibold text-foreground",
        props.className,
      )}
    />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td
      {...props}
      className={cn(
        "border-b border-border/50 px-4 py-3 align-top leading-7 text-foreground/85",
        props.className,
      )}
    />
  ),
  img: (props: ComponentPropsWithoutRef<"img">) => (
    // eslint-disable-next-line @next/next/no-img-element -- markdown images may be local or external; authored in trusted repo content.
    <img
      {...props}
      alt={props.alt ?? ""}
      loading="lazy"
      className={cn(
        "my-8 h-auto w-full border border-border/70 bg-surface/30",
        props.className,
      )}
    />
  ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => <CodeBlock {...props} />,
  code: (props: ComponentPropsWithoutRef<"code">) => {
    const isBlock =
      typeof props.className === "string" &&
      props.className.includes("language-");
    if (isBlock) {
      return <code {...props} className={cn("font-mono", props.className)} />;
    }
    return (
      <code
        {...props}
        className={cn(
          "rounded-[0.25rem] border border-border/60 bg-surface-raised/70 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground/92",
          props.className,
        )}
      />
    );
  },
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong
      {...props}
      className={cn("font-semibold text-foreground", props.className)}
    />
  ),
};
