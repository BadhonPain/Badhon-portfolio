import { Sprout } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { JourneyTimeline } from "@/components/experience/journey-timeline";
import { currentlyGrowing, journeyMilestones } from "@/data/experience";
import { Reveal } from "@/components/ui/reveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-spacing border-b border-border/70"
    >
      <Container className="flex flex-col gap-10 lg:gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="04 / Experience"
            title="An engineering journey in progress."
            description="A timeline of academic foundations, learning milestones, and project work that shaped how I build software."
            as="h2"
            headingId="experience-heading"
            className="max-w-3xl"
          />
        </Reveal>

        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:items-start">
          <Reveal className="min-w-0">
            <p className="mb-6 font-mono text-xs tracking-[0.16em] text-muted uppercase">
              Milestones
            </p>
            <JourneyTimeline milestones={journeyMilestones} />
          </Reveal>

          <Reveal delay={0.05}>
            <aside
              aria-labelledby="currently-growing-heading"
              className="rounded-sm border border-accent/20 bg-surface/80 p-6 xl:sticky xl:top-24"
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex size-11 shrink-0 items-center justify-center rounded-sm border border-accent/20 bg-accent/10 text-accent"
                  aria-hidden="true"
                >
                  <Sprout className="size-5" />
                </div>
                <div>
                  <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
                    Currently growing
                  </p>
                  <h3
                    id="currently-growing-heading"
                    className="mt-3 text-xl sm:text-2xl"
                  >
                    Learning now
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-muted">
                Ongoing learning interests alongside project and coursework
                work. These are areas I&apos;m actively exploring, not completed
                milestones.
              </p>

              <ul className="mt-6 space-y-4">
                {currentlyGrowing.map((item) => (
                  <li
                    key={item.name}
                    className="border-t border-border/70 pt-4 first:border-t-0 first:pt-0"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-accent"
                      />
                      <p className="text-sm font-medium text-foreground">
                        {item.name}
                      </p>
                    </div>
                    <p className="mt-2 pl-3.5 text-sm leading-6 text-muted">
                      {item.note}
                    </p>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
