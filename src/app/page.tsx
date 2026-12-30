import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export default function Home() {
  return (
    <main className="flex flex-1 items-center py-16 sm:py-24">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Design System v1"
          title="Foundation components"
          description="A minimal set of reusable UI primitives for the portfolio. This page is a temporary verification surface and will be replaced by real portfolio sections in a later milestone."
          as="h1"
        />

        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary action</Button>
          <Button variant="secondary">Secondary action</Button>
          <Button variant="ghost">Ghost action</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <h2 className="text-xl font-semibold">Surface card</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Uses the raised surface token, border, and consistent spacing for
              readable content blocks.
            </p>
          </Card>
          <Card hoverable>
            <h2 className="text-xl font-semibold">Hoverable card</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Includes a subtle border and surface transition for interactive
              card use cases.
            </p>
          </Card>
        </div>
      </Container>
    </main>
  );
}
