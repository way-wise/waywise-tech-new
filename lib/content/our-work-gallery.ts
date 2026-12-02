import { assets } from "@/lib/assets";

export type OurWorkGalleryIcon =
  | "mobile"
  | "web"
  | "blockchain"
  | "software"
  | "ai"
  | "devops"
  | "uiux"
  | "marketing";

export type OurWorkGalleryCard = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
};

export type OurWorkGalleryGroup = {
  id: string;
  eyebrow: string;
  title: string;
  href: string;
  background: string;
  textTone: "light" | "dark";
  icon: OurWorkGalleryIcon;
  projects: OurWorkGalleryCard[];
};

export const ourWorkGallery = {
  eyebrow: "Explore Our Work",
  heading: {
    first: "Real projects.",
    accent: "Digital solutions.",
  },
  description:
    "Explore the apps, websites, and custom software we design and build. Find the right inspiration for your next digital product.",
  actionLabel: "View All Projects",
  groups: [
    {
      id: "mobile-app-development",
      eyebrow: "01 / MOBILE EXPERIENCES",
      title: "Mobile App Development",
      href: "/our-work/mobile-app-development",
      background: "#BB957D",
      textTone: "light",
      icon: "mobile",
      projects: [
        {
          id: "mobile-1",
          title: "Personal Finance App",
          description:
            "Track daily expenses, manage budgets, and stay in control of personal finances.",
          tags: ["FinTech", "Mobile App"],
          href: "/case-study",
          image: {
            src: assets.projectMobileApp,
            width: 1026,
            height: 840,
            alt: "Mobile app screens showing a personal finance interface",
          },
        },
        {
          id: "mobile-2",
          title: "Digital Banking App",
          description:
            "Manage bank accounts, transfer money, and make payments from one simple app.",
          tags: ["Banking", "Mobile App"],
          href: "/case-study",
          image: {
            src: assets.projectSaasDashboard,
            width: 1026,
            height: 840,
            alt: "Digital banking and account overview screens",
          },
        },
        {
          id: "mobile-3",
          title: "Real Estate Mobile App",
          description:
            "Browse properties, save favorites, and connect with agents on the go.",
          tags: ["Real Estate", "Mobile App"],
          href: "/case-study",
          image: {
            src: assets.projectRealEstate,
            width: 1008,
            height: 1232,
            alt: "Real estate mobile and web property showcase",
          },
        },
      ],
    },
    {
      id: "web-design-development",
      eyebrow: "02 / WEBSITES & E-COMMERCE",
      title: "Web Design & Development",
      href: "/our-work/web-design-development",
      background: "#B7BEA7",
      textTone: "dark",
      icon: "web",
      projects: [
        {
          id: "web-1",
          title: "Business Management Platform",
          description:
            "A web-based platform for managing business activities, reports, and daily operations.",
          tags: ["Web App", "Development"],
          href: "/case-study",
          image: {
            src: assets.projectAttorney,
            width: 1026,
            height: 840,
            alt: "Responsive law and business website on laptop and phone",
          },
        },
        {
          id: "web-2",
          title: "E-Commerce Management System",
          description:
            "Manage online products, customer orders, inventory, and sales from one place.",
          tags: ["eCommerce", "Web App"],
          href: "/case-study",
          image: {
            src: assets.portfolioProperty,
            width: 1026,
            height: 840,
            alt: "Web-based management dashboard on laptop and displays",
          },
        },
        {
          id: "web-3",
          title: "Real Estate Website",
          description:
            "A responsive website that makes property discovery and customer inquiries easier.",
          tags: ["Real Estate", "Web Development"],
          href: "/case-study",
          image: {
            src: assets.projectRealEstate,
            width: 1008,
            height: 1232,
            alt: "Real estate website displayed on laptop and smartphone",
          },
        },
      ],
    },
    {
      id: "custom-blockchain-development",
      eyebrow: "03 / DECENTRALIZED DIGITAL SYSTEMS",
      title: "Custom Blockchain Development",
      href: "/our-work/custom-blockchain-development",
      background: "#8CBAEE",
      textTone: "dark",
      icon: "blockchain",
      projects: [
        {
          id: "blockchain-1",
          title: "Verifiable Document Ledger",
          description:
            "Tamper-evident record verification providing cryptographic proof for enterprise compliance.",
          tags: ["Blockchain", "Audit"],
          href: "/case-study",
          image: {
            src: assets.projectSaasDashboard,
            width: 1026,
            height: 840,
            alt: "Verification ledger dashboard",
          },
        },
        {
          id: "blockchain-2",
          title: "Web3 Asset & Wallet Portal",
          description:
            "User-friendly portal connecting wallet authentication with real-time on-chain activity.",
          tags: ["Web3", "Smart Contracts"],
          href: "/case-study",
          image: {
            src: assets.portfolioProperty,
            width: 1026,
            height: 840,
            alt: "Web3 asset portal interface",
          },
        },
        {
          id: "blockchain-3",
          title: "Automated Escrow Contracts",
          description:
            "Milestone-based smart contract workflows with multi-signature approvals and settlement.",
          tags: ["Smart Contracts", "Security"],
          href: "/case-study",
          image: {
            src: assets.projectMobileApp,
            width: 1026,
            height: 840,
            alt: "Escrow smart contract workflow preview",
          },
        },
      ],
    },
    {
      id: "custom-software-development",
      eyebrow: "04 / BESPOKE DIGITAL PRODUCTS",
      title: "Custom Software Development",
      href: "/our-work/custom-software-development",
      background: "#DBB38A",
      textTone: "dark",
      icon: "software",
      projects: [
        {
          id: "software-1",
          title: "Medical Inventory & Claims System",
          description:
            "Custom software for managing medical equipment inventory and claims with daily workflow automation.",
          tags: ["Healthcare", "Custom Software"],
          href: "/case-study",
          image: {
            src: assets.portfolioProperty,
            width: 1026,
            height: 840,
            alt: "Custom inventory management software dashboard",
          },
        },
        {
          id: "software-2",
          title: "Bankruptcy Case Management System",
          description:
            "Replaced legacy desktop software with a custom web-based case and client management platform.",
          tags: ["LegalTech", "Custom Software"],
          href: "/case-study",
          image: {
            src: assets.projectAttorney,
            width: 1026,
            height: 840,
            alt: "Legal case management system interface",
          },
        },
        {
          id: "software-3",
          title: "Provider & Case Coordination Portal",
          description:
            "A digital platform connecting doctors, attorneys, and patients to coordinate personal injury care.",
          tags: ["Portal", "Custom Software"],
          href: "/case-study",
          image: {
            src: assets.projectSaasDashboard,
            width: 1026,
            height: 840,
            alt: "Case coordination portal dashboard",
          },
        },
      ],
    },
    {
      id: "ai-ml-development",
      eyebrow: "05 / INTELLIGENT DIGITAL SOLUTIONS",
      title: "AI & ML Development",
      href: "/our-work/ai-ml-development",
      background: "#81C6E4",
      textTone: "dark",
      icon: "ai",
      projects: [
        {
          id: "ai-1",
          title: "AI Rental Scheduling Assistant",
          description:
            "AI-assisted quoting, availability forecasting, and dispatch optimization for equipment rentals.",
          tags: ["AI Assistant", "Automation"],
          href: "/case-study",
          image: {
            src: assets.projectSaasDashboard,
            width: 1026,
            height: 840,
            alt: "AI scheduling assistant dashboard",
          },
        },
        {
          id: "ai-2",
          title: "Legal Document Summarization",
          description:
            "Automated extraction and case-file summarization reducing review time across client records.",
          tags: ["NLP", "Document AI"],
          href: "/case-study",
          image: {
            src: assets.projectAttorney,
            width: 1026,
            height: 840,
            alt: "Legal document AI workflow",
          },
        },
        {
          id: "ai-3",
          title: "Medical Inventory Forecasting",
          description:
            "Predictive demand insights and anomaly detection for medical equipment supply chains.",
          tags: ["Predictive ML", "Healthcare"],
          href: "/case-study",
          image: {
            src: assets.portfolioProperty,
            width: 1026,
            height: 840,
            alt: "Predictive analytics dashboard",
          },
        },
      ],
    },
    {
      id: "devops-automation",
      eyebrow: "06 / CLOUD & WORKFLOW AUTOMATION",
      title: "DevOps & Automation",
      href: "/our-work/devops-automation",
      background: "#B8B8AC",
      textTone: "dark",
      icon: "devops",
      projects: [
        {
          id: "devops-1",
          title: "Multi-Region Cloud Infrastructure",
          description:
            "Automated provisioning, blue-green deployments, and observability for high-traffic SaaS.",
          tags: ["Cloud", "CI/CD"],
          href: "/case-study",
          image: {
            src: assets.projectSaasDashboard,
            width: 1026,
            height: 840,
            alt: "Cloud infrastructure monitoring dashboard",
          },
        },
        {
          id: "devops-2",
          title: "Compliance Deployment Pipeline",
          description:
            "Hardened CI/CD workflows with automated security checks, backups, and audit logging.",
          tags: ["DevSecOps", "Automation"],
          href: "/case-study",
          image: {
            src: assets.portfolioProperty,
            width: 1026,
            height: 840,
            alt: "Deployment pipeline status dashboard",
          },
        },
        {
          id: "devops-3",
          title: "Enterprise Ops Automation",
          description:
            "Automated data syncs, scheduled jobs, and release pipelines eliminating manual bottlenecks.",
          tags: ["Automation", "DevOps"],
          href: "/case-study",
          image: {
            src: assets.projectRealEstate,
            width: 1008,
            height: 1232,
            alt: "Automated operations web platform",
          },
        },
      ],
    },
    {
      id: "ui-ux-design",
      eyebrow: "07 / DIGITAL PRODUCT EXPERIENCES",
      title: "UI/UX Design",
      href: "/our-work/ui-ux-design",
      background: "#C7BADE",
      textTone: "dark",
      icon: "uiux",
      projects: [
        {
          id: "uiux-1",
          title: "Property Management Dashboard UI",
          description:
            "A calm, structured dashboard redesign simplifying occupancy, rent tracking, and tenant details.",
          tags: ["UI/UX Design", "Design System"],
          href: "/case-study",
          image: {
            src: assets.portfolioProperty,
            width: 1026,
            height: 840,
            alt: "Property management dashboard UI",
          },
        },
        {
          id: "uiux-2",
          title: "Real Estate Discovery Experience",
          description:
            "Responsive web and mobile property search flows focused on visual hierarchy and conversion.",
          tags: ["Web UI/UX", "Mobile UI/UX"],
          href: "/case-study",
          image: {
            src: assets.projectRealEstate,
            width: 1008,
            height: 1232,
            alt: "Real estate discovery UI across devices",
          },
        },
        {
          id: "uiux-3",
          title: "Client Portal Experience Design",
          description:
            "Streamlined onboarding and case status tracking designed to reduce support requests.",
          tags: ["Product Design", "SaaS UI"],
          href: "/case-study",
          image: {
            src: assets.projectMobileApp,
            width: 1026,
            height: 840,
            alt: "Client portal mobile and web UI",
          },
        },
      ],
    },
    {
      id: "digital-marketing-seo",
      eyebrow: "08 / ONLINE VISIBILITY & GROWTH",
      title: "Digital Marketing & SEO",
      href: "/our-work/digital-marketing-seo",
      background: "#D0C7AE",
      textTone: "dark",
      icon: "marketing",
      projects: [
        {
          id: "marketing-1",
          title: "Law Firm SEO & Lead Generation",
          description:
            "Full-site technical SEO, practice-area content, and local search growth for a legal practice.",
          tags: ["Technical SEO", "Local Search"],
          href: "/case-study",
          image: {
            src: assets.projectAttorney,
            width: 1026,
            height: 840,
            alt: "Law firm SEO and conversion website",
          },
        },
        {
          id: "marketing-2",
          title: "Healthcare Clinic Search Growth",
          description:
            "Structured service pages and local SEO improvements driving higher patient bookings.",
          tags: ["SEO", "Conversion"],
          href: "/case-study",
          image: {
            src: assets.projectRealEstate,
            width: 1008,
            height: 1232,
            alt: "High-converting clinic website",
          },
        },
        {
          id: "marketing-3",
          title: "B2B SaaS Funnel Strategy",
          description:
            "Organic acquisition funnel and landing page optimization built to lower acquisition costs.",
          tags: ["Content", "Growth"],
          href: "/case-study",
          image: {
            src: assets.projectSaasDashboard,
            width: 1026,
            height: 840,
            alt: "SaaS growth analytics dashboard",
          },
        },
      ],
    },
  ] satisfies OurWorkGalleryGroup[],
};
