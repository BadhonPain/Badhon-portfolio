import Link from "next/link";
import { Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { BackToTopButton } from "@/components/layout/back-to-top-button";
import { navItems } from "@/data/navigation";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const hasSocialLinks = siteConfig.socialLinks.length > 0;
  const hasEmail = Boolean(siteConfig.email);
  const hasContactLinks = hasSocialLinks || hasEmail;

  return (
    <footer className="border-t border-border/80 bg-surface/40">
      <Container className="flex flex-col gap-10 py-10 sm:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-sm font-heading text-lg font-semibold tracking-tight text-foreground no-underline transition-colors hover:text-accent"
            >
              <span aria-hidden="true" className="text-accent">
                &gt;_
              </span>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="text-sm leading-6 text-muted">
              Aspiring software engineer focused on building clear, useful, and
              well-crafted software.
            </p>
            <a
              href="/feed.xml"
              className="inline-flex font-mono text-xs tracking-[0.12em] text-muted uppercase transition-colors hover:text-accent"
            >
              RSS feed
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 sm:gap-12">
            <div className="space-y-3">
              <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
                Navigation
              </p>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors duration-150 hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {hasContactLinks ? (
              <div className="space-y-3">
                <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
                  Contact
                </p>
                <ul className="space-y-2">
                  {siteConfig.socialLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} (opens in new tab)`}
                        className="text-sm text-muted transition-colors duration-150 hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                  {siteConfig.email ? (
                    <li>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="inline-flex items-center gap-2 text-sm break-all text-muted transition-colors duration-150 hover:text-foreground"
                      >
                        <Mail className="size-4 shrink-0" aria-hidden="true" />
                        <span>{siteConfig.email}</span>
                      </a>
                    </li>
                  ) : null}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <BackToTopButton />
        </div>
      </Container>
    </footer>
  );
}
