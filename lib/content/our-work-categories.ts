import { assets } from "@/lib/assets";
import type { WorkProcessContent } from "@/lib/content/home";
import type { servicesFaq } from "@/lib/content/faq";
import type { industriesTrustSection, industryStats } from "@/lib/content/industries";
import { portfolioHero, portfolioProjects, type PortfolioProject } from "@/lib/content/portfolio";

export type PortfolioHeroContent = {
  eyebrow: string;
  heading: { first: string; accent: string };
  description: string;
  primaryAction: { label: string; href: string };
  secondaryAction: { label: string; href: string };
  imageSrc?: string;
  imageAlt: string;
};

export type PortfolioProjectItem = PortfolioProject & {
  categories: string[];
  href?: string;
};

export type PortfolioProjectsContent = {
  eyebrow: string;
  heading: { first: string; accent: string };
  description: string;
  categories: string[];
  filterLabel: string;
  projects: PortfolioProjectItem[];
};

export type OurWorkCategoryContent = {
  /** URL segment under /our-work/[slug]. */
  slug: string;
  /** Category label matching the pill on /our-work. */
  category: string;
  metadata: {
    title: string;
    description: string;
  };
  hero: PortfolioHeroContent;
  projectsSection: PortfolioProjectsContent;
  /** Optional per-category overrides for the shared sections below the project grid. */
  trustSection?: {
    header: typeof industriesTrustSection;
    stats: typeof industryStats;
  };
  workProcess?: WorkProcessContent;
  faq?: typeof servicesFaq;
};

