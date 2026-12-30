import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { Reveal } from "@/components/ui/reveal";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-spacing border-b border-border/70"
    >
      <Container className="flex flex-col gap-10 lg:gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="03 / Projects"
            title="Engineering work and learning in public."
            description="A collection of software projects, academic work, coursework repositories, and problem-solving practice."
            as="h2"
            headingId="projects-heading"
            className="max-w-3xl"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <ProjectsExplorer />
        </Reveal>
      </Container>
    </section>
  );
}
