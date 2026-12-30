import { contactConfig, contactSocialLinks } from "@/data/contact";

export type SocialLink = {
  label: string;
  href: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  title: string;
  description: string;
  /** Public email address. Add a verified address before enabling. */
  email?: string;
  /** Verified public profile links only. */
  socialLinks: SocialLink[];
};

export const siteConfig: SiteConfig = {
  name: "Badhon Pain",
  shortName: "Badhon",
  title: "Badhon Pain",
  description: "Personal portfolio website.",
  email: contactConfig.email,
  socialLinks: contactSocialLinks.map((link) => ({
    label: link.label,
    href: link.href,
  })),
};
