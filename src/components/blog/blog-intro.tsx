import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function BlogIntro() {
  return (
    <section
      aria-labelledby="blog-heading"
      className="relative overflow-hidden border-b border-border/70 py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--border)_30%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_30%,transparent)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_68%)]"
      />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <Reveal>
            <div>
              <p className="font-mono text-xs tracking-[0.22em] text-accent uppercase">
                Engineering Notes
              </p>
              <h1
                id="blog-heading"
                className="mt-6 max-w-4xl text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[0.96] font-semibold tracking-[-0.045em] text-balance text-foreground"
              >
                Ideas worth
                <span className="text-muted"> understanding.</span>
              </h1>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="max-w-xl lg:justify-self-end">
              <p className="text-base leading-8 text-muted sm:text-lg">
                I write about computer science, programming, software
                engineering, and the lessons I learn while building things.
              </p>
              <div className="mt-6 flex items-center gap-4 border-t border-border/70 pt-5">
                <span aria-hidden="true" className="h-px w-8 bg-accent/70" />
                <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase">
                  A personal engineering blog by Badhon Pain
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
