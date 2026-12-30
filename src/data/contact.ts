export type ContactSocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin";
};

export type ContactConfig = {
  eyebrow: string;
  title: string;
  description: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  /**
   * Optional form delivery endpoint (e.g. Formspree). Leave undefined until a
   * real service is configured. The UI must not claim delivery without this.
   */
  formEndpoint?: string;
};

export const contactConfig: ContactConfig = {
  eyebrow: "Get in Touch",
  title: "Have an interesting idea? Let's talk.",
  description:
    "Whether it's a project, a question, or just a good conversation about software and problem solving, I'm glad to connect.",
  email: "badhonpain48@gmail.com",
  githubUrl: "https://github.com/BadhonPain",
  linkedinUrl: "https://www.linkedin.com/in/badhon-pain-634341378/",
  formEndpoint: undefined,
};

export const contactSocialLinks: ContactSocialLink[] = [
  { label: "GitHub", href: contactConfig.githubUrl, icon: "github" },
  { label: "LinkedIn", href: contactConfig.linkedinUrl, icon: "linkedin" },
];
