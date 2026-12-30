import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";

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
      className="relative overflow-hidden border-b border-border/70 py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--border)_35%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_35%,transparent)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_68%)]"
      />

      <Container className="relative">
        <Reveal>
          <div className="grid gap-10 border-b border-border/70 pb-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-end lg:gap-16 lg:pb-14">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] text-accent uppercase">
                01 / About
              </p>
              <p className="mt-6 font-mono text-sm tracking-[0.14em] text-muted uppercase">
                CSE Undergraduate <span className="text-accent">·</span> BUET
              </p>
            </div>

            <div>
              <h2
                id="about-heading"
                className="max-w-4xl text-[clamp(2rem,4.8vw,3.75rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-balance text-foreground"
              >
                Grounded in fundamentals,
                <span className="text-muted"> focused on building.</span>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-10 pt-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16 lg:pt-14 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <Reveal delay={0.04}>
            <div className="relative mx-auto w-full max-w-[32rem] lg:mx-0 lg:max-w-none">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -top-3 -left-3 h-20 w-20 border-t border-l border-accent/45"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-3 -bottom-3 h-20 w-20 border-r border-b border-border"
                />

                <div className="relative aspect-[4/5] overflow-hidden border border-border/80 bg-surface">
                  {siteConfig.profileImage ? (
                    <Image
                      src={siteConfig.profileImage}
                      alt={
                        siteConfig.profileImageAlt ??
                        `${siteConfig.name} portrait`
                      }
                      fill
                      className="object-cover object-[center_20%]"
                      sizes="(min-width: 1280px) 34vw, (min-width: 1024px) 42vw, (min-width: 640px) 70vw, 100vw"
                    />
                  ) : (
                    <div className="flex h-full items-end border border-dashed border-border/80 bg-surface-raised p-6">
                      <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
                        Profile image placeholder
                        <span className="mt-2 block tracking-normal text-muted/80 normal-case">
                          Add a portrait at{" "}
                          <code className="text-foreground/80">
                            /public/images/profile/
                          </code>
                        </span>
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background/55 to-transparent"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-4 border-t border-border/70 pt-4">
                  <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-muted uppercase">
                    Badhon Pain
                  </p>
                  <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-muted/80 uppercase">
                    CSE Undergraduate
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal delay={0.08}>
              <div className="max-w-2xl">
                <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
                  Profile
                </p>
                <p className="mt-6 text-lg leading-8 text-foreground/92 sm:text-[1.2rem]">
                  I&apos;m a Computer Science and Engineering undergraduate at
                  Bangladesh University of Engineering and Technology (BUET).
                  I&apos;m drawn to software engineering and problem solving,
                  especially the kind that rewards clear thinking and careful
                  design.
                </p>
                <p className="mt-5 text-base leading-8 text-muted">
                  I like understanding the fundamentals behind the technologies
                  I use. My work so far has involved programming, algorithms,
                  and full-stack development, and I&apos;m currently exploring
                  systems programming as I keep expanding my engineering
                  knowledge.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-10 border-t border-border/70 pt-8">
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
                  <div>
                    <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
                      Education
                    </p>
                    <div className="mt-5 flex items-start gap-4">
                      <div className="relative flex size-14 shrink-0 items-center justify-center border border-border/80 bg-surface/60 p-2.5">
                        <Image
                          src="/images/BUET_LOGO.svg.webp"
                          alt="Bangladesh University of Engineering and Technology (BUET) logo"
                          fill
                          className="object-contain p-2.5"
                          sizes="56px"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xl leading-tight sm:text-2xl">
                          Bangladesh University of Engineering and Technology
                        </h3>
                        <p className="mt-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
                          BUET
                        </p>
                      </div>
                    </div>

                    <dl className="mt-6 grid gap-5 sm:grid-cols-2">
                      <div className="border-t border-border/60 pt-4">
                        <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
                          Department
                        </dt>
                        <dd className="mt-2 text-sm leading-6 text-foreground">
                          Computer Science and Engineering
                        </dd>
                      </div>
                      <div className="border-t border-border/60 pt-4">
                        <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
                          Status
                        </dt>
                        <dd className="mt-2 text-sm leading-6 text-foreground">
                          Undergraduate
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="border-t border-border/70 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                    <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
                      Focus
                    </p>
                    <p className="mt-5 text-sm leading-7 text-muted">
                      Interested in software engineering, algorithms, full-stack
                      development, and the fundamentals behind how systems work.
                    </p>
                    <div className="mt-6 space-y-3">
                      {[
                        "Software engineering",
                        "Problem solving",
                        "Full-stack development",
                        "Systems programming",
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-3 text-sm text-foreground/90"
                        >
                          <span
                            aria-hidden="true"
                            className="h-px w-4 bg-accent/70"
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.14}>
          <div className="mt-14 border-t border-border/70 pt-10 lg:mt-16 lg:pt-12">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.28fr)_minmax(0,0.72fr)] lg:gap-12">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
                  Engineering principles
                </p>
                <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
                  A simple set of habits that guide how I learn and build.
                </p>
              </div>

              <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {principles.map((principle) => (
                  <div
                    key={principle.number}
                    className="group border-t border-border/70 pt-5 transition-colors duration-200 hover:border-accent/30"
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-sm text-accent">
                        {principle.number}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold tracking-tight text-foreground">
                          {principle.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-muted">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
