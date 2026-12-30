"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type CodeBlockProps = React.ComponentPropsWithoutRef<"pre"> & {
  "data-language"?: string;
  "data-theme"?: string;
};

export function CodeBlock({ children, className, ...props }: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const language = props["data-language"];

  async function handleCopy() {
    const text = preRef.current?.textContent ?? "";
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setFailed(false);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setFailed(true);
      window.setTimeout(() => setFailed(false), 1600);
    }
  }

  return (
    <div className="group/code my-6 overflow-hidden rounded-sm border border-border/80 bg-[#0d1117]">
      <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-surface/40 px-4 py-2">
        <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-muted uppercase">
          {language && language !== "plaintext" ? language : "Code"}
        </p>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-sm px-2 py-1 font-mono text-[0.6875rem] tracking-[0.08em] text-muted uppercase transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          aria-label={copied ? "Code copied" : "Copy code to clipboard"}
        >
          {copied ? (
            <Check className="size-3.5 text-accent" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5" aria-hidden="true" />
          )}
          <span
            className={cn(copied && "text-accent", failed && "text-red-400")}
          >
            {copied ? "Copied" : failed ? "Copy failed" : "Copy"}
          </span>
        </button>
      </div>
      <div className="overflow-x-auto">
        <pre
          ref={preRef}
          className={cn(
            "overflow-x-auto px-4 py-4 text-[0.875rem] leading-7 text-foreground/90 [&_code]:font-mono [&_code]:text-[0.8125rem] sm:[&_code]:text-[0.875rem]",
            className,
          )}
          {...props}
        >
          {children}
        </pre>
      </div>
    </div>
  );
}
