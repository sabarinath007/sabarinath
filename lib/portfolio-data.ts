export type SectionId = "hero" | "about" | "skills" | "contact";

export const PORTFOLIO_PROFILE = {
  contactEmail: "sabaripm007@gmail.com",
  socials: [
    {
      label: "Email",
      value: "sabarinathpm007@gmail.com",
      href: "mailto:sabarinathpm007@gmail.com",
      key: "email" as const,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/sabari",
      href: "https://www.linkedin.com/in/sabarinath-pm",
      key: "linkedin" as const,
    },
    {
      label: "GitHub",
      value: "sabarinathpm",
      href: "https://github.com/sabarinath007",
      key: "github" as const,
    },
  ],
};
