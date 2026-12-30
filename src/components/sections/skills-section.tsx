import type { LucideIcon } from "lucide-react";
import { Code2, Compass, Database, Layout, Server, Wrench } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { exploringItems, skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

const iconByCategoryId: Record<string, LucideIcon> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-spacing border-b border-border/70"
    >
      <Container className="flex flex-col gap-10 lg:gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Skills"
            title="Tools and technologies I work with."
            description="A practical snapshot of the languages, tools, and areas I use and continue to learn."
            as="h2"
            headingId="skills-heading"
            className="max-w-3xl"
          />
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          {skillCategories.map((category) => {
            const Icon = iconByCategoryId[category.id] ?? Code2;
            const isWide =
              category.id === "languages" || category.id === "frontend";

            return (
              <article
                key={category.id}
                className={cn(
                  "rounded-sm border border-border/80 bg-surface-raised/70 p-6 transition-colors duration-200 hover:border-accent/20",
                  isWide ? "xl:col-span-3" : "xl:col-span-2",
                )}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex size-11 shrink-0 items-center justify-center rounded-sm border border-border bg-surface text-accent"
                    aria-hidden="true"
                  >
                    <Icon className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl">{category.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {category.description}
                    </p>
                  </div>
                </div>

                <ul
                  className="mt-6 flex flex-wrap gap-2"
                  aria-label={category.title}
                >
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-sm border border-border/70 bg-surface/70 px-3 py-1.5 text-sm text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}

          <article className="rounded-sm border border-accent/20 bg-surface/80 p-6 md:col-span-2 xl:col-span-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-start gap-4">
                  <div
                    className="flex size-11 shrink-0 items-center justify-center rounded-sm border border-accent/20 bg-accent/10 text-accent"
                    aria-hidden="true"
                  >
                    <Compass className="size-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
                      Currently exploring
                    </p>
                    <h3 className="mt-3 text-xl sm:text-2xl">
                      Learning in progress
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      Areas I&apos;m actively studying and experimenting with.
                      These are learning interests, not established areas of
                      expertise.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {exploringItems.map((item) => (
                <li
                  key={item.name}
                  className="rounded-sm border border-border/70 bg-surface-raised/50 p-4"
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
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {item.context}
                  </p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}
