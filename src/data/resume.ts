import type { Certification, Education, Experience, LeadershipItem, SkillGroup } from "@/types";

export const summary =
  "Software developer with a BS in computer science and experience building internal tools that cumulatively save 1,400 hours annually, automation systems, and full-stack applications, including a machine learning web application that uses LLM tooling to predict marine mammal locations in the Puget Sound from crowd-sourced reports. Background in team leadership and mission-critical operations, with strong skills in Python, SQL, and web development.";

export const experience: Experience[] = [
  {
    organization: "USCG Vessel Traffic Service Puget Sound",
    role: "Traffic Management Specialist / Team Lead",
    period: "December 2021 — Present",
    bullets: [
      "Developed an internal web application to manage 27+ anchorages, supporting ~2,000 annual vessel operations, ensuring compliance with federal policy and saving 1,100 hours annually. (HTML, CSS, SQL, PowerFX)",
      "Built a recordkeeping and reporting system that automated compliance tracking and generated reports for international partners, improving accuracy and reducing manual workload by 300 hours annually. (HTML, CSS, SQL, PowerFX)",
      "Managed a team of 8 personnel, establishing expectations, performance evaluations, and operational readiness.",
      "Facilitated communications between port partners, ensuring safe transit of 1,200 vessels a year through the Puget Sound.",
    ],
  },
  {
    organization: "USCGC Polar Star (WAGB-10), Seattle",
    role: "Classified Communications Systems Specialist",
    period: "December 2019 — December 2021",
    bullets: [
      "Managed and operated Top Secret communications systems to ensure secure communications with land installations.",
      "Managed physical security of Top Secret equipment and spaces, and personnel security ensuring compliance of 150 personnel.",
    ],
  },
];

export const education: Education[] = [
  {
    institution: "Western Governors University",
    credential: "Bachelor of Science, Computer Science",
    period: "March 2023 — September 2025",
    coursework: [
      "C951 Introduction to Artificial Intelligence",
      "C949 Data Structures and Algorithms",
    ],
  },
];

export const certifications: Certification[] = [
  { name: "LPI Linux Foundations", date: "October 2024" },
  { name: "ITIL Foundation", issuer: "Axelos", date: "March 2025" },
  {
    name: "Security Clearance — Top Secret, Tier 5 SSBI",
    date: "2020 — valid through continuous vetting",
  },
];

// A superset of the PDF résumé's skills line. The PDF is space-constrained and
// folds the embedded and self-hosting work into its Projects section; the site
// has room to list that tooling directly. Six groups fill the lg:grid-cols-3
// grid in two even rows.
export const skillGroups: SkillGroup[] = [
  { label: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL", "Java", "C++"] },
  {
    label: "Frameworks & Web",
    items: ["React", "Django", "Django REST Framework", "Vite", "Spring Boot", "HTML", "CSS"],
  },
  {
    label: "Data & ML",
    items: ["XGBoost", "pandas", "Jupyter", "OpenAI API", "PostgreSQL"],
  },
  {
    label: "Infrastructure",
    items: ["Docker", "Linux", "Apache2", "nginx", "Cloudflare", "WireGuard"],
  },
  { label: "Tools", items: ["Git", "GitHub Actions", "REST APIs", "PowerFX"] },
  { label: "Embedded", items: ["ESP32", "ESP-IDF", "Arduino", "CAN bus", "LVGL"] },
];

export const leadership: LeadershipItem[] = [
  {
    title: "NACP Credentialed Sexual Assault Victim Advocate",
    period: "2020 — 2024",
    detail:
      "Nationally credentialed advocate providing confidential support to service members.",
  },
  {
    title: "Nonprofit Coffee Shop Manager — “Polar Starbucks”",
    period: "2019 — 2022",
    detail:
      "Ran the onboard nonprofit coffee shop aboard USCGC Polar Star: inventory, finances, and daily service for 100+ crew members.",
  },
];
