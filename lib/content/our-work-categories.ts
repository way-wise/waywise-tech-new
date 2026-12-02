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
  /** URL segment under /our-work/[slug]. Keep in sync with categoryRoutes in app/our-work/page.tsx. */
  slug: string;
  /** Category label matching the pill in PortfolioProjects. */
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

const baseCategories = portfolioProjects.categories;

function makeCategoryProjects(
  category: string,
  items: Array<Omit<PortfolioProjectItem, "id" | "categories">>,
): PortfolioProjectItem[] {
  return items.map((item, index) => ({
    ...item,
    id: `${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
    categories: [category],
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
      categories: baseCategories,
      filterLabel: portfolioProjects.filterLabel,
      projects: makeCategoryProjects("Websites", [
        {
          title: "Real Estate & Property Showcase",
          description:
            "A modern property website with interactive listings, neighborhood guides, and streamlined inquiry capture.",
          tags: ["Websites", "UI/UX Design"],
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
          tags: ["Websites", "SEO"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Healthcare Clinic & Booking Portal",
          description:
            "A patient-friendly medical website with provider profiles, service pages, and simplified online scheduling.",
          tags: ["Websites", "Healthcare"],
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
      categories: baseCategories,
      filterLabel: portfolioProjects.filterLabel,
      projects: makeCategoryProjects("Mobile Apps", [
        {
          title: "Field Technician Dispatch App",
          description:
            "Mobile job scheduling, route updates, and digital invoicing for home service and repair teams.",
          tags: ["Mobile App", "SaaS"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Patient Care & Appointment App",
          description:
            "Secure mobile access to upcoming visits, care reminders, and direct clinic messaging.",
          tags: ["Mobile App", "Healthcare"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "Property Management Mobile Companion",
          description:
            "On-the-go maintenance tracking, tenant requests, and rent collection insights for property managers.",
          tags: ["Mobile App", "Real Estate"],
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
      categories: baseCategories,
      filterLabel: portfolioProjects.filterLabel,
      projects: makeCategoryProjects("SaaS Platforms", [
        {
          title: "Heavy Equipment Rental SaaS",
          description:
            "Custom rental management SaaS with booking, scheduling, inventory tracking, and AI-assisted operations.",
          tags: ["SaaS Platforms", "AI Tools"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Legal Case Management SaaS",
          description:
            "Unified client intake, case tracking, document workflows, and team collaboration in one cloud platform.",
          tags: ["SaaS Platforms", "LegalTech"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "Property Management Platform",
          description:
            "End-to-end SaaS dashboard covering occupancy, rent collection, and tenant communication.",
          tags: ["SaaS Platforms", "Web App"],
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
      categories: baseCategories,
      filterLabel: portfolioProjects.filterLabel,
      projects: makeCategoryProjects("Custom Software", [
        {
          title: "Medical Inventory & Claims System",
          description:
            "Custom software for managing medical equipment inventory and claims, simplifying daily operations.",
          tags: ["Custom Software", "Healthcare"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Bankruptcy Case & Office System",
          description:
            "Replaced legacy desktop software with a custom web-based case and client management platform.",
          tags: ["Custom Software", "Legal"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "Provider & Case Coordination Portal",
          description:
            "A digital platform connecting doctors, attorneys, and patients to coordinate personal injury care.",
          tags: ["Custom Software", "Portal"],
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
      categories: baseCategories,
      filterLabel: portfolioProjects.filterLabel,
      projects: makeCategoryProjects("UI/UX Design", [
        {
          title: "Property Management Dashboard UI",
          description:
            "A calm, structured dashboard redesign simplifying occupancy, rent tracking, and tenant details.",
          tags: ["UI/UX Design", "Design System"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Real Estate Discovery Experience",
          description:
            "Responsive web and mobile property search flows focused on visual hierarchy and lead conversion.",
          tags: ["UI/UX Design", "Websites"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "Client Portal Experience Design",
          description:
            "Streamlined onboarding and case status tracking designed to reduce support requests.",
          tags: ["UI/UX Design", "SaaS"],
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
      categories: baseCategories,
      filterLabel: portfolioProjects.filterLabel,
      projects: makeCategoryProjects("eCommerce", [
        {
          title: "Multi-Category Retail Storefront",
          description:
            "High-speed storefront with faceted filtering, mobile-first product pages, and streamlined checkout.",
          tags: ["eCommerce", "UI/UX Design"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "B2B Equipment & Parts Portal",
          description:
            "Custom ordering portal with account pricing, bulk reorders, and real-time stock visibility.",
          tags: ["eCommerce", "Custom Software"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Subscription & Digital Checkout Flow",
          description:
            "Conversion-focused checkout and customer portal built for recurring orders and retention.",
          tags: ["eCommerce", "Websites"],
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
      categories: baseCategories,
      filterLabel: portfolioProjects.filterLabel,
      projects: makeCategoryProjects("Branding", [
        {
          title: "Law Firm Brand & Digital Refresh",
          description:
            "Cohesive visual identity, color system, and authoritative web presence for a growing practice.",
          tags: ["Branding", "Websites"],
          href: "/case-study",
          image: portfolioProjects.projects[0].image,
        },
        {
          title: "PropTech Brand & Product Identity",
          description:
            "Unified brand language bridging marketing pages, product UI, and investor materials.",
          tags: ["Branding", "UI/UX Design"],
          href: "/case-study",
          image: portfolioProjects.projects[1].image,
        },
        {
          title: "Healthcare Network Visual System",
          description:
            "Accessible, trustworthy brand guidelines applied across web, print, and patient portals.",
          tags: ["Branding", "Healthcare"],
          href: "/case-study",
          image: portfolioProjects.projects[2].image,
        },
      ]),
    },
  },
];

export const ourWorkCategoryBySlug = new Map(
  ourWorkCategories.map((item) => [item.slug, item]),
);

export const ourWorkCategoryRoutes: Record<string, string> = Object.fromEntries(
  ourWorkCategories.map((item) => [item.category, `/our-work/${item.slug}`]),
);
