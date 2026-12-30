import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { HeroVisual } from "@/components/sections/hero-visual";

const focusAreas = [
  "Software Engineering",
  "DSA & Problem Solving",
  "Full-Stack Development",
  "Systems Programming",
];

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border/70 py-16 sm:py-20 lg:py-28"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="flex flex-col items-start">
          <div className="hero-enter mb-6">
            <div
              className="group relative flex size-20 items-center justify-center rounded-full border border-accent/25 bg-[radial-gradient(circle_at_35%_30%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_55%),linear-gradient(180deg,color-mix(in_srgb,var(--surface-raised)_92%,white_8%),var(--surface))] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:size-24"
              aria-hidden="true"
            >
              <div className="absolute inset-[5px] rounded-full border border-border/70" />
              <span className="relative font-heading text-[1.75rem] font-semibold tracking-[-0.08em] text-foreground sm:text-[2.1rem]">
                B<span className="text-accent">P</span>
              </span>
              <span className="absolute bottom-3 h-[2px] w-6 rounded-full bg-accent/80 sm:bottom-3.5 sm:w-7" />
            </div>
          </div>
          <p className="hero-enter font-mono text-sm tracking-[0.16em] text-accent uppercase">
            BUET CSE Undergraduate
          </p>

          <h1
            id="hero-heading"
            className="hero-enter-delay-1 mt-5 max-w-4xl text-balance"
          >
            <span className="block text-[clamp(2.5rem,8vw,4.75rem)] font-semibold tracking-[-0.04em] text-foreground">
              Badhon Pain
            </span>
            <span className="mt-3 block max-w-3xl text-[clamp(1.5rem,4.2vw,3rem)] font-semibold tracking-[-0.03em] text-muted">
              Building software from strong fundamentals.
            </span>
          </h1>

          <p className="hero-enter-delay-2 mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            I&apos;m a computer science undergraduate interested in software
            engineering, data structures and algorithms, and full-stack
            development. I enjoy understanding how systems work and turning
            careful thinking into useful software.
          </p>

          <div className="hero-enter-delay-3 mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#projects"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-transparent bg-accent px-5 py-2.5 text-sm font-medium text-background transition-[background-color,border-color,color,transform] duration-200 ease-out hover:bg-accent/90 active:translate-y-px active:bg-accent/85"
            >
              Explore Projects
              <ArrowRight
                className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-surface-raised px-5 py-2.5 text-sm font-medium text-foreground transition-[background-color,border-color,color,transform] duration-200 ease-out hover:border-accent/50 hover:bg-surface active:translate-y-px"
            >
              Get in Touch
            </Link>
          </div>

          <ul
            aria-label="Areas of interest"
            className="hero-enter-delay-3 mt-10 flex flex-wrap gap-x-3 gap-y-2"
          >
            {focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-md border border-border/80 bg-surface/50 px-3 py-1.5 font-mono text-[0.6875rem] tracking-wide text-muted"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-enter-delay">
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
