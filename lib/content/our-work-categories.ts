import type { WorkProcessContent } from "@/lib/content/home";
import type { servicesFaq } from "@/lib/content/faq";
import type {
  industriesTrustSection,
  industryStats,
} from "@/lib/content/industries";
import { portfolioHero, type PortfolioProject } from "@/lib/content/portfolio";
import {
  aiDataAutomation,
  brandingDigitalGrowth,
  cloudApiDevops,
  customBlockchainDevelopment,
  customSoftwareDevelopment,
  mobileAppDevelopment,
  uiUxProductDesign,
  webDevelopment,
} from "@/lib/content/service-details";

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
  /** Resolved from the matching Service Details entry when the category catalog is assembled. */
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

type CatalogEntry = Omit<PortfolioProjectItem, "id" | "categories" | "href">;

const catalog = {
  // Mobile Apps
  lexySkinAi: {
    title: "Lexy AI Skin Analysis App",
    description:
      "AI-powered skincare mobile app with guided facial scanning, personalized routines, and daily progress tracking.",
    tags: ["AI Beauty", "Mobile App"],
    image: {
      src: "/images/our%20portfolio/mobile-app/mobile-app1.png",
      width: 2691,
      height: 1922,
      alt: "Lexy AI skin analysis mobile app displaying facial scan and skincare recommendations on a smartphone",
    },
  },
  ibankingApp: {
    title: "iBanking Digital Banking App",
    description:
      "Mobile banking experience with instant balance visibility, fund transfers, bill payments, and fixed deposit management.",
    tags: ["FinTech", "Mobile App"],
    image: {
      src: "/images/our%20portfolio/mobile-app/mobile-app2.png",
      width: 2150,
      height: 1373,
      alt: "iBanking mobile app showing account balance, quick transfer, and bill payment screens",
    },
  },
  realEstateMobile: {
    title: "Property Finder Mobile App",
    description:
      "Real estate search app featuring interactive map discovery, curated property galleries, and instant agent inquiries.",
    tags: ["PropTech", "Mobile App"],
    image: {
      src: "/images/our%20portfolio/mobile-app/mobile-app3.png",
      width: 1672,
      height: 1193,
      alt: "Real estate mobile app showing property listings, detail view, and interactive map search",
    },
  },
  foodDeliveryApp: {
    title: "Food Delivery Ordering App",
    description:
      "Consumer food ordering app with category browsing, custom meal builders, cart management, and live delivery tracking.",
    tags: ["FoodTech", "Mobile App"],
    image: {
      src: "/images/our%20portfolio/mobile-app/mobile-app4.png",
      width: 2016,
      height: 1440,
      alt: "Food delivery mobile app displaying menu categories, meal customization, and cart checkout",
    },
  },
  shoplineApp: {
    title: "Shopline eCommerce Mobile App",
    description:
      "Modern retail shopping app featuring curated product discovery, instant cart management, and streamlined mobile checkout.",
    tags: ["eCommerce", "Mobile App"],
    image: {
      src: "/images/our%20portfolio/mobile-app/mobile-app5.png",
      width: 2016,
      height: 1440,
      alt: "Shopline eCommerce mobile app displaying product catalog, shopping cart, and checkout screens",
    },
  },
  fitnessTrackerApp: {
    title: "Fitness & Activity Tracker App",
    description:
      "Health and workout companion tracking daily step goals, HIIT workout summaries, calories burned, and heart rate zones.",
    tags: ["Health & Fitness", "Mobile App"],
    image: {
      src: "/images/our%20portfolio/mobile-app/mobile-app6.png",
      width: 2016,
      height: 1440,
      alt: "Fitness tracker mobile app showing daily step goals, HIIT workout summary, and heart rate metrics",
    },
  },

  // Websites
  zealousLaw: {
    title: "Zealous Personal Injury Law Website",
    description:
      "High-converting legal website with attorney credentials, case evaluation intake forms, and responsive mobile navigation.",
    tags: ["Law & Legal", "Web Design"],
    image: {
      src: "/images/our%20portfolio/websites/website1.png",
      width: 2016,
      height: 1440,
      alt: "Zealous Law Firm responsive website displayed across desktop and mobile devices",
    },
  },
  mitchellRileyLaw: {
    title: "Mitchell & Riley Law Firm Website",
    description:
      "Practice-area website for family, personal injury, estate, and criminal defense attorneys built for trust and clarity.",
    tags: ["Law & Legal", "Web Design"],
    image: {
      src: "/images/our%20portfolio/websites/website2.png",
      width: 2016,
      height: 1440,
      alt: "Mitchell & Riley Law Firm website showcasing practice areas and consultation booking",
    },
  },
  captivateInfluence: {
    title: "Captivate Influence Agency Platform",
    description:
      "Executive coaching and media authority website built to showcase expert credentials, client impact, and booking funnels.",
    tags: ["Brand Website", "Lead Gen"],
    image: {
      src: "/images/our%20portfolio/websites/website3.png",
      width: 2016,
      height: 1440,
      alt: "Captivate Influence website showcasing executive coaching and media placement services",
    },
  },
  arizonaAccidentAngel: {
    title: "Arizona Accident Angel Portal",
    description:
      "Rapid-intake accident assistance website with structured claim qualification forms and mobile-first consultation flows.",
    tags: ["Lead Gen", "Law & Legal"],
    image: {
      src: "/images/our%20portfolio/websites/website4.png",
      width: 2016,
      height: 1440,
      alt: "Arizona Accident Angel website displaying emergency legal help and consultation intake form",
    },
  },
  akSignWraps: {
    title: "AK Sign Custom Car Wraps Website",
    description:
      "Local service showcase highlighting 1,500+ wrapped vehicles, 4.9-star Google reviews, and fast quote requests.",
    tags: ["Automotive", "Web Design"],
    image: {
      src: "/images/our%20portfolio/websites/website5.png",
      width: 2016,
      height: 1440,
      alt: "AK Sign Car Wraps website featuring vehicle wrap showcase, Google rating, and quote request CTA",
    },
  },
  recycleEbikes: {
    title: "ReCycle E-Bikes Storefront",
    description:
      "Electric bike eCommerce website combining product storytelling, sustainability metrics, and an integrated online cart.",
    tags: ["eCommerce", "Web Design"],
    image: {
      src: "/images/our%20portfolio/websites/website6.png",
      width: 2016,
      height: 1440,
      alt: "ReCycle E-Bikes eCommerce website with electric bicycle hero showcase and shopping cart",
    },
  },

  // Blockchain
  sharedAuditLedger: {
    title: "Shared Audit Records Ledger",
    description:
      "Multi-organization immutable audit trail tracking record creation, reviews, and approvals with cryptographic verification.",
    tags: ["Audit Trail", "Blockchain"],
    image: {
      src: "/images/our%20portfolio/blockchain/blockchain1.png",
      width: 2016,
      height: 1440,
      alt: "Shared Audit Records blockchain ledger showing verified multi-organization approval logs",
    },
  },
  smartContractWorkflows: {
    title: "Smart Contract Workflows Portal",
    description:
      "Automated vendor payment and escrow workflow tracking milestones from submission and approval through fund release.",
    tags: ["Smart Contracts", "FinTech"],
    image: {
      src: "/images/our%20portfolio/blockchain/blockchain2.png",
      width: 2016,
      height: 1440,
      alt: "Smart Contract Workflows dashboard showing automated vendor payment approval and release stages",
    },
  },
  coffeeSupplyChain: {
    title: "Coffee Supply Chain Traceability",
    description:
      "End-to-end provenance dashboard verifying coffee shipment lots from origin farm and processing through warehouse delivery.",
    tags: ["Supply Chain", "Blockchain"],
    image: {
      src: "/images/our%20portfolio/blockchain/blockchain3.png",
      width: 2016,
      height: 1440,
      alt: "Supply chain traceability portal tracking verified coffee shipment stages from origin to delivery",
    },
  },
  digitalProductPassport: {
    title: "Digital Product Passport App",
    description:
      "QR-verified mobile passport revealing product origin, recycled materials breakdown, and full manufacturing journey.",
    tags: ["Product Passport", "Mobile App"],
    image: {
      src: "/images/our%20portfolio/blockchain/blockchain4.png",
      width: 2016,
      height: 1440,
      alt: "Digital Product Passport mobile app displaying QR verification, origin, and material breakdown",
    },
  },
  tokenizedProperties: {
    title: "Tokenized Real Estate Portal",
    description:
      "Fractional property ownership platform managing tokenized commercial assets, unit allocations, and verified ownership records.",
    tags: ["Tokenization", "PropTech"],
    image: {
      src: "/images/our%20portfolio/blockchain/blockchain5.png",
      width: 1672,
      height: 1193,
      alt: "Tokenized Properties web portal displaying commercial real estate units and ownership records",
    },
  },
  rewardsWalletApp: {
    title: "Rewards Wallet & Loyalty App",
    description:
      "Tokenized customer loyalty mobile wallet for earning points and redeeming retail vouchers and partner perks.",
    tags: ["Loyalty", "Mobile App"],
    image: {
      src: "/images/our%20portfolio/blockchain/blockchain6.png",
      width: 2016,
      height: 1440,
      alt: "Rewards Wallet mobile app showing loyalty point balance and redeemable retail vouchers",
    },
  },

  // Custom Software
  fieldServiceApp: {
    title: "Field Service Dispatch & Work Orders",
    description:
      "Tablet and mobile operations suite for scheduling technicians, managing HVAC work orders, and tracking on-site completion.",
    tags: ["Field Service", "Custom Software"],
    image: {
      src: "/images/our%20portfolio/software/software1.png",
      width: 2016,
      height: 1440,
      alt: "Field service management application showing dispatch calendar and HVAC work order details",
    },
  },
  inventoryOrderSystem: {
    title: "Inventory & Order Management System",
    description:
      "Centralized warehouse platform monitoring 12,000+ SKUs, open purchase orders, stock alerts, and outbound shipments.",
    tags: ["Operations", "Custom Software"],
    image: {
      src: "/images/our%20portfolio/software/software2.png",
      width: 2016,
      height: 1440,
      alt: "Inventory and order management dashboard tracking SKU levels, open orders, and shipments",
    },
  },
  purchaseApprovalsPortal: {
    title: "Purchase Request Approvals Portal",
    description:
      "Internal procurement workflow routing purchase requests through manager review, budget checks, and final approval.",
    tags: ["Procurement", "Workflow"],
    image: {
      src: "/images/our%20portfolio/software/software3.png",
      width: 2016,
      height: 1440,
      alt: "Purchase request approvals portal showing multi-step review status and pending requests",
    },
  },
  crmSalesPipeline: {
    title: "Enterprise CRM & Sales Pipeline",
    description:
      "Custom Kanban sales pipeline unifying New, Qualified, Proposal, and Won deal stages with team activity tracking.",
    tags: ["CRM", "Custom Software"],
    image: {
      src: "/images/our%20portfolio/software/software4.png",
      width: 2016,
      height: 1440,
      alt: "Custom CRM Kanban board displaying New, Qualified, Proposal, and Won deal stages",
    },
  },
  clientDocumentPortal: {
    title: "Secure Client Document Portal",
    description:
      "Guided onboarding and document-request portal keeping clients aligned across multi-step verification checklists.",
    tags: ["Client Portal", "Custom Software"],
    image: {
      src: "/images/our%20portfolio/software/software5.png",
      width: 2016,
      height: 1440,
      alt: "Client portal interface showing document request checklist and three-step onboarding progress",
    },
  },
  hrLeaveManagementApp: {
    title: "HR & Leave Management Mobile App",
    description:
      "Workforce mobile app with attendance analytics, leave balance visibility, and one-tap manager approval workflows.",
    tags: ["HR Tech", "Mobile App"],
    image: {
      src: "/images/our%20portfolio/software/software6.png",
      width: 2016,
      height: 1440,
      alt: "HR and leave management mobile app showing attendance summary and manager leave approvals",
    },
  },

  // AI & ML + Property SaaS
  aiInvoiceExtraction: {
    title: "AI Invoice & Document Extraction",
    description:
      "Automated OCR and NLP pipeline that parses incoming PDF invoices into structured vendor, line-item, and total fields.",
    tags: ["Document AI", "Automation"],
    image: {
      src: "/images/our%20portfolio/ai-ml/ai-ml1.png",
      width: 2016,
      height: 1440,
      alt: "AI document extraction interface converting a scanned invoice into structured fields",
    },
  },
  enterpriseRagAssistant: {
    title: "Enterprise RAG Knowledge Assistant",
    description:
      "Internal AI assistant answering employee policy questions with grounded citations from verified company PDFs.",
    tags: ["RAG Chatbot", "GenAI"],
    image: {
      src: "/images/our%20portfolio/ai-ml/ai-ml3.png",
      width: 2016,
      height: 1440,
      alt: "Enterprise AI knowledge assistant answering a remote work policy question with source PDFs",
    },
  },
  propertyManagementSaas: {
    title: "Property Management SaaS Platform",
    description:
      "Multi-property operations dashboard tracking occupancy rates, monthly rent collection, unit mix, and maintenance requests.",
    tags: ["PropTech", "SaaS"],
    image: {
      src: "/images/our%20portfolio/ai-ml/ai-ml5.png",
      width: 2016,
      height: 1440,
      alt: "Property management SaaS dashboard showing 48 properties, 95% occupancy, and rent collection analytics",
    },
  },
  computerVisionInspection: {
    title: "Computer Vision Defect Inspection",
    description:
      "Real-time manufacturing vision system detecting surface scratches and component anomalies on high-precision metal parts.",
    tags: ["Computer Vision", "AI/ML"],
    image: {
      src: "/images/our%20portfolio/ai-ml/ai-ml6.png",
      width: 2016,
      height: 1440,
      alt: "Computer vision quality inspection rig highlighting a surface scratch defect on a metal component",
    },
  },

  // DevOps & Cloud (including ai-ml2 & ai-ml4 which are DevOps dashboards)
  backupDisasterRecovery: {
    title: "Backup & Disaster Recovery Portal",
    description:
      "Automated cloud backup and point-in-time recovery console monitoring snapshot health, schedules, and restore readiness.",
    tags: ["Disaster Recovery", "Cloud"],
    image: {
      src: "/images/our%20portfolio/ai-ml/ai-ml2.png",
      width: 2016,
      height: 1440,
      alt: "Backup and disaster recovery console showing healthy backup history and point-in-time restore options",
    },
  },
  kubernetesManagement: {
    title: "Kubernetes Deployment Management",
    description:
      "Cluster control plane tracking rolling pod updates, readiness checks, service replicas, and zero-downtime releases.",
    tags: ["Kubernetes", "DevOps"],
    image: {
      src: "/images/our%20portfolio/ai-ml/ai-ml4.png",
      width: 2016,
      height: 1440,
      alt: "Kubernetes deployment management dashboard showing 12 healthy deployments and rollout status",
    },
  },
  aiSupportInbox: {
    title: "Omnichannel AI Customer Support",
    description:
      "Unified support inbox and AI chatbot resolving order tracking, address updates, and return requests across web and mobile.",
    tags: ["AI Support", "SaaS"],
    image: {
      src: "/images/our%20portfolio/devops/devops1.png",
      width: 2016,
      height: 1440,
      alt: "Omnichannel customer support inbox and mobile AI chatbot resolving order tracking queries",
    },
  },
  cloudIaC: {
    title: "Cloud Infrastructure as Code",
    description:
      "Visual Terraform and IaC review console for previewing VPC, compute, network, and storage changes before production apply.",
    tags: ["Cloud IaC", "Automation"],
    image: {
      src: "/images/our%20portfolio/devops/devops2.png",
      width: 2016,
      height: 1440,
      alt: "Cloud Infrastructure as Code console displaying VPC topology and pending compute and storage changes",
    },
  },
  monitoringAlerting: {
    title: "Service Monitoring & Alerting",
    description:
      "Dual-screen observability suite tracking service latency trends, 99.95% uptime SLAs, and prioritized alert triage.",
    tags: ["Observability", "DevOps"],
    image: {
      src: "/images/our%20portfolio/devops/devops3.png",
      width: 2016,
      height: 1440,
      alt: "Service monitoring and alerting dashboards showing latency trend, uptime metrics, and alert inbox",
    },
  },
  cloudCostOptimization: {
    title: "Cloud Cost Optimization Dashboard",
    description:
      "FinOps analytics platform surfacing idle instances, service-level cloud spend breakdowns, and 17% monthly savings.",
    tags: ["FinOps", "Cloud"],
    image: {
      src: "/images/our%20portfolio/devops/devops4.png",
      width: 2016,
      height: 1440,
      alt: "Cloud cost optimization dashboard highlighting monthly spend trends and idle resource savings",
    },
  },
  cicdPipeline: {
    title: "CI/CD Pipeline Automation",
    description:
      "Automated build, test, and production deployment dashboard providing instant run visibility and rollback confidence.",
    tags: ["CI/CD", "Release Ops"],
    image: {
      src: "/images/our%20portfolio/devops/devops5.png",
      width: 2016,
      height: 1440,
      alt: "CI/CD pipeline automation dashboard showing build, test, and deploy stages and recent runs",
    },
  },

  // Digital Marketing & SEO
  paidSearchAnalytics: {
    title: "Paid Search & PPC Analytics",
    description:
      "Multi-campaign performance dashboard monitoring budget pacing, conversion volume, and ROAS across search channels.",
    tags: ["Paid Search", "Analytics"],
    image: {
      src: "/images/our%20portfolio/dm-seo/dmseo1.png",
      width: 2016,
      height: 1440,
      alt: "Paid search analytics dashboard displaying conversions, budget pacing, and campaign conversion rates",
    },
  },
  teamScheduleCalendar: {
    title: "Team Schedule & Booking Calendar",
    description:
      "Collaborative weekly scheduling SaaS for coordinating client reviews, team syncs, and resource bookings.",
    tags: ["Scheduling", "SaaS"],
    image: {
      src: "/images/our%20portfolio/dm-seo/dmseo2.png",
      width: 2016,
      height: 1440,
      alt: "Team schedule and booking calendar interface showing weekly meetings and booking controls",
    },
  },
  localSeoDental: {
    title: "Local SEO & Map Pack Growth",
    description:
      "Google Business Profile and local search optimization driving high-intent calls and directions for Riverside Dental Clinic.",
    tags: ["Local SEO", "Healthcare"],
    image: {
      src: "/images/our%20portfolio/dm-seo/dmseo3.png",
      width: 2016,
      height: 1440,
      alt: "Local SEO map pack and mobile Google Business listing for Riverside Dental Clinic",
    },
  },
  technicalSeoAudit: {
    title: "Technical SEO Site Health Audit",
    description:
      "Ongoing crawlability, Core Web Vitals, and indexability monitoring keeping technical site health above 92%.",
    tags: ["Technical SEO", "Growth"],
    image: {
      src: "/images/our%20portfolio/dm-seo/dmseo4.png",
      width: 2016,
      height: 1440,
      alt: "Technical SEO site health audit dashboard showing 92% health, 98% indexability, and 1.8s load speed",
    },
  },
  wellnessBookingUi: {
    title: "Wellness & Spa Booking Experience",
    description:
      "Three-step service, time-slot, and guest-details booking flow designed for effortless tablet and mobile reservations.",
    tags: ["Booking UX", "Wellness"],
    image: {
      src: "/images/our%20portfolio/dm-seo/dmseo5.png",
      width: 2016,
      height: 1440,
      alt: "Wellness appointment booking flow across tablet and smartphone showing service and time selection",
    },
  },
  keywordClustersSeo: {
    title: "SEO Keyword Clusters & Editorial Plan",
    description:
      "Search-intent clustering and editorial calendar platform aligning informational and transactional SEO content.",
    tags: ["Content SEO", "Strategy"],
    image: {
      src: "/images/our%20portfolio/dm-seo/dmseo6.png",
      width: 2016,
      height: 1440,
      alt: "SEO keyword clusters table and editorial calendar across desktop and tablet screens",
    },
  },

  // UI/UX & Branding
  ecommerceCheckoutUx: {
    title: "eCommerce Checkout & Order Review",
    description:
      "Frictionless desktop and mobile checkout flow with step indicators, shipping entry, payment selection, and order summary.",
    tags: ["Checkout UX", "eCommerce"],
    image: {
      src: "/images/our%20portfolio/uiux/uiux1.png",
      width: 2016,
      height: 1440,
      alt: "Responsive eCommerce checkout and mobile order review flow on laptop and smartphone",
    },
  },
  mobileBankingOnboarding: {
    title: "Mobile Banking Onboarding UX",
    description:
      "Three-step account setup flow crafted to simplify KYC entry, password creation, and first-time mobile banking activation.",
    tags: ["Mobile UX", "FinTech"],
    image: {
      src: "/images/our%20portfolio/uiux/uiux2.png",
      width: 2016,
      height: 1440,
      alt: "Three iPhone screens illustrating a clean mobile banking onboarding and account setup flow",
    },
  },
  welcomeEmailAutomation: {
    title: "Welcome Email Automation & Brand",
    description:
      "Lifecycle email sequence builder paired with a calm, editorial mobile campaign for a home fragrance retail brand.",
    tags: ["Lifecycle Email", "Branding"],
    image: {
      src: "/images/our%20portfolio/uiux/uiux3.png",
      width: 2016,
      height: 1440,
      alt: "Welcome email automation workflow beside a mobile home fragrance brand email campaign",
    },
  },
  enterpriseDesignSystem: {
    title: "Enterprise Design System Library",
    description:
      "Foundational UI kit defining color tokens, typography scale, interactive buttons, and accessible form validation states.",
    tags: ["Design System", "UI/UX"],
    image: {
      src: "/images/our%20portfolio/uiux/uiux5.png",
      width: 2016,
      height: 1440,
      alt: "Design system documentation showing color swatches, type scale, buttons, and form states",
    },
  },
  travelBookingUx: {
    title: "Travel Discovery & Booking Experience",
    description:
      "From paper wireframes to tablet UI, a destination search experience for comparing dates, travelers, and European getaways.",
    tags: ["Product Design", "Travel"],
    image: {
      src: "/images/our%20portfolio/uiux/uiux6.png",
      width: 2016,
      height: 1440,
      alt: "Wireframe sketches beside a tablet travel booking interface featuring Rome, Barcelona, and Lisbon",
    },
  },
} satisfies Record<string, CatalogEntry>;

