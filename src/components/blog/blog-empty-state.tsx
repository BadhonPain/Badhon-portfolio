import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function BlogEmptyState() {
  return (
    <section
      aria-labelledby="blog-empty-heading"
      className="border-b border-border/70 py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <Reveal>
          <div className="grid gap-8 border border-border/80 bg-surface/30 p-6 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:p-10">
            <div className="relative min-h-[14rem] overflow-hidden border border-border/70 bg-surface-raised/40 p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--border)_28%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_28%,transparent)_1px,transparent_1px)] bg-[size:44px_44px] opacity-25"
              />
              <div
                aria-hidden="true"
                className="absolute right-0 bottom-0 h-40 w-40 bg-[radial-gradient(circle_at_bottom_right,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_72%)]"
              />
              <p className="relative font-mono text-[0.6875rem] tracking-[0.18em] text-accent/80 uppercase">
                Notes in progress
              </p>
              <p className="relative mt-10 max-w-sm font-heading text-3xl leading-[1.05] font-semibold tracking-[-0.03em] text-foreground/90 sm:text-4xl">
                The first articles are being written.
              </p>
            </div>

            <div className="flex flex-col justify-center">
              <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
                Coming soon
              </p>
              <h2
                id="blog-empty-heading"
                className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl"
              >
                Nothing published yet.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-muted">
                This space will collect notes on computer science, programming,
                software engineering, and lessons from building projects. When
                an article is ready, it will appear here.
              </p>
              <div className="mt-8 border-t border-border/70 pt-5">
                <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
                  Drafts are kept private until they are ready to publish.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
