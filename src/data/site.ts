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
  /** Optional profile photo path from /public (e.g. "/images/profile/badhon.jpg"). */
  profileImage?: string;
  profileImageAlt?: string;
};

export const siteConfig: SiteConfig = {
  name: "Badhon Pain",
  shortName: "Badhon",
  title: "Badhon Pain | Software Engineer & BUET CSE Undergraduate",
  description:
    "Explore the projects, academic work, programming journey, and engineering interests of Badhon Pain, a Computer Science and Engineering undergraduate at BUET.",
  email: contactConfig.email,
  socialLinks: contactSocialLinks.map((link) => ({
    label: link.label,
    href: link.href,
  })),
  profileImage: "/images/profile/badhon.jpg",
  profileImageAlt: "Portrait of Badhon Pain",
};
