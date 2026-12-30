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
  // TODO: Add a verified public email address when approved.
  email: undefined,
  // TODO: Add verified public profile URLs (e.g. GitHub, LinkedIn) when available.
  socialLinks: [],
};
