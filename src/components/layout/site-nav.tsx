"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { navItems } from "@/data/navigation";
import { cn } from "@/lib/utils";

const desktopLinkBase =
  "relative rounded-sm px-1 py-2 text-sm font-medium transition-colors duration-150 hover:text-foreground";

const desktopLinkIdle = "text-muted";
const desktopLinkActive = "text-foreground";

const navLinkItems = navItems.filter((item) => item.href !== "/#contact");

function getSectionId(href: string): string | null {
  if (!href.startsWith("/#")) return null;
  return href.slice(2);
}

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = "mobile-primary-nav";
  const reduceMotion = useReducedMotion();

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

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = navItems
      .map((item) => getSectionId(item.href))
      .filter((id): id is string => Boolean(id));

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));

    function onScroll() {
      if (window.scrollY < 120) {
        setActiveSection("home");
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  function closeMenu() {
    setOpen(false);
  }

  function toggleMenu() {
    setOpen((value) => !value);
  }

  function isActive(href: string) {
    const sectionId = getSectionId(href);

    if (pathname !== "/") {
      if (sectionId) return false;
      if (href === "/") return pathname === "/";
      return pathname === href || pathname.startsWith(`${href}/`);
    }

    if (href === "/") return activeSection === "home";
    if (sectionId) return sectionId === activeSection;
    return false;
  }

  return (
    <div className="flex items-center gap-3">
      <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
        {navLinkItems.map((item) => {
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
              onClick={() => {
                const id = getSectionId(item.href);
                if (id) setActiveSection(id);
                if (item.href === "/") setActiveSection("home");
              }}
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
        className={cn(
          "hidden md:inline-flex",
          desktopLinkBase,
          isActive("/#contact") ? desktopLinkActive : desktopLinkIdle,
        )}
        aria-current={isActive("/#contact") ? "page" : undefined}
        onClick={() => setActiveSection("contact")}
      >
        Contact
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 -bottom-0.5 h-px bg-accent transition-opacity duration-150",
            isActive("/#contact") ? "opacity-100" : "opacity-0",
          )}
        />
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

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="mobile-nav"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute top-full right-0 left-0 border-b border-border bg-background/98 md:hidden"
          >
            <nav
              id={panelId}
              aria-label="Mobile primary"
              className="mx-auto flex w-full max-w-(--container-max) flex-col px-4 py-4 sm:px-6"
            >
              {navLinkItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      const id = getSectionId(item.href);
                      if (id) setActiveSection(id);
                      if (item.href === "/") setActiveSection("home");
                      closeMenu();
                    }}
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
                aria-current={isActive("/#contact") ? "page" : undefined}
                onClick={() => {
                  setActiveSection("contact");
                  closeMenu();
                }}
                className={cn(
                  "rounded-md px-3 py-3 text-sm font-medium transition-[background-color,color] duration-150",
                  isActive("/#contact")
                    ? "bg-surface-raised text-foreground"
                    : "text-muted hover:bg-surface hover:text-foreground",
                )}
              >
                <span className="flex items-center justify-between gap-3">
                  <span>Contact</span>
                  {isActive("/#contact") ? (
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-accent"
                    />
                  ) : null}
                </span>
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
