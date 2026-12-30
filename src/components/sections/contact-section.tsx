import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/contact/contact-form";
import { contactConfig } from "@/data/contact";
import { Reveal } from "@/components/ui/reveal";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.565 2.341 1.113 2.91.851.091-.662.35-1.113.636-1.369-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.029-2.754-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.679.944.679 1.902 0 1.373-.012 2.48-.012 2.818 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

const socialItems = [
  {
    label: "GitHub",
    href: contactConfig.githubUrl,
    description: "Projects, code, and repositories.",
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    href: contactConfig.linkedinUrl,
    description: "Professional profile and updates.",
    icon: LinkedInIcon,
  },
] as const;

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-spacing"
    >
      <Container className="flex flex-col gap-10 lg:gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="05 / Contact"
            title="Have an interesting idea? Let's talk."
            description="Whether it's a project, a question, or just a good conversation about software and problem solving, I'm glad to connect."
            as="h2"
            headingId="contact-heading"
            className="max-w-3xl"
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
          <div className="flex flex-col gap-4">
            <article className="rounded-sm border border-border/80 bg-surface-raised/70 p-6">
              <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
                Email
              </p>
              <h3 className="mt-4 text-xl sm:text-2xl">Send an email</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                The simplest way to reach me is by email.
              </p>
              <a
                href={`mailto:${contactConfig.email}`}
                className="mt-6 inline-flex min-h-11 max-w-full items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium break-all text-foreground transition-[background-color,border-color,color] duration-150 hover:border-accent/40 hover:bg-surface-raised"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span>{contactConfig.email}</span>
              </a>
            </article>

            <article className="rounded-sm border border-border/80 bg-surface/80 p-6">
              <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
                Profiles
              </p>
              <h3 className="mt-4 text-xl sm:text-2xl">Find me online</h3>
              <ul className="mt-6 space-y-3">
                {socialItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.label} profile (opens in new tab)`}
                        className="group flex items-center gap-4 rounded-md border border-border/80 bg-surface-raised/50 px-4 py-4 transition-[border-color,background-color] duration-150 hover:border-accent/30 hover:bg-surface-raised"
                      >
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors duration-150 group-hover:text-accent">
                          <Icon className="size-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-foreground">
                            {item.label}
                          </p>
                          <p className="mt-1 text-sm leading-5 text-muted">
                            {item.description}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="size-4 shrink-0 text-muted transition-colors duration-150 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </article>
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
