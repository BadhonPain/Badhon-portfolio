import { GraduationCap } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const principles = [
  {
    number: "01",
    title: "Understand fundamentals",
    description:
      "Learn the concepts underneath the tools before relying on abstractions.",
  },
  {
    number: "02",
    title: "Break problems down",
    description:
      "Turn complex tasks into smaller pieces that are easier to reason about.",
  },
  {
    number: "03",
    title: "Build practical solutions",
    description:
      "Focus on software that is clear, useful, and grounded in real needs.",
  },
  {
    number: "04",
    title: "Learn continuously",
    description:
      "Keep expanding depth and range through study, practice, and iteration.",
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-spacing border-b border-border/70"
    >
      <Container className="flex flex-col gap-10 lg:gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="Grounded in fundamentals, focused on building."
            description="A short look at where I study, what I care about, and how I approach engineering work."
            as="h2"
            headingId="about-heading"
            className="max-w-3xl"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="rounded-lg border border-border bg-surface-raised p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
                Background
              </p>
              <h3 className="mt-4 text-2xl sm:text-3xl">
                Curious about how good software is made.
              </h3>
              <div className="mt-5 space-y-4 text-base leading-7 text-muted">
                <p>
                  I&apos;m a Computer Science and Engineering undergraduate at
                  Bangladesh University of Engineering and Technology (BUET).
                  I&apos;m drawn to software engineering and problem solving,
                  especially the kind that rewards clear thinking and careful
                  design.
                </p>
                <p>
                  I like understanding the fundamentals behind the technologies
                  I use. My work so far has involved programming, algorithms,
                  and full-stack development, and I&apos;m currently exploring
                  systems programming as I keep expanding my engineering
                  knowledge.
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              <article className="rounded-lg border border-border bg-surface p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
                      Education
                    </p>
                    <h3 className="mt-4 text-xl sm:text-2xl">
                      Bangladesh University of Engineering and Technology
                    </h3>
                  </div>
                  <div
                    className="flex size-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface-raised text-accent"
                    aria-hidden="true"
                  >
                    <GraduationCap className="size-5" />
                  </div>
                </div>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
                      Department
                    </dt>
                    <dd className="text-sm leading-6 text-foreground">
                      Computer Science and Engineering
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
                      Status
                    </dt>
                    <dd className="text-sm leading-6 text-foreground">
                      Undergraduate
                    </dd>
                  </div>
                </dl>
              </article>

              <article className="rounded-lg border border-border bg-surface p-6">
                <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
                  Engineering principles
                </p>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {principles.map((principle) => (
                    <li key={principle.number} className="space-y-2">
                      <div className="flex items-baseline gap-3">
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-accent"
                        >
                          {principle.number}
                        </span>
                        <h4 className="font-sans text-sm font-semibold tracking-normal text-foreground">
                          {principle.title}
                        </h4>
                      </div>
                      <p className="pl-7 text-sm leading-6 text-muted">
                        {principle.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
