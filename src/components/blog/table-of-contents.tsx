"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { TocItem } from "@/lib/blog/toc";
import { cn } from "@/lib/utils";

type TableOfContentsProps = {
  items: TocItem[];
  collapsible?: boolean;
};

export function TableOfContents({
  items,
  collapsible = false,
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { rootMargin: "0px 0px -65% 0px", threshold: [0, 1] },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  const list = (
    <ol className="space-y-1">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={() => {
                setActiveId(item.id);
                if (collapsible) setOpen(false);
              }}
              className={cn(
                "block border-l px-3 py-2 text-sm leading-6 transition-colors",
                item.level === 3 ? "ml-3" : "",
                active
                  ? "border-accent/70 text-foreground"
                  : "border-border/60 text-muted hover:border-accent/30 hover:text-foreground",
              )}
              aria-current={active ? "location" : undefined}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ol>
  );

  if (collapsible) {
    return (
      <nav
        aria-label="Table of contents"
        className="border border-border/70 bg-surface/30"
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-11 w-full items-center justify-between gap-4 px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          aria-expanded={open}
        >
          <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-accent uppercase">
            On this page
          </span>
          <ChevronDown
            className={cn(
              "size-4 text-muted transition-transform",
              open && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>
        {open ? (
          <div className="border-t border-border/70 px-2 py-3">{list}</div>
        ) : null}
      </nav>
    );
  }

  return (
    <nav aria-label="Table of contents">
      <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-accent uppercase">
        On this page
      </p>
      <div className="mt-4">{list}</div>
    </nav>
  );
}
