// assets/projects.js
export const projects = [
  {
    id: 1,
    name: "CRM System",
    client: "Acme Corp",
    developer: "John Doe",
    contactPerson: "Sarah Williams",
    delivery: {
      method: "Online",
      estimatedTime: "3 months",
      contactEmail: "delivery@acme.com",
    },
    techStack: ["React", "Node.js", "PostgreSQL"],
    category: "CRM",
    description:
      "A custom CRM solution for sales teams to track leads and sales pipelines.",
    image: "/images/projects/crm.png",
    liveLink: "https://crm.acme.com",
    demoVideo: "https://youtu.be/demo1",
  },
  {
    id: 2,
    name: "Mobile Shopping App",
    client: "ShopEasy",
    developer: "Jane Smith",
    contactPerson: "Michael Brown",
    delivery: {
      method: "App Store & Play Store",
      estimatedTime: "2 months",
      contactEmail: "support@shopeasy.com",
    },
    techStack: ["React Native", "Firebase"],
    category: "Mobile",
    description:
      "A cross-platform mobile app for seamless online shopping experience.",
    image: "/images/projects/shopeasy.png",
    liveLink: "https://play.google.com/store/apps/details?id=shopeasy",
  },
  {
    id: 3,
    name: "E-Commerce Website",
    client: null,
    developer: "Wahab Ahmed",
    contactPerson: "Wahab Ahmed",
    delivery: {
      method: "Web Delivery",
      estimatedTime: "1.5 months",
      contactEmail: "contact@ecommerce.example.com",
    },
    techStack: ["Next.js", "Tailwind CSS", "Stripe"],
    category: "Web",
    description:
      "A fast and secure e-commerce platform with payment integration.",
    image: "/images/projects/ecommerce.png",
    liveLink: "https://ecommerce.example.com",
  },
  {
    id: 4,
    name: "ERP Solution",
    client: "Global Industries",
    developer: "Alice Johnson",
    contactPerson: "Rachel Green",
    delivery: {
      method: "On-premise Installation",
      estimatedTime: "6 months",
      contactEmail: "erp-support@globalindustries.com",
    },
    techStack: ["Angular", "Java", "MySQL"],
    category: "ERP",
    description:
      "An enterprise resource planning solution for managing operations and inventory.",
    image: "/images/projects/erp.png",
    liveLink: "https://erp.globalindustries.com",
  },
  {
    id: 5,
    name: "Social Networking App",
    client: "Connectify",
    developer: "Mark Wilson",
    contactPerson: "Lisa Carter",
    delivery: {
      method: "App Store & Play Store",
      estimatedTime: "4 months",
      contactEmail: "support@connectify.com",
    },
    techStack: ["Flutter", "Dart", "Firebase"],
    category: "Mobile",
    description:
      "A mobile app connecting users with similar interests through groups and events.",
    image: "/images/projects/socialapp.png",
    liveLink: "https://play.google.com/store/apps/details?id=connectify",
  },
];
