import { assets } from "@/lib/assets";
import type { WhyChooseUsContent } from "@/lib/content/service-details";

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
  eyebrow: "Our Process",
  heading: "How We Work",
  description:
    "A simple, clear, and collaborative process that turns your idea into a successful digital solution.",
  primaryAction: { label: "Start Your Project", href: "/contact#contact-form" },
  secondaryAction: { label: "Watch Our Process", href: "#work-process" },
  image: {
    src: assets.serviceListHero,
    width: 3840,
    height: 1616,
  },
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