export const ourWorkCategories: OurWorkCategoryContent[] = [
  {
    slug: "websites",
    category: "Websites",
    metadata: {
      title: "Websites Portfolio | Way-Wise Tech",
      description:
        "Explore custom marketing websites, law firm platforms, and high-converting eCommerce storefronts designed and built by Way-Wise Tech.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Work • Websites",
      heading: { first: "Websites Built to", accent: "Convert" },
      description:
        "Fast, responsive, and search-ready websites designed to turn visitors into qualified leads and loyal customers.",
      imageSrc: "/images/our%20portfolio/hero-bg/web-design-hero-bg.png",
      imageAlt:
        "Web design and development showcase displayed on a laptop in a warm studio workspace",
    },
    projectsSection: {
      eyebrow: "Website Projects",
      heading: { first: "Selected Website", accent: "Launches" },
      description:
        "Every website combines clear messaging, modern UI architecture, and measurable conversion performance.",
      categories: [
        "All",
        "Corporate Websites",
        "Law & Legal",
        "eCommerce",
        "Lead Generation",
      ],
      filterLabel: "Filter website projects by type",
      projects: makeCategoryProjects("websites", [
        {
          ...catalog.zealousLaw,
          categories: ["Corporate Websites", "Law & Legal", "Lead Generation"],
          href: "/case-study",
        },
        {
          ...catalog.mitchellRileyLaw,
          categories: ["Corporate Websites", "Law & Legal"],
          href: "/case-study",
        },
        {
          ...catalog.captivateInfluence,
          categories: ["Corporate Websites", "Lead Generation"],
          href: "/case-study",
        },
        {
          ...catalog.arizonaAccidentAngel,
          categories: ["Law & Legal", "Lead Generation"],
          href: "/case-study",
        },
        {
          ...catalog.akSignWraps,
          categories: ["Corporate Websites", "Lead Generation"],
          href: "/case-study",
        },
        {
          ...catalog.recycleEbikes,
          categories: ["eCommerce", "Corporate Websites"],
          href: "/case-study",
        },
        {
          ...catalog.travelBookingUx,
          categories: ["Corporate Websites", "eCommerce"],
          href: "/case-study",
        },
        {
          ...catalog.ecommerceCheckoutUx,
          categories: ["eCommerce"],
          href: "/case-study",
        },
        {
          ...catalog.realEstateMobile,
          categories: ["Corporate Websites", "Lead Generation"],
          href: "/case-study",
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
        "Explore iOS and Android mobile applications across AI beauty, FinTech banking, eCommerce, real estate, and fitness.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Work • Mobile Apps",
      heading: { first: "Mobile Apps Users", accent: "Love" },
      description:
        "Native and cross-platform iOS and Android apps engineered for speed, intuitive onboarding, and daily engagement.",
      imageSrc: "/images/our%20portfolio/hero-bg/mobile-app-hero-bg.png",
      imageAlt:
        "Mobile app development showcase featuring banking, food delivery, and beauty apps on smartphones",
    },
    projectsSection: {
      eyebrow: "Mobile App Projects",
      heading: { first: "Selected Mobile", accent: "Applications" },
      description:
        "Consumer and enterprise mobile products spanning FinTech, AI personalization, retail commerce, and loyalty.",
      categories: [
        "All",
        "iOS & Android",
        "FinTech",
        "eCommerce & Food",
        "UI/UX & Companion",
      ],
      filterLabel: "Filter mobile app projects by type",
      projects: makeCategoryProjects("mobile-apps", [
        {
          ...catalog.lexySkinAi,
          categories: ["iOS & Android", "UI/UX & Companion"],
          href: "/case-study",
        },
        {
          ...catalog.ibankingApp,
          categories: ["iOS & Android", "FinTech"],
          href: "/case-study",
        },
        {
          ...catalog.realEstateMobile,
          categories: ["iOS & Android"],
          href: "/case-study",
        },
        {
          ...catalog.foodDeliveryApp,
          categories: ["iOS & Android", "eCommerce & Food"],
          href: "/case-study",
        },
        {
          ...catalog.shoplineApp,
          categories: ["iOS & Android", "eCommerce & Food"],
          href: "/case-study",
        },
        {
          ...catalog.fitnessTrackerApp,
          categories: ["iOS & Android", "UI/UX & Companion"],
          href: "/case-study",
        },
        {
          ...catalog.mobileBankingOnboarding,
          categories: ["FinTech", "UI/UX & Companion"],
          href: "/case-study",
        },
        {
          ...catalog.digitalProductPassport,
          categories: ["iOS & Android", "eCommerce & Food"],
          href: "/case-study",
        },
        {
          ...catalog.rewardsWalletApp,
          categories: ["iOS & Android", "FinTech"],
          href: "/case-study",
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
        "Explore scalable B2B and B2C SaaS platforms, PropTech dashboards, CRM pipelines, and AI-assisted customer workspaces.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Work • SaaS Platforms",
      heading: { first: "Scalable SaaS", accent: "Platforms" },
      description:
        "Multi-tenant cloud applications built with clean data visualizations, role-based permissions, and AI automation.",
      imageSrc: "/images/our%20portfolio/hero-bg/software-hero-bg.png",
      imageAlt:
        "SaaS platform and custom software dashboard displayed on a desktop monitor",
    },
    projectsSection: {
      eyebrow: "SaaS Projects",
      heading: { first: "Selected SaaS", accent: "Products" },
      description:
        "Subscription software products engineered for operational clarity, customer self-service, and recurring growth.",
      categories: [
        "All",
        "Operations & CRM",
        "PropTech & Real Estate",
        "AI-Powered SaaS",
        "Cloud & Analytics",
      ],
      filterLabel: "Filter SaaS projects by type",
      projects: makeCategoryProjects("saas-platforms", [
        {
          ...catalog.propertyManagementSaas,
          categories: ["PropTech & Real Estate", "Operations & CRM"],
          href: "/case-study",
        },
        {
          ...catalog.crmSalesPipeline,
          categories: ["Operations & CRM"],
          href: "/case-study",
        },
        {
          ...catalog.clientDocumentPortal,
          categories: ["Operations & CRM"],
          href: "/case-study",
        },
        {
          ...catalog.inventoryOrderSystem,
          categories: ["Operations & CRM"],
          href: "/case-study",
        },
        {
          ...catalog.teamScheduleCalendar,
          categories: ["Operations & CRM"],
          href: "/case-study",
        },
        {
          ...catalog.aiSupportInbox,
          categories: ["AI-Powered SaaS", "Operations & CRM"],
          href: "/case-study",
        },
        {
          ...catalog.enterpriseRagAssistant,
          categories: ["AI-Powered SaaS"],
          href: "/case-study",
        },
        {
          ...catalog.tokenizedProperties,
          categories: ["PropTech & Real Estate"],
          href: "/case-study",
        },
        {
          ...catalog.paidSearchAnalytics,
          categories: ["Cloud & Analytics"],
          href: "/case-study",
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
        "Explore bespoke software solutions for field service dispatch, inventory control, procurement approvals, CRM, and HR operations.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Work • Custom Software",
      heading: { first: "Software Tailored to", accent: "Your Operations" },
      description:
        "Bespoke internal tools, client portals, and workflow engines designed around how your teams actually work.",
      imageSrc: "/images/our%20portfolio/hero-bg/software-hero-bg.png",
      imageAlt:
        "Custom software operations dashboard displayed on a desktop monitor",
    },
    projectsSection: {
      eyebrow: "Custom Software Projects",
      heading: { first: "Selected Custom", accent: "Systems" },
      description:
        "Purpose-built software replacing spreadsheets and disconnected tools with unified, auditable workflows.",
      categories: [
        "All",
        "Operations & ERP",
        "CRM & Portals",
        "Workflow Approvals",
        "AI & Compliance",
      ],
      filterLabel: "Filter custom software projects by type",
      projects: makeCategoryProjects("custom-software", [
        {
          ...catalog.fieldServiceApp,
          categories: ["Operations & ERP"],
          href: "/case-study",
        },
        {
          ...catalog.inventoryOrderSystem,
          categories: ["Operations & ERP"],
          href: "/case-study",
        },
        {
          ...catalog.purchaseApprovalsPortal,
          categories: ["Workflow Approvals", "CRM & Portals"],
          href: "/case-study",
        },
        {
          ...catalog.crmSalesPipeline,
          categories: ["CRM & Portals"],
          href: "/case-study",
        },
        {
          ...catalog.clientDocumentPortal,
          categories: ["CRM & Portals", "Workflow Approvals"],
          href: "/case-study",
        },
        {
          ...catalog.hrLeaveManagementApp,
          categories: ["Operations & ERP", "Workflow Approvals"],
          href: "/case-study",
        },
        {
          ...catalog.aiInvoiceExtraction,
          categories: ["AI & Compliance", "Workflow Approvals"],
          href: "/case-study",
        },
        {
          ...catalog.sharedAuditLedger,
          categories: ["AI & Compliance"],
          href: "/case-study",
        },
        {
          ...catalog.smartContractWorkflows,
          categories: ["Workflow Approvals", "AI & Compliance"],
          href: "/case-study",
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
        "Explore product design systems, mobile onboarding flows, checkout experiences, and SaaS dashboards crafted by Way-Wise Tech.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Work • UI/UX Design",
      heading: { first: "Inside Our UI/UX", accent: "Design Work" },
      description:
        "Discover how we transform user needs into intuitive interfaces and meaningful digital experiences.",
      primaryAction: {
        label: "Discuss Your Project",
        href: "/contact#contact-form",
      },
      secondaryAction: { label: "View All Services", href: "/services" },
      imageSrc: "/images/our%20portfolio/hero-bg/uiux-hero-bg.png",
      imageAlt:
        "UI/UX design wireframes, tablet interface, and mobile screens in a warm studio setting",
    },
    projectsSection: {
      eyebrow: "UI/UX Design Works",
      heading: { first: "Selected Design Projects", accent: "& Experiences" },
      description:
        "Explore our creative UI/UX projects designed for seamless digital experiences.",
      categories: [
        "All",
        "Design Systems",
        "Mobile App UI/UX",
        "Web & Booking UX",
        "SaaS Dashboards",
      ],
      filterLabel: "Filter UI/UX design projects by type",
      projects: makeCategoryProjects("ui-ux-design", [
        {
          ...catalog.enterpriseDesignSystem,
          categories: ["Design Systems"],
          href: "/case-study",
        },
        {
          ...catalog.mobileBankingOnboarding,
          categories: ["Mobile App UI/UX"],
          href: "/case-study",
        },
        {
          ...catalog.ecommerceCheckoutUx,
          categories: ["Web & Booking UX"],
          href: "/case-study",
        },
        {
          ...catalog.travelBookingUx,
          categories: ["Web & Booking UX"],
          href: "/case-study",
        },
        {
          ...catalog.wellnessBookingUi,
          categories: ["Web & Booking UX", "Mobile App UI/UX"],
          href: "/case-study",
        },
        {
          ...catalog.propertyManagementSaas,
          categories: ["SaaS Dashboards", "Design Systems"],
          href: "/case-study",
        },
        {
          ...catalog.lexySkinAi,
          categories: ["Mobile App UI/UX"],
          href: "/case-study",
        },
        {
          ...catalog.foodDeliveryApp,
          categories: ["Mobile App UI/UX"],
          href: "/case-study",
        },
        {
          ...catalog.clientDocumentPortal,
          categories: ["SaaS Dashboards"],
          href: "/case-study",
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
        "Explore online storefronts, mobile shopping apps, custom checkout flows, and inventory-connected commerce platforms.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Work • eCommerce",
      heading: { first: "Commerce Experiences That", accent: "Scale" },
      description:
        "High-converting storefronts, mobile shopping apps, and fulfillment-ready checkout systems built for modern retail brands.",
      imageSrc: "/images/our%20portfolio/hero-bg/web-design-hero-bg.png",
      imageAlt:
        "eCommerce storefront and web experience displayed on a laptop in a warm studio workspace",
    },
    projectsSection: {
      eyebrow: "eCommerce Projects",
      heading: { first: "Selected Commerce", accent: "Launches" },
      description:
        "Digital storefronts and mobile commerce products engineered to lift conversion rates and streamline fulfillment.",
      categories: [
        "All",
        "Retail Storefronts",
        "Mobile Commerce",
        "Custom Checkout",
        "Loyalty & Supply Chain",
      ],
      filterLabel: "Filter eCommerce projects by type",
      projects: makeCategoryProjects("ecommerce", [
        {
          ...catalog.recycleEbikes,
          categories: ["Retail Storefronts"],
          href: "/case-study",
        },
        {
          ...catalog.shoplineApp,
          categories: ["Mobile Commerce", "Custom Checkout"],
          href: "/case-study",
        },
        {
          ...catalog.foodDeliveryApp,
          categories: ["Mobile Commerce", "Custom Checkout"],
          href: "/case-study",
        },
        {
          ...catalog.ecommerceCheckoutUx,
          categories: ["Custom Checkout", "Retail Storefronts"],
          href: "/case-study",
        },
        {
          ...catalog.inventoryOrderSystem,
          categories: ["Retail Storefronts", "Loyalty & Supply Chain"],
          href: "/case-study",
        },
        {
          ...catalog.digitalProductPassport,
          categories: ["Loyalty & Supply Chain", "Mobile Commerce"],
          href: "/case-study",
        },
        {
          ...catalog.rewardsWalletApp,
          categories: ["Loyalty & Supply Chain", "Mobile Commerce"],
          href: "/case-study",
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
        "Explore digital brand systems, visual identities, web rebrands, and cohesive campaign creative built by Way-Wise Tech.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Work • Branding",
      heading: { first: "Brand Systems Built for", accent: "Digital Growth" },
      description:
        "Distinctive visual identities, typography systems, and digital brand guidelines that stay consistent across every touchpoint.",
      imageSrc: "/images/our%20portfolio/hero-bg/uiux-hero-bg.png",
      imageAlt:
        "Digital branding and product design showcase across tablet and mobile devices",
    },
    projectsSection: {
      eyebrow: "Branding Projects",
      heading: { first: "Selected Brand", accent: "Identities" },
      description:
        "Visual identity and digital design systems crafted to position growing companies with authority and warmth.",
      categories: [
        "All",
        "Digital Brand Systems",
        "Web Identity",
        "Product & Packaging",
        "Campaigns",
      ],
      filterLabel: "Filter branding projects by type",
      projects: makeCategoryProjects("branding", [
        {
          ...catalog.enterpriseDesignSystem,
          categories: ["Digital Brand Systems"],
          href: "/case-study",
        },
        {
          ...catalog.captivateInfluence,
          categories: ["Web Identity"],
          href: "/case-study",
        },
        {
          ...catalog.mitchellRileyLaw,
          categories: ["Web Identity"],
          href: "/case-study",
        },
        {
          ...catalog.akSignWraps,
          categories: ["Web Identity", "Campaigns"],
          href: "/case-study",
        },
        {
          ...catalog.recycleEbikes,
          categories: ["Web Identity", "Product & Packaging"],
          href: "/case-study",
        },
        {
          ...catalog.welcomeEmailAutomation,
          categories: ["Campaigns", "Digital Brand Systems"],
          href: "/case-study",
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
        "Explore paid search campaigns, local SEO map-pack growth, technical SEO audits, content clusters, and conversion websites.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Work • Digital Marketing & SEO",
      heading: { first: "Strategies That Drive", accent: "Digital Growth" },
      description:
        "Explore our SEO and digital marketing projects to see how focused strategies build visibility, attract audiences, and support business growth.",
      primaryAction: {
        label: "Discuss Your Project",
        href: "/contact#contact-form",
      },
      secondaryAction: { label: "View All Services", href: "/services" },
      imageSrc: "/images/our%20portfolio/hero-bg/dm-seo-hero-bg.png",
      imageAlt:
        "Digital marketing and SEO analytics dashboard displayed on desktop and tablet screens",
    },
    projectsSection: {
      eyebrow: "Discover the Work Behind Growth",
      heading: {
        first: "Selected Digital Marketing & SEO",
        accent: "Real Projects",
      },
      description:
        "Explore our Digital Marketing & SEO projects, designed to strengthen brand's online visibility.",
      categories: [
        "All",
        "Paid Search & PPC",
        "Local & Technical SEO",
        "Content & Email",
        "Conversion Websites",
      ],
      filterLabel: "Filter marketing and SEO projects by type",
      projects: makeCategoryProjects("digital-marketing-seo", [
        {
          ...catalog.paidSearchAnalytics,
          categories: ["Paid Search & PPC"],
          href: "/case-study",
        },
        {
          ...catalog.localSeoDental,
          categories: ["Local & Technical SEO"],
          href: "/case-study",
        },
        {
          ...catalog.technicalSeoAudit,
          categories: ["Local & Technical SEO"],
          href: "/case-study",
        },
        {
          ...catalog.keywordClustersSeo,
          categories: ["Content & Email", "Local & Technical SEO"],
          href: "/case-study",
        },
        {
          ...catalog.welcomeEmailAutomation,
          categories: ["Content & Email"],
          href: "/case-study",
        },
        {
          ...catalog.zealousLaw,
          categories: ["Conversion Websites"],
          href: "/case-study",
        },
        {
          ...catalog.arizonaAccidentAngel,
          categories: ["Conversion Websites", "Paid Search & PPC"],
          href: "/case-study",
        },
        {
          ...catalog.akSignWraps,
          categories: ["Conversion Websites", "Local & Technical SEO"],
          href: "/case-study",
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
        "Explore Kubernetes cluster management, Infrastructure as Code, CI/CD pipelines, monitoring, FinOps, and disaster recovery.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Work • DevOps & Automation",
      heading: { first: "Smart Workflow", accent: "Solutions We've Built" },
      description:
        "See how our DevOps and automation work streamlines delivery, strengthens cloud operations, and helps businesses scale with confidence.",
      primaryAction: {
        label: "Discuss Your Project",
        href: "/contact#contact-form",
      },
      secondaryAction: { label: "View All Services", href: "/services" },
      imageSrc: "/images/our%20portfolio/hero-bg/devops-hero-bg.png",
      imageAlt:
        "DevOps and cloud automation dashboard displayed on a studio monitor",
    },
    projectsSection: {
      eyebrow: "Our DevOps & Automation Real Projects",
      heading: {
        first: "Selected Workflow Solutions",
        accent: "We've Delivered",
      },
      description:
        "From cloud automation to seamless deployments, explore the DevOps solutions we've successfully delivered.",
      categories: [
        "All",
        "Cloud & IaC",
        "CI/CD & Kubernetes",
        "Monitoring & FinOps",
        "Backup & Support",
      ],
      filterLabel: "Filter DevOps projects by type",
      projects: makeCategoryProjects("devops-automation", [
        {
          ...catalog.kubernetesManagement,
          categories: ["CI/CD & Kubernetes"],
          href: "/case-study",
        },
        {
          ...catalog.cloudIaC,
          categories: ["Cloud & IaC"],
          href: "/case-study",
        },
        {
          ...catalog.cicdPipeline,
          categories: ["CI/CD & Kubernetes"],
          href: "/case-study",
        },
        {
          ...catalog.monitoringAlerting,
          categories: ["Monitoring & FinOps"],
          href: "/case-study",
        },
        {
          ...catalog.cloudCostOptimization,
          categories: ["Monitoring & FinOps", "Cloud & IaC"],
          href: "/case-study",
        },
        {
          ...catalog.backupDisasterRecovery,
          categories: ["Backup & Support", "Cloud & IaC"],
          href: "/case-study",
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
        "Explore practical AI systems including invoice OCR extraction, enterprise RAG assistants, computer vision inspection, and AI support.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Work • AI & ML Development",
      heading: { first: "Real-World AI & ML", accent: "Case Studies" },
      description:
        "Explore our AI & ML projects that drive growth, reduce costs, manage risk, and turn data into actionable business insights.",
      primaryAction: {
        label: "Discuss Your Project",
        href: "/contact#contact-form",
      },
      secondaryAction: { label: "View All Services", href: "/services" },
      imageSrc: "/images/our%20portfolio/hero-bg/aiml-hero-bg.png",
      imageAlt:
        "AI and machine learning extraction interface displayed on a desktop monitor",
    },
    projectsSection: {
      eyebrow: "Our AI & ML Development Works",
      heading: { first: "Selected Projects", accent: "& Experiences" },
      description:
        "Explore selected AI and ML projects showcasing practical innovation and smarter business solutions.",
      categories: [
        "All",
        "Document & Vision AI",
        "GenAI & RAG",
        "Conversational Support",
        "Applied AI Apps",
      ],
      filterLabel: "Filter AI and ML projects by type",
      projects: makeCategoryProjects("ai-ml-development", [
        {
          ...catalog.aiInvoiceExtraction,
          categories: ["Document & Vision AI"],
          href: "/case-study",
        },
        {
          ...catalog.enterpriseRagAssistant,
          categories: ["GenAI & RAG"],
          href: "/case-study",
        },
        {
          ...catalog.computerVisionInspection,
          categories: ["Document & Vision AI"],
          href: "/case-study",
        },
        {
          ...catalog.aiSupportInbox,
          categories: ["Conversational Support", "GenAI & RAG"],
          href: "/case-study",
        },
        {
          ...catalog.lexySkinAi,
          categories: ["Applied AI Apps", "Document & Vision AI"],
          href: "/case-study",
        },
        {
          ...catalog.keywordClustersSeo,
          categories: ["Applied AI Apps"],
          href: "/case-study",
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
        "Explore verifiable audit ledgers, smart contract workflows, supply chain traceability, digital product passports, and tokenization.",
    },
    hero: {
      ...portfolioHero,
      eyebrow: "Our Work • Custom Blockchain Development",
      heading: { first: "Blockchain Innovation", accent: "in Action" },
      description:
        "Explore blockchain platforms and smart contract solutions built to support transparency, security, and smoother business operations.",
      primaryAction: {
        label: "Discuss Your Project",
        href: "/contact#contact-form",
      },
      secondaryAction: { label: "View All Services", href: "/services" },
      imageSrc: "/images/our%20portfolio/hero-bg/blockchain-hero-bg.png",
      imageAlt:
        "Custom blockchain and decentralized ledger interface displayed on a desktop monitor",
    },
    projectsSection: {
      eyebrow: "Blockchain Projects We've Built",
      heading: { first: "See Our Selected", accent: "Blockchain Work" },
      description:
        "Discover our smart blockchain solutions that make business processes more secure and efficient.",
      categories: [
        "All",
        "Audit & Compliance",
        "Smart Contracts",
        "Supply Chain",
        "Tokenization & Loyalty",
      ],
      filterLabel: "Filter blockchain projects by type",
      projects: makeCategoryProjects("custom-blockchain-development", [
        {
          ...catalog.sharedAuditLedger,
          categories: ["Audit & Compliance"],
          href: "/case-study",
        },
        {
          ...catalog.smartContractWorkflows,
          categories: ["Smart Contracts"],
          href: "/case-study",
        },
        {
          ...catalog.coffeeSupplyChain,
          categories: ["Supply Chain"],
          href: "/case-study",
        },
        {
          ...catalog.digitalProductPassport,
          categories: ["Supply Chain", "Tokenization & Loyalty"],
          href: "/case-study",
        },
        {
          ...catalog.tokenizedProperties,
          categories: ["Tokenization & Loyalty", "Smart Contracts"],
          href: "/case-study",
        },
        {
          ...catalog.rewardsWalletApp,
          categories: ["Tokenization & Loyalty"],
          href: "/case-study",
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
  heroOverride?: Partial<PortfolioHeroContent>;
  projectsSectionOverride?: Partial<PortfolioProjectsContent>;
}> = [
  {
    slug: "custom-software-development",
    category: "Custom Software Development",
    sourceSlug: "custom-software",
    title: "Custom Software Development Portfolio | Way-Wise Tech",
    eyebrow: "Our Work • Custom Software Development",
    heroOverride: {
      heading: { first: "Built Around Your", accent: "Business Needs" },
      description:
        "Discover custom software solutions we've created to streamline daily operations, connect essential tools, and drive business growth.",
      primaryAction: {
        label: "Discuss Your Project",
        href: "/contact#contact-form",
      },
      secondaryAction: { label: "View All Services", href: "/services" },
    },
    projectsSectionOverride: {
      eyebrow: "Custom Software Development Projects",
      heading: {
        first: "Selected Real Projects.",
        accent: "Practical Solutions",
      },
      description:
        "Explore custom software built to simplify workflows and solve real business challenges.",
    },
  },
  {
    slug: "mobile-app-development",
    category: "Mobile App Development",
    sourceSlug: "mobile-apps",
    title: "Mobile App Development Portfolio | Way-Wise Tech",
    eyebrow: "Our Work • Mobile App Development",
    heroOverride: {
      heading: { first: "Mobile Applications", accent: "We've Delivered" },
      description:
        "Explore custom iOS and Android apps we designed and developed to solve real problems, simplify tasks, and keep users engaged every day.",
      primaryAction: {
        label: "Discuss Your Project",
        href: "/contact#contact-form",
      },
      secondaryAction: { label: "View All Services", href: "/services" },
    },
    projectsSectionOverride: {
      eyebrow: "Custom Mobile Apps, Real Results",
      heading: {
        first: "Selected Our iOS and Android",
        accent: "Apps Projects",
      },
      description:
        "Explore our iOS and Android projects, showcasing custom apps designed for seamless user experiences.",
    },
  },
  {
    slug: "web-design-development",
    category: "Web Design & Development",
    sourceSlug: "websites",
    title: "Web Design & Development Portfolio | Way-Wise Tech",
    eyebrow: "Our Work • Web Design & Development",
    heroOverride: {
      heading: {
        first: "Websites Built for Your",
        accent: "Business Growth",
      },
      description:
        "Explore our web design work, featuring responsive websites with clear navigation, engaging visuals, and smooth digital experiences.",
      primaryAction: {
        label: "Discuss Your Project",
        href: "/contact#contact-form",
      },
      secondaryAction: { label: "View All Services", href: "/services" },
    },
    projectsSectionOverride: {
      eyebrow: "Web Design & Development Real Projects",
      heading: {
        first: "Selected Web Design Projects",
        accent: "We've Delivered",
      },
      description:
        "From thoughtful layouts to responsive development, all built to create better online experiences.",
    },
  },
];

const aliasedCategories: OurWorkCategoryContent[] = slugAliases.flatMap(
  (alias) => {
    const base = ourWorkCategories.find(
      (item) => item.slug === alias.sourceSlug,
    );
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
          ...alias.heroOverride,
        },
        projectsSection: {
          ...base.projectsSection,
          ...alias.projectsSectionOverride,
        },
      },
    ];
  },
);

const serviceWorkProcessByCategorySlug = {
  websites: webDevelopment.workProcess,
  "mobile-apps": mobileAppDevelopment.workProcess,
  "saas-platforms": customSoftwareDevelopment.workProcess,
  "custom-software": customSoftwareDevelopment.workProcess,
  "ui-ux-design": uiUxProductDesign.workProcess,
  ecommerce: webDevelopment.workProcess,
  branding: brandingDigitalGrowth.workProcess,
  "digital-marketing-seo": brandingDigitalGrowth.workProcess,
  "devops-automation": cloudApiDevops.workProcess,
  "ai-ml-development": aiDataAutomation.workProcess,
  "custom-blockchain-development": customBlockchainDevelopment.workProcess,
} satisfies Record<string, WorkProcessContent | undefined>;

export const allOurWorkCategories: OurWorkCategoryContent[] = [
  ...ourWorkCategories,
  ...aliasedCategories,
].map((category) => {
  const alias = slugAliases.find((item) => item.slug === category.slug);
  const sourceSlug = alias?.sourceSlug ?? category.slug;
  const serviceWorkProcess = serviceWorkProcessByCategorySlug[sourceSlug];

  return {
    ...category,
    workProcess: serviceWorkProcess ?? category.workProcess,
  };
});

export const ourWorkCategoryBySlug = new Map(
  allOurWorkCategories.map((item) => [item.slug, item]),
);

export const ourWorkCategoryRoutes: Record<string, string> = Object.fromEntries(
  ourWorkCategories.map((item) => [item.category, `/our-work/${item.slug}`]),
);
