import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SiteNav } from "@/components/layout/site-nav";
import { siteConfig } from "@/data/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95">
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-18">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm font-heading text-lg font-semibold tracking-tight text-foreground no-underline transition-colors hover:text-accent"
          aria-label={`${siteConfig.name} home`}
        >
          <span aria-hidden="true" className="text-accent">
            &gt;_
          </span>
          <span>{siteConfig.shortName}</span>
        </Link>

        <SiteNav />
      </Container>
    </header>
  );
}
