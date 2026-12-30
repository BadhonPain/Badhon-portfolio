"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/navigation";
import { cn } from "@/lib/utils";

const desktopLinkBase =
  "relative rounded-sm px-1 py-2 text-sm font-medium transition-colors duration-150 hover:text-foreground";

const desktopLinkIdle = "text-muted";
const desktopLinkActive = "text-foreground";

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = "mobile-primary-nav";

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    function handleChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  function closeMenu() {
    setOpen(false);
  }

  function toggleMenu() {
    setOpen((value) => !value);
  }

  function isActive(href: string) {
    return href === "/" && pathname === "/";
  }

  return (
    <div className="flex items-center gap-3">
      <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                desktopLinkBase,
                active ? desktopLinkActive : desktopLinkIdle,
              )}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 -bottom-0.5 h-px bg-accent transition-opacity duration-150",
                  active ? "opacity-100" : "opacity-0",
                )}
              />
            </Link>
          );
        })}
      </nav>

      <Link
        href="/#contact"
        className="hidden min-h-11 items-center justify-center rounded-md border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition-[background-color,border-color,color] duration-150 hover:border-accent/70 hover:bg-accent/15 md:inline-flex"
      >
        Contact
      </Link>

      <button
        ref={toggleRef}
        type="button"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-[background-color,border-color,color] duration-150 hover:border-accent/40 hover:bg-surface-raised md:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggleMenu}
      >
        {open ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <Menu className="size-5" aria-hidden="true" />
        )}
      </button>

      {open ? (
        <div className="absolute top-full right-0 left-0 border-b border-border bg-background/98 md:hidden">
          <nav
            id={panelId}
            aria-label="Mobile primary"
            className="mx-auto flex w-full max-w-(--container-max) flex-col px-4 py-4 sm:px-6"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenu}
                  className={cn(
                    "rounded-md px-3 py-3 text-sm font-medium transition-[background-color,color] duration-150",
                    active
                      ? "bg-surface-raised text-foreground"
                      : "text-muted hover:bg-surface hover:text-foreground",
                  )}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span>{item.label}</span>
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-accent"
                      />
                    ) : null}
                  </span>
                </Link>
              );
            })}
            <Link
              href="/#contact"
              onClick={closeMenu}
              className="mt-3 inline-flex min-h-11 items-center justify-center rounded-md border border-accent/40 bg-accent/10 px-4 py-2.5 text-sm font-medium text-accent transition-[background-color,border-color,color] duration-150 hover:bg-accent/15"
            >
              Contact
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
