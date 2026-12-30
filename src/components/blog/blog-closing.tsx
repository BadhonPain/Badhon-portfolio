import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function BlogClosing() {
  return (
    <section aria-labelledby="blog-closing-heading" className="py-14 sm:py-16">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 border-t border-border/70 pt-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
                Beyond the notes
              </p>
              <h2
                id="blog-closing-heading"
                className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl"
              >
                Curious about what I build?
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted">
                The projects section has the work behind the notes — software,
                experiments, and problem-solving in practice.
              </p>
            </div>

            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 self-start font-mono text-xs tracking-[0.14em] text-foreground uppercase transition-colors duration-200 hover:text-accent sm:self-auto"
            >
              <span>See projects</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