function makeCategoryProjects(
  category: string,
  items: Array<Omit<PortfolioProjectItem, "id">>,
): PortfolioProjectItem[] {
  return items.map((item, index) => ({
    ...item,
    id: `${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
    categories: ["All", ...item.categories],
  }));
}

export const ourWorkCategories: OurWorkCategoryContent[] = [
  {
    slug: "websites",
    category: "Websites",
    metadata: {
      title: "Websites Portfolio | Way-Wise Tech",
      description:
        "Explore high-performing, conversion-focused websites built by Way-Wise Tech across legal, healthcare, real estate, and service industries.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Portfolio — Websites",
      heading: { first: "Modern Websites.", accent: "Measurable Growth." },
      description:
        "We design and build fast, responsive, SEO-ready websites tailored to turn visitors into qualified leads and loyal customers.",
    },
    projectsSection: {
      eyebrow: "Website Case Studies",
      heading: { first: "Websites Built", accent: "for Real Impact" },
      description:
        "Browse our custom website builds engineered for speed, clarity, and conversion.",
      categories: [
        "All",
        "Corporate Websites",
        "Law & Legal",
        "Healthcare",
        "Real Estate",
      ],
      filterLabel: "Filter website projects by type",
      projects: makeCategoryProjects("Websites", [
        {
          title: "Real Estate & Property Showcase",
          description:
            "A modern property website with interactive listings, neighborhood guides, and streamlined inquiry capture.",
          tags: ["Real Estate", "Websites"],
          categories: ["Corporate Websites", "Real Estate"],
          href: "/case-study",
          image: {
            src: assets.projectRealEstate,
            width: 1008,
            height: 1232,
            alt: "Laptop and phone on a desk showing a real estate website with featured properties",
          },
        },
        {
          title: "Personal Injury Law Firm Website",
          description:
            "A high-trust legal website built to showcase case results, practice areas, and streamline client consultations.",
          tags: ["Law & Legal", "SEO"],
          categories: ["Corporate Websites", "Law & Legal"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Healthcare Clinic & Booking Portal",
          description:
            "A patient-friendly medical website with provider profiles, service pages, and simplified online scheduling.",
          tags: ["Healthcare", "Websites"],
          categories: ["Healthcare"],
          href: "/case-study",
          image: portfolioProjects.projects[2].image,
        },
      ]),
    },
  },
  {
    slug: "mobile-apps",
    category: "Mobile Apps",
    metadata: {
      title: "Mobile Apps Portfolio | Way-Wise Tech",
      description:
        "Discover iOS and Android mobile applications engineered by Way-Wise Tech for seamless user experiences and reliable performance.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Portfolio — Mobile Apps",
      heading: { first: "Mobile Apps.", accent: "Built to Scale." },
      description:
        "From consumer apps to field-service tools, we build intuitive iOS and Android experiences that users rely on every day.",
    },
    projectsSection: {
      eyebrow: "Mobile App Case Studies",
      heading: { first: "Apps Designed", accent: "for Everyday Use" },
      description:
        "Explore cross-platform and native mobile applications crafted for speed and usability.",
      categories: [
        "All",
        "iOS & Android",
        "Field Service Apps",
        "Healthcare Apps",
        "Companion Apps",
      ],
      filterLabel: "Filter mobile app projects by type",
      projects: makeCategoryProjects("Mobile Apps", [
        {
          title: "Field Technician Dispatch App",
          description:
            "Mobile job scheduling, route updates, and digital invoicing for home service and repair teams.",
          tags: ["Field Service", "iOS & Android"],
          categories: ["iOS & Android", "Field Service Apps"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Patient Care & Appointment App",
          description:
            "Secure mobile access to upcoming visits, care reminders, and direct clinic messaging.",
          tags: ["Healthcare", "Mobile App"],
          categories: ["iOS & Android", "Healthcare Apps"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "Property Management Mobile Companion",
          description:
            "On-the-go maintenance tracking, tenant requests, and rent collection insights for property managers.",
          tags: ["Companion App", "Real Estate"],
          categories: ["Companion Apps"],
          href: "/case-study",
          image: portfolioProjects.projects[2].image,
        },
      ]),
    },
  },
  {
    slug: "saas-platforms",
    category: "SaaS Platforms",
    metadata: {
      title: "SaaS Platforms Portfolio | Way-Wise Tech",
      description:
        "See how Way-Wise Tech architects multi-tenant SaaS platforms with billing, role-based access, and AI-assisted workflows.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Portfolio — SaaS Platforms",
      heading: { first: "SaaS Platforms.", accent: "Engineered to Last." },
      description:
        "We partner with founders and enterprises to build scalable, multi-tenant SaaS products from MVP to full production.",
    },
    projectsSection: {
      eyebrow: "SaaS Case Studies",
      heading: { first: "Scalable SaaS", accent: "Products We Built" },
      description:
        "Multi-tenant cloud platforms built for recurring revenue, automation, and smooth onboarding.",
      categories: [
        "All",
        "Multi-Tenant SaaS",
        "AI-Powered Tools",
        "LegalTech SaaS",
        "Operations Dashboards",
      ],
      filterLabel: "Filter SaaS projects by type",
      projects: makeCategoryProjects("SaaS Platforms", [
        {
          title: "Heavy Equipment Rental SaaS",
          description:
            "Custom rental management SaaS with booking, scheduling, inventory tracking, and AI-assisted operations.",
          tags: ["Multi-Tenant", "AI Tools"],
          categories: ["Multi-Tenant SaaS", "AI-Powered Tools"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Legal Case Management SaaS",
          description:
            "Unified client intake, case tracking, document workflows, and team collaboration in one cloud platform.",
          tags: ["LegalTech", "SaaS"],
          categories: ["Multi-Tenant SaaS", "LegalTech SaaS"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "Property Management Platform",
          description:
            "End-to-end SaaS dashboard covering occupancy, rent collection, and tenant communication.",
          tags: ["Dashboards", "SaaS"],
          categories: ["Operations Dashboards"],
          href: "/case-study",
          image: portfolioProjects.projects[2].image,
        },
      ]),
    },
  },
  {
    slug: "custom-software",
    category: "Custom Software",
    metadata: {
      title: "Custom Software Portfolio | Way-Wise Tech",
      description:
        "Explore custom software systems built by Way-Wise Tech to replace legacy tools, automate operations, and unify business data.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Portfolio — Custom Software",
      heading: { first: "Custom Software.", accent: "Tailored Operations." },
      description:
        "We build bespoke software systems around your exact workflows, replacing manual spreadsheets and outdated legacy tools.",
    },
    projectsSection: {
      eyebrow: "Custom Software Case Studies",
      heading: { first: "Software Built", accent: "Around Your Workflow" },
      description:
        "Purpose-built internal systems, portals, and integrations that simplify complex daily operations.",
      categories: [
        "All",
        "Inventory & Claims",
        "Case Management",
        "Coordination Portals",
        "Legacy Modernization",
      ],
      filterLabel: "Filter custom software projects by type",
      projects: makeCategoryProjects("Custom Software", [
        {
          title: "Medical Inventory & Claims System",
          description:
            "Custom software for managing medical equipment inventory and claims, simplifying daily operations.",
          tags: ["Inventory & Claims", "Healthcare"],
          categories: ["Inventory & Claims"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Bankruptcy Case & Office System",
          description:
            "Replaced legacy desktop software with a custom web-based case and client management platform.",
          tags: ["Case Management", "Modernization"],
          categories: ["Case Management", "Legacy Modernization"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "Provider & Case Coordination Portal",
          description:
            "A digital platform connecting doctors, attorneys, and patients to coordinate personal injury care.",
          tags: ["Coordination Portal", "Custom Software"],
          categories: ["Coordination Portals", "Case Management"],
          href: "/case-study",
          image: portfolioProjects.projects[2].image,
        },
      ]),
    },
  },
  {
    slug: "ui-ux-design",
    category: "UI/UX Design",
    metadata: {
      title: "UI/UX Design Portfolio | Way-Wise Tech",
      description:
        "View UI/UX product design work by Way-Wise Tech — intuitive interfaces, design systems, and conversion-focused user flows.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Portfolio — UI/UX Design",
      heading: { first: "Intuitive Design.", accent: "Seamless Experiences." },
      description:
        "We craft clean, user-centered interfaces and scalable design systems that make complex products effortless to use.",
    },
    projectsSection: {
      eyebrow: "UI/UX Design Case Studies",
      heading: { first: "Interfaces Crafted", accent: "for Clarity" },
      description:
        "From wireframes and prototypes to pixel-perfect production interfaces across web and mobile.",
      categories: [
        "All",
        "Website UI/UX Design",
        "Mobile App UI/UX",
        "SaaS Dashboards",
        "Design Systems",
      ],
      filterLabel: "Filter UI/UX design projects by type",
      projects: makeCategoryProjects("UI/UX Design", [
        {
          title: "Property Management Dashboard UI",
          description:
            "A calm, structured dashboard redesign simplifying occupancy, rent tracking, and tenant details.",
          tags: ["SaaS Dashboards", "Design Systems"],
          categories: ["SaaS Dashboards", "Design Systems"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Real Estate Discovery Experience",
          description:
            "Responsive web and mobile property search flows focused on visual hierarchy and lead conversion.",
          tags: ["Website UI/UX", "Mobile App UI/UX"],
          categories: ["Website UI/UX Design", "Mobile App UI/UX"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "Client Portal Experience Design",
          description:
            "Streamlined onboarding and case status tracking designed to reduce support requests.",
          tags: ["Website UI/UX", "SaaS Dashboards"],
          categories: ["Website UI/UX Design", "SaaS Dashboards"],
          href: "/case-study",
          image: portfolioProjects.projects[2].image,
        },
      ]),
    },
  },
  {
    slug: "ecommerce",
    category: "eCommerce",
    metadata: {
      title: "eCommerce Portfolio | Way-Wise Tech",
      description:
        "Explore eCommerce storefronts and digital commerce solutions built by Way-Wise Tech to increase conversions and simplify operations.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Portfolio — eCommerce",
      heading: { first: "Smart Storefronts.", accent: "Higher Conversions." },
      description:
        "We build fast, reliable eCommerce experiences with intuitive product discovery, smooth checkout, and inventory integration.",
    },
    projectsSection: {
      eyebrow: "eCommerce Case Studies",
      heading: { first: "Commerce Experiences", accent: "Built to Sell" },
      description:
        "Online stores and B2B ordering portals designed to simplify purchasing and boost revenue.",
      categories: [
        "All",
        "Retail Storefronts",
        "B2B Ordering Portals",
        "Subscriptions",
        "Custom Checkout",
      ],
      filterLabel: "Filter eCommerce projects by type",
      projects: makeCategoryProjects("eCommerce", [
        {
          title: "Multi-Category Retail Storefront",
          description:
            "High-speed storefront with faceted filtering, mobile-first product pages, and streamlined checkout.",
          tags: ["Retail Storefront", "Custom Checkout"],
          categories: ["Retail Storefronts", "Custom Checkout"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "B2B Equipment & Parts Portal",
          description:
            "Custom ordering portal with account pricing, bulk reorders, and real-time stock visibility.",
          tags: ["B2B Portal", "eCommerce"],
          categories: ["B2B Ordering Portals"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Subscription & Digital Checkout Flow",
          description:
            "Conversion-focused checkout and customer portal built for recurring orders and retention.",
          tags: ["Subscriptions", "Custom Checkout"],
          categories: ["Subscriptions", "Custom Checkout"],
          href: "/case-study",
          image: portfolioProjects.projects[2].image,
        },
      ]),
    },
  },
  {
    slug: "branding",
    category: "Branding",
    metadata: {
      title: "Branding Portfolio | Way-Wise Tech",
      description:
        "Discover brand identity, visual systems, and digital positioning work created by Way-Wise Tech for growing businesses.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Portfolio — Branding",
      heading: { first: "Distinct Brands.", accent: "Lasting Trust." },
      description:
        "We help businesses define a cohesive visual identity, clear messaging, and a confident presence across every digital touchpoint.",
    },
    projectsSection: {
      eyebrow: "Branding Case Studies",
      heading: { first: "Brand Systems", accent: "Built to Stand Out" },
      description:
        "Visual identities, typography, and digital brand guidelines that elevate how customers perceive you.",
      categories: [
        "All",
        "Visual Identity",
        "Digital Brand Systems",
        "Rebrands",
        "Brand Guidelines",
      ],
      filterLabel: "Filter branding projects by type",
      projects: makeCategoryProjects("Branding", [
        {
          title: "Law Firm Brand & Digital Refresh",
          description:
            "Cohesive visual identity, color system, and authoritative web presence for a growing practice.",
          tags: ["Visual Identity", "Rebrands"],
          categories: ["Visual Identity", "Rebrands"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "PropTech Brand & Product Identity",
          description:
            "Unified brand language bridging marketing pages, product UI, and investor materials.",
          tags: ["Digital Brand Systems", "Brand Guidelines"],
          categories: ["Digital Brand Systems", "Brand Guidelines"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Healthcare Network Visual System",
          description:
            "Accessible, trustworthy brand guidelines applied across web, print, and patient portals.",
          tags: ["Visual Identity", "Brand Guidelines"],
          categories: ["Visual Identity", "Brand Guidelines"],
          href: "/case-study",
          image: portfolioProjects.projects[2].image,
        },
      ]),
    },
  },
  {
    slug: "digital-marketing-seo",
    category: "Digital Marketing & SEO",
    metadata: {
      title: "Digital Marketing & SEO Portfolio | Way-Wise Tech",
      description:
        "Explore SEO, search visibility, and digital growth campaigns delivered by Way-Wise Tech.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Portfolio — Digital Marketing & SEO",
      heading: { first: "Higher Visibility.", accent: "Measurable Growth." },
      description:
        "We help businesses attract targeted traffic, improve search rankings, and convert visitors into qualified leads.",
    },
    projectsSection: {
      eyebrow: "Marketing & SEO Case Studies",
      heading: { first: "Growth Campaigns", accent: "That Deliver" },
      description:
        "Search optimization, content strategy, and conversion-focused campaigns built for measurable ROI.",
      categories: [
        "All",
        "Technical SEO",
        "Local Search",
        "Content & Funnel",
        "Conversion Optimization",
      ],
      filterLabel: "Filter marketing and SEO projects by type",
      projects: makeCategoryProjects("Digital Marketing & SEO", [
        {
          title: "Law Firm SEO & Lead Generation",
          description:
            "Full-site technical SEO, practice-area content, and local search growth for a personal injury firm.",
          tags: ["Technical SEO", "Local Search"],
          categories: ["Technical SEO", "Local Search"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "Healthcare Clinic Search Growth",
          description:
            "Structured service pages and local SEO improvements driving higher patient appointment bookings.",
          tags: ["Local Search", "Conversion"],
          categories: ["Local Search", "Conversion Optimization"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "B2B SaaS Content & Funnel Strategy",
          description:
            "Organic acquisition funnel and landing page optimization built to lower customer acquisition costs.",
          tags: ["Content & Funnel", "Technical SEO"],
          categories: ["Content & Funnel", "Technical SEO"],
          href: "/case-study",
          image: portfolioProjects.projects[2].image,
        },
      ]),
    },
  },
  {
    slug: "devops-automation",
    category: "DevOps & Automation",
    metadata: {
      title: "DevOps & Automation Portfolio | Way-Wise Tech",
      description:
        "See how Way-Wise Tech automates cloud infrastructure, CI/CD pipelines, and scalable deployments.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Portfolio — DevOps & Automation",
      heading: { first: "Automated Cloud.", accent: "Reliable Scale." },
      description:
        "We engineer CI/CD pipelines, containerized infrastructure, and automated monitoring for zero-downtime releases.",
    },
    projectsSection: {
      eyebrow: "DevOps & Automation Case Studies",
      heading: { first: "Infrastructure Built", accent: "for Reliability" },
      description:
        "Automated deployment pipelines, cloud migrations, and resilient production environments.",
      categories: [
        "All",
        "CI/CD Pipelines",
        "Cloud Infrastructure",
        "Workflow Automation",
        "Monitoring & Security",
      ],
      filterLabel: "Filter DevOps projects by type",
      projects: makeCategoryProjects("DevOps & Automation", [
        {
          title: "Multi-Region Cloud SaaS Infrastructure",
          description:
            "Automated provisioning, blue-green deployments, and observability for a high-traffic SaaS platform.",
          tags: ["Cloud Infrastructure", "CI/CD Pipelines"],
          categories: ["Cloud Infrastructure", "CI/CD Pipelines"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Healthcare Compliance Deployment Pipeline",
          description:
            "Hardened CI/CD workflows with automated security checks, backups, and audit logging.",
          tags: ["Monitoring & Security", "CI/CD Pipelines"],
          categories: ["Monitoring & Security", "CI/CD Pipelines"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "Enterprise Operations Automation",
          description:
            "Automated data syncs, scheduled jobs, and release pipelines eliminating manual ops bottlenecks.",
          tags: ["Workflow Automation", "Cloud"],
          categories: ["Workflow Automation"],
          href: "/case-study",
          image: portfolioProjects.projects[2].image,
        },
      ]),
    },
  },
  {
    slug: "ai-ml-development",
    category: "AI & ML Development",
    metadata: {
      title: "AI & ML Development Portfolio | Way-Wise Tech",
      description:
        "Explore intelligent AI solutions, workflow automation, and data-driven systems built by Way-Wise Tech.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Portfolio — AI & ML Development",
      heading: { first: "Intelligent AI.", accent: "Smarter Decisions." },
      description:
        "We build practical AI assistants, document automation, and predictive analytics tailored to your business data.",
    },
    projectsSection: {
      eyebrow: "AI & ML Case Studies",
      heading: { first: "AI Systems", accent: "in Production" },
      description:
        "Applied machine learning and LLM-powered workflows built for accuracy, speed, and real business value.",
      categories: [
        "All",
        "AI Assistants",
        "Document Automation",
        "Predictive Analytics",
        "Workflow AI",
      ],
      filterLabel: "Filter AI and ML projects by type",
      projects: makeCategoryProjects("AI & ML Development", [
        {
          title: "Equipment Rental AI Scheduling Assistant",
          description:
            "AI-assisted quoting, availability forecasting, and dispatch optimization for heavy equipment rentals.",
          tags: ["AI Assistants", "Workflow AI"],
          categories: ["AI Assistants", "Workflow AI"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Legal Document Intake & Summarization",
          description:
            "Automated extraction and case-file summarization reducing attorney review time across client records.",
          tags: ["Document Automation", "AI"],
          categories: ["Document Automation", "Workflow AI"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "Medical Claims & Inventory Forecasting",
          description:
            "Predictive demand insights and anomaly detection for medical equipment inventory management.",
          tags: ["Predictive Analytics", "Healthcare"],
          categories: ["Predictive Analytics"],
          href: "/case-study",
          image: portfolioProjects.projects[2].image,
        },
      ]),
    },
  },
  {
    slug: "custom-blockchain-development",
    category: "Custom Blockchain Development",
    metadata: {
      title: "Custom Blockchain Development Portfolio | Way-Wise Tech",
      description:
        "Discover secure smart contracts, decentralized apps, and custom blockchain platforms engineered by Way-Wise Tech.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Portfolio — Blockchain",
      heading: { first: "Trusted Systems.", accent: "Transparent Logic." },
      description:
        "We design and build secure smart contracts, audit-ready ledgers, and custom Web3 applications.",
    },
    projectsSection: {
      eyebrow: "Blockchain Case Studies",
      heading: { first: "Blockchain Solutions", accent: "Built Securely" },
      description:
        "Smart contracts, verification ledgers, and decentralized integrations built with security first.",
      categories: [
        "All",
        "Smart Contracts",
        "Web3 Portals",
        "Audit & Verification",
        "Tokenization",
      ],
      filterLabel: "Filter blockchain projects by type",
      projects: makeCategoryProjects("Custom Blockchain Development", [
        {
          title: "Verifiable Document & Audit Ledger",
          description:
            "Tamper-evident record verification system providing cryptographic proof for enterprise compliance.",
          tags: ["Audit & Verification", "Smart Contracts"],
          categories: ["Audit & Verification", "Smart Contracts"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Web3 Asset & Wallet Portal",
          description:
            "Clean, user-friendly web portal connecting wallet authentication with real-time on-chain activity.",
          tags: ["Web3 Portals", "Tokenization"],
          categories: ["Web3 Portals", "Tokenization"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "Automated Escrow Smart Contracts",
          description:
            "Milestone-based smart contract workflows with multi-signature approvals and transparent settlement.",
          tags: ["Smart Contracts", "Web3 Portals"],
          categories: ["Smart Contracts"],
          href: "/case-study",
          image: portfolioProjects.projects[2].image,
        },
      ]),
    },
  },
];

const slugAliases: Array<{
  slug: string;
  category: string;
  sourceSlug: string;
  title: string;
  eyebrow: string;
}> = [
  {
    slug: "custom-software-development",
    category: "Custom Software Development",
    sourceSlug: "custom-software",
    title: "Custom Software Development Portfolio | Way-Wise Tech",
    eyebrow: "Our Portfolio — Custom Software Development",
  },
  {
    slug: "mobile-app-development",
    category: "Mobile App Development",
    sourceSlug: "mobile-apps",
    title: "Mobile App Development Portfolio | Way-Wise Tech",
    eyebrow: "Our Portfolio — Mobile App Development",
  },
  {
    slug: "web-design-development",
    category: "Web Design & Development",
    sourceSlug: "websites",
    title: "Web Design & Development Portfolio | Way-Wise Tech",
    eyebrow: "Our Portfolio — Web Design & Development",
  },
];

const aliasedCategories: OurWorkCategoryContent[] = slugAliases.flatMap((alias) => {
  const base = ourWorkCategories.find((item) => item.slug === alias.sourceSlug);
  if (!base) return [];
  return [
    {
      ...base,
      slug: alias.slug,
      category: alias.category,
      metadata: {
        ...base.metadata,
        title: alias.title,
      },
      hero: {
        ...base.hero,
        eyebrow: alias.eyebrow,
      },
    },
  ];
});

export const allOurWorkCategories: OurWorkCategoryContent[] = [
  ...ourWorkCategories,
  ...aliasedCategories,
];

export const ourWorkCategoryBySlug = new Map(
  allOurWorkCategories.map((item) => [item.slug, item]),
);

export const ourWorkCategoryRoutes: Record<string, string> = Object.fromEntries(
  ourWorkCategories.map((item) => [item.category, `/our-work/${item.slug}`]),
);
