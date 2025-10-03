export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  tags: string[];
  accentColor: string;
};

export const projects: Project[] = [
  {
    slug: "mobile-banking-redesign",
    title: "Mobile Banking Redesign",
    summary:
      "End-to-end redesign improving task success by 32% and NPS by +18.",
    year: "2024",
    role: "Lead UX Designer",
    tags: ["UX Research", "IA", "Visual Design", "Prototyping"],
    accentColor: "#2563eb",
  },
  {
    slug: "ecommerce-checkout-ux",
    title: "E‑commerce Checkout UX",
    summary:
      "Reduced checkout friction leading to +12% conversion across web and mobile.",
    year: "2023",
    role: "Product Designer",
    tags: ["Journey Mapping", "A/B Testing", "Design System"],
    accentColor: "#d946ef",
  },
  {
    slug: "saas-analytics-onboarding",
    title: "SaaS Analytics Onboarding",
    summary:
      "Guided onboarding that cut time-to-value by 40% for new teams.",
    year: "2022",
    role: "UX Designer",
    tags: ["Onboarding", "Empty States", "Activation"],
    accentColor: "#10b981",
  },
];


