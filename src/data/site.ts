import type { ContactLink } from "@/types";

export const site = {
  name: "Andrew Dorchak",
  role: "Software Developer",
  location: "Seattle, WA",
  domain: "amdorchak.top",
  tagline: "I build data-heavy web applications — and run the infrastructure they live on.",
  intro:
    "Computer science graduate and Coast Guard vessel traffic specialist. I spend my days keeping 1,200 ships a year moving safely through the Puget Sound, and my nights building the software around it: a machine learning model that predicts where orcas will be, a full-stack cookbook my family actually uses, and a rack of self-hosted services that serve both.",
  statusLine: "Open to software engineering roles in the Seattle area or remote.",
  resumePath: "/Andrew-Dorchak-Resume.pdf",
} as const;

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    value: "andrew@amdorchak.top",
    href: "mailto:andrew@amdorchak.top",
  },
  {
    label: "GitHub",
    value: "github.com/billy6262",
    href: "https://github.com/billy6262",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/andrew-dorchak",
    href: "https://www.linkedin.com/in/andrew-dorchak",
  },
];

export const navLinks = [
  { label: "Work", to: "/#work" },
  { label: "Résumé", to: "/resume" },
  { label: "Contact", to: "/#contact" },
];
