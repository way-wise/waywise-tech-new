import { assets } from "@/lib/assets";
import type { WhyChooseUsContent } from "@/lib/content/service-details";
import type { WorkProcessContent } from "@/lib/content/home";

/*
  Content for the /how-we-work ("How We Work") page.
  All copy, links, and model/reason items are managed here.
*/

export const howWeWorkMetadata = {
  title: "How We Work | Way-Wise Tech",
  description:
    "A simple, clear, and collaborative process that turns your idea into a successful digital solution.",
};

export const howWeWorkHero = {
  eyebrow: "OUR WORK PROCESS",
  heading: "We Built Around Your Vision",
  description:
    "We turn your goals into digital solutions through smart planning, expert design, development, and ongoing support.",
  primaryAction: {
    label: "Book a Free Consultation",
    href: "/contact#contact-form",
  },
  secondaryAction: { label: "Explore Our Work", href: "/our-work" },
  image: {
    src: assets.serviceListHero,
    width: 3840,
    height: 1616,
  },
};

/**
 * The /how-we-work page's process content. Kept separate from `homeWorkProcess` so changes here
 * don't update the process sections on other pages.
 */
export const howWeWorkProcess: WorkProcessContent = {
  eyebrow: "How We Bring Ideas to Life",
  heading: {
    first: "From First Idea to",
    accent: "Successful Launch",
  },
  description:
    "A collaborative process transforming your ideas into reliable digital solutions, from discovery to ongoing support.",
  center: {
    title: "Our Work Process",
    leftLabel: "Your Ideas",
    middleLabel: "Working Together",
    rightLabel: "Way Wise Tech",
  },
  steps: [
    {
      number: "01",
      title: "Discovery & Consultation",
      description:
        "Understanding your business goals, vision, challenges, and project needs.",
      icon: "onboarding",
    },
    {
      number: "02",
      title: "Requirements & Planning",
      description:
        "Defining project scope, features, timelines, and technical requirements.",
      icon: "brief",
    },
    {
      number: "03",
      title: "Solution Architecture",
      description:
        "Designing system architecture, selecting technologies, and planning integrations.",
      icon: "roadmap",
    },
    {
      number: "04",
      title: "Proposal & Agreement",
      description:
        "Finalizing project costs, deliverables, timelines, and terms of engagement.",
      icon: "contract",
    },
    {
      number: "05",
      title: "Development & Integration",
      description:
        "Building core features and integrating APIs and essential services.",
      icon: "communication",
    },
    {
      number: "06",
      title: "Quality Assurance & Testing",
      description:
        "Testing functionality, performance, usability, and security to ensure quality.",
      icon: "documentation",
    },
    {
      number: "07",
      title: "Deployment & Launch",
      description:
        "Preparing production environments and deploying your completed solution.",
      icon: "reviews",
    },
    {
      number: "08",
      title: "Maintenance & Support",
      description:
        "Providing ongoing technical support, updates, monitoring, and improvements.",
      icon: "support",
    },
  ],
};

export const howWeWorkWhyItWorks: WhyChooseUsContent = {
  eyebrow: "Why Our Process Works",
  heading: { first: "A Simple Process with", second: "Real Results" },
  description:
    "We keep the process transparent, collaborative, and focused on your business success.",
  image: {
    src: assets.serviceDetailsDifference,
    width: 1500,
    height: 625,
    alt: "Laptop, phone and tablet showing a digital product design",
  },
  reasons: [
    {
      title: ["Collaborative", ""],
      description: "You're involved and informed at every step.",
      icon: "team",
      tone: "#ecd4ba",
    },
    {
      title: ["Goal-Focused", ""],
      description: "We align the solution with your business goals.",
      icon: "lightbulb",
      tone: "#c0d0fe",
    },
    {
      title: ["Efficient", ""],
      description: "A structured process that saves time and reduces risk.",
      icon: "laptop",
      tone: "#fedcdd",
    },
    {
      title: ["Reliable Support", ""],
      description:
        "We stay with you even after launch to ensure long-term success.",
      icon: "chat-check",
      tone: "#cef3e4",
    },
  ],
};

export type EngagementModelIcon = "layers" | "team" | "sync";

export type EngagementModel = {
  title: string;
  description: string;
  icon: EngagementModelIcon;
  highlighted?: boolean;
};

export const howWeWorkEngagement = {
  eyebrow: "Our Engagement Models",
  heading: {
    first: "Flexible Ways to Work",
    accent: "with Us",
  },
  description: "Choose the model that fits your project, team, and timeline.",
  models: [
    {
      title: "Fixed-Price Project",
      description: "A clear scope, timeline, and cost for a defined project.",
      icon: "layers",
    },
    {
      title: "Dedicated Team",
      description: "A skilled team that works exclusively on your project.",
      icon: "team",
      highlighted: true,
    },
    {
      title: "Ongoing Partnership",
      description:
        "Long-term support, maintenance, and continued product growth.",
      icon: "sync",
    },
  ] satisfies EngagementModel[],
};
