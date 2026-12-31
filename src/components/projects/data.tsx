import { RiExternalLinkLine } from "react-icons/ri";
import type { TimelineEntry } from "../ui/timeline";

export const sectionHeading = {
  title: "What I'm working on",
  subTitle: "Let's dive into what I've been up to.",
};

export const timelineData: TimelineEntry[] = [
  {
    title: "CCOS",
    projectUrls: {
      site: {
        url: "https://ccos.milores.net/ccos/login",
        icon: <RiExternalLinkLine size={20} />,
      },
      repo: {
        owner: "SmartData Enterprises Ltd",
        name: "CCOS",
        showStarCount: false,
      },
    },
    imageUrl: "/images/ccos.png",
    description: `Customs Compliance & Operations System built for brokers, importers, and suppliers with role-based workflows. Combines RAG-powered HS code classification over the Canadian tariff schedule, AI document extraction with exception routing, CAD adjustment workflows, and QuickBooks-synced billing.`,
    tech: [
      "Pinecone",
      "LangChain",
      "OpenAI",
      "TypeScript",
      "FastAPI",
      "React.js",
      "PostgreSQL",
      "AWS",
      "Docker",
      "Playwright",
    ],
    cards: {
      a: {
        title: "RAG HS Classification & AI Doc Processing",
        text: `Developed AI-assisted HS code classification using RAG over the Canadian tariff schedule with confidence scoring, plus automated PDF extraction that flags low-confidence fields and routes exceptions for human review.`,
      },
      b: {
        title: "CAD Adjustments & Billing Automation",
        text: `Built end-to-end CAD adjustment workflows covering B3-to-CAD conversion, single and mass adjustments, and submission tracking—paired with time-based billing, rate management, and QuickBooks synchronization.`,
      },
    },
  },
  {
    title: "AdTrak",
    projectUrls: {
      site: {
        url: "https://adtrak.com.au/",
        icon: <RiExternalLinkLine size={20} />,
      },
      repo: {
        owner: "SmartData Enterprises Ltd",
        name: "AdTrak",
        showStarCount: false,
      },
    },
    imageUrl: "/images/adtrak.jpg",
    description: `AI-powered SaaS platform for managing distribution operations, job assignments, and zone-based workflows. Automates quoting, real-time geospatial asset & workforce tracking, route optimization, and recurring Stripe subscription billing.`,
    tech: [
      "OpenAI",
      "TypeScript",
      "Node.js",
      "React.js",
      "TailwindCSS",
      "MongoDB",
      "AWS",
      "Docker",
      "Stripe",
    ],
    cards: {
      a: {
        title: "AI Quote Generation (70% Faster)",
        text: `Built AI-assisted quote generation workflows that reduced quote preparation time by 70% while maintaining consistent pricing rules across zones, jobs, and customer tiers.`,
      },
      b: {
        title: "Geospatial Tracking & Stripe Billing",
        text: `Designed real-time geospatial tracking and route optimization workflows for workforce and asset monitoring, alongside automated Stripe billing and subscription management.`,
      },
    },
  },
  {
    title: "Sustena",
    projectUrls: {
      site: {
        url: "https://www.sap.com/products/data-cloud/partners/vaspp-gmbh-sustenasimplified-esg-reporting-automation.html",
        icon: <RiExternalLinkLine size={20} />,
      },
      repo: {
        owner: "Vaspp Technologies",
        name: "Sustena",
        showStarCount: false,
      },
    },
    imageUrl: "/images/sustena.png",
    description: `AI-powered sustainability platform for managing ESG disclosures across global reporting frameworks including CDP, ESRS, BRSR, and VSME. Streamlines materiality assessments, framework mapping, validation, automated disclosure report generation, and framework-specific AI assistance.`,
    tech: [
      "OpenAI",
      "TypeScript",
      "Next.js",
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "TailwindCSS",
      "Clerk",
      "Stripe",
    ],
    cards: {
      a: {
        title: "AI-Driven ESG Assessments",
        text: `Built assessment workflows evaluating sustainability data against CDP, ESRS, BRSR, and VSME requirements—improving accuracy through AI-assisted framework mapping and validation.`,
      },
      b: {
        title: "Intelligent Reporting & AI Chatbot",
        text: `Automated sustainability disclosures with intelligent report generation and developed an AI-powered chatbot to answer framework-specific queries throughout the reporting lifecycle.`,
      },
    },
  },
];
