// assets/caseStudies.js

export const caseStudies = [
  {
    id: 1,
    title: "CRM for Acme Corp",
    client: "Acme Corp",
    problem:
      "Sales team struggled with lead tracking and outdated spreadsheets.",
    solution:
      "Built a custom CRM using React, Node.js, and PostgreSQL for pipeline visibility and automation.",
    result:
      "Lead conversion increased by 30%, and reporting time dropped by 50%.",
    metrics: {
      conversionRate: "↑ 30%",
      timeSaved: "↓ 50%",
      userAdoption: "95% staff actively using system",
    },
    techStack: ["React", "Node.js", "PostgreSQL"],
    image: "/images/case-studies/acme-crm.png",
  },
  {
    id: 2,
    title: "Mobile App for ShopEasy",
    client: "ShopEasy",
    problem: "Limited mobile reach and high bounce rate on mobile web.",
    solution:
      "Developed a cross-platform mobile app with React Native and Firebase backend.",
    result: "Downloads increased by 200% in 3 months with 4.8★ ratings.",
    metrics: {
      downloads: "↑ 200%",
      retention: "↑ 70% retention rate",
      rating: "4.8 stars on app stores",
    },
    techStack: ["React Native", "Firebase"],
    image: "/images/case-studies/shopeasy-app.png",
  },
];
