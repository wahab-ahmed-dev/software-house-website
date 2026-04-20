"use client";

import {
  Rocket,
  Code,
  Globe,
  Smartphone,
  Layout,
  Database,
  Server,
  Cpu,
  BarChart,
  Shield,
  ChevronRight,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

const services = [
  {
    title: "Custom Web Applications",
    description:
      "Tailored solutions built with modern frameworks like React, Next.js, and Node.js",
    icon: <Code className="w-6 h-6 text-green-400" />,
  },
  {
    title: "E-Commerce Solutions",
    description:
      "Scalable online stores with Shopify, WooCommerce, or custom platforms",
    icon: <Globe className="w-6 h-6 text-green-400" />,
  },
  {
    title: "Mobile Applications",
    description: "Cross-platform apps using React Native or Flutter",
    icon: <Smartphone className="w-6 h-6 text-green-400" />,
  },
  {
    title: "UI/UX Design",
    description:
      "User-centered interfaces that drive engagement and conversions",
    icon: <Layout className="w-6 h-6 text-green-400" />,
  },
  {
    title: "API Development",
    description: "RESTful and GraphQL APIs for seamless integrations",
    icon: <Server className="w-6 h-6 text-green-400" />,
  },
  {
    title: "Cloud Solutions",
    description:
      "AWS, Azure, and GCP implementations for scalable infrastructure",
    icon: <Cpu className="w-6 h-6 text-green-400" />,
  },
];

const techStack = [
  { name: "React/Next.js", category: "Frontend" },
  { name: "Node.js/NestJS", category: "Backend" },
  { name: "TypeScript", category: "Language" },
  { name: "PostgreSQL/MongoDB", category: "Database" },
  { name: "AWS/Azure", category: "Cloud" },
  { name: "Docker/Kubernetes", category: "DevOps" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-32 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            We Build <span className="text-green-400">Digital Experiences</span>{" "}
            That Scale
          </h1>
          <p className="text-xl text-gray-300 mb-10">
            Full-cycle software development agency specializing in web
            applications, e-commerce solutions, and enterprise-grade systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              className="bg-green-600 hover:bg-green-500 text-white px-8 py-6 text-lg"
            >
              <Link href="/contact" className="flex items-center gap-2">
                <Rocket className="w-5 h-5" />
                Get a Free Quote
              </Link>
            </Button>
            <Button
              variant="outline"
              className="text-white border-gray-600 hover:bg-gray-800 px-8 py-6 text-lg"
            >
              View Our Work
            </Button>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="bg-gray-900 py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Technology Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="bg-gray-800 p-4 rounded-lg text-center"
              >
                <div className="text-green-400 font-medium">{tech.name}</div>
                <div className="text-gray-400 text-sm">{tech.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Development Services
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            End-to-end solutions from concept to deployment and beyond
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-gray-800 border-gray-700 hover:border-green-400/30 hover:translate-y-[-4px] transition-all duration-300 group"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center mb-4 group-hover:bg-gray-600 transition-colors">
                  {service.icon}
                </div>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">{service.description}</p>
              </CardContent>
              <CardFooter>
                <Button
                  variant="link"
                  className="text-green-400 hover:text-green-300 px-0"
                  asChild
                >
                  <Link href="#" className="flex items-center gap-1">
                    See Details <ChevronRight className="w-4 h-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Development Process */}
      <section className="bg-gray-900 py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Our Agile Development Process
            </h2>
            <div className="space-y-8">
              {[
                {
                  title: "Discovery & Planning",
                  description:
                    "Requirements gathering and technical specification",
                  icon: <BarChart className="w-6 h-6 text-green-400" />,
                },
                {
                  title: "UI/UX Design",
                  description: "Wireframing, prototyping, and user testing",
                  icon: <Layout className="w-6 h-6 text-green-400" />,
                },
                {
                  title: "Development",
                  description: "Agile sprints with continuous integration",
                  icon: <Code className="w-6 h-6 text-green-400" />,
                },
                {
                  title: "Testing & QA",
                  description: "Automated and manual testing procedures",
                  icon: <Shield className="w-6 h-6 text-green-400" />,
                },
                {
                  title: "Deployment",
                  description: "CI/CD pipeline implementation",
                  icon: <Zap className="w-6 h-6 text-green-400" />,
                },
              ].map((step, index) => (
                <div key={index} className="flex items-start gap-6">
                  <div className="bg-gray-800 p-3 rounded-lg flex-shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-gray-400">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="container mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Success Stories
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Real-world solutions delivering measurable business impact
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-gray-800 border-gray-700 overflow-hidden group">
            <div className="p-6">
              <div className="w-12 h-12 rounded-lg bg-green-400/10 flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                E-Commerce Platform
              </h3>
              <p className="text-gray-400 mb-4">
                Built a custom Shopify Plus solution that increased conversion
                rates by 35% and handled 10,000+ concurrent users during peak
                sales.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">
                  React
                </span>
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">
                  Node.js
                </span>
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">
                  MongoDB
                </span>
              </div>
              <Button variant="link" className="text-green-400 px-0">
                Read Case Study
              </Button>
            </div>
          </Card>

          <Card className="bg-gray-800 border-gray-700 overflow-hidden group">
            <div className="p-6">
              <div className="w-12 h-12 rounded-lg bg-green-400/10 flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">SaaS Application</h3>
              <p className="text-gray-400 mb-4">
                Developed a cloud-based analytics platform processing 1M+
                records daily with real-time dashboards and automated reporting.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">
                  Next.js
                </span>
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">
                  NestJS
                </span>
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">
                  AWS
                </span>
              </div>
              <Button variant="link" className="text-green-400 px-0">
                Read Case Study
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-gray-800 to-gray-900 py-32">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Build Your Next Project?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            Let's discuss how we can turn your vision into a high-performance
            digital solution.
          </p>
          <Button
            asChild
            className="bg-green-600 hover:bg-green-500 text-white px-8 py-6 text-lg"
          >
            <Link href="/contact" className="flex items-center gap-2">
              <Rocket className="w-5 h-5" />
              Start Your Project
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
