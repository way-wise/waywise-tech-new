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
          title: "Lexy AI Skin Analysis App",
          description:
            "AI-powered beauty and skincare mobile app offering guided facial scanning, personalized routines, and daily progress tracking.",
          tags: ["AI Beauty", "Mobile App"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/mobile-app/mobile-app1.png",
            width: 2691,
            height: 1922,
            alt: "Lexy AI skin analysis mobile app displaying facial scan and skincare recommendations on a smartphone",
          },
        },
        {
          id: "mobile-2",
          title: "iBanking Digital Banking App",
          description:
            "Mobile banking experience with instant balance visibility, fund transfers, bill payments, and fixed deposit management.",
          tags: ["FinTech", "Mobile App"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/mobile-app/mobile-app2.png",
            width: 2150,
            height: 1373,
            alt: "iBanking mobile app showing account balance, quick transfer, and bill payment screens",
          },
        },
        {
          id: "mobile-3",
          title: "Shopline eCommerce Mobile App",
          description:
            "Modern retail shopping app featuring curated product discovery, instant cart management, and streamlined mobile checkout.",
          tags: ["eCommerce", "Mobile App"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/mobile-app/mobile-app5.png",
            width: 2016,
            height: 1440,
            alt: "Shopline eCommerce mobile app displaying product catalog, shopping cart, and checkout screens",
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
          title: "Zealous Personal Injury Law Website",
          description:
            "High-converting legal website with attorney credentials, case evaluation intake forms, and responsive mobile navigation.",
          tags: ["Law & Legal", "Web Design"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/websites/website1.png",
            width: 2016,
            height: 1440,
            alt: "Zealous Law Firm responsive website displayed across desktop and mobile devices",
          },
        },
        {
          id: "web-2",
          title: "Captivate Influence Agency Platform",
          description:
            "Executive coaching and media authority website built to showcase expert credentials, client impact, and booking funnels.",
          tags: ["Brand Website", "Lead Gen"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/websites/website3.png",
            width: 2016,
            height: 1440,
            alt: "Captivate Influence website showcasing executive coaching and media placement services",
          },
        },
        {
          id: "web-3",
          title: "ReCycle E-Bikes Storefront",
          description:
            "Electric bike eCommerce website combining product storytelling, sustainability metrics, and an integrated online cart.",
          tags: ["eCommerce", "Web Design"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/websites/website6.png",
            width: 2016,
            height: 1440,
            alt: "ReCycle E-Bikes eCommerce website with electric bicycle hero showcase and shopping cart",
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
          title: "Shared Audit Records Ledger",
          description:
            "Multi-organization immutable audit trail tracking record creation, reviews, and approvals with cryptographic verification.",
          tags: ["Audit Trail", "Blockchain"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/blockchain/blockchain1.png",
            width: 2016,
            height: 1440,
            alt: "Shared Audit Records blockchain ledger showing verified multi-organization approval logs",
          },
        },
        {
          id: "blockchain-2",
          title: "Coffee Supply Chain Traceability",
          description:
            "End-to-end provenance dashboard verifying coffee shipment lots from origin farm and processing through warehouse delivery.",
          tags: ["Supply Chain", "Blockchain"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/blockchain/blockchain3.png",
            width: 2016,
            height: 1440,
            alt: "Supply chain traceability portal tracking verified coffee shipment stages from origin to delivery",
          },
        },
        {
          id: "blockchain-3",
          title: "Tokenized Real Estate Portal",
          description:
            "Fractional property ownership platform managing tokenized commercial assets, unit allocations, and verified ownership records.",
          tags: ["Tokenization", "PropTech"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/blockchain/blockchain5.png",
            width: 1672,
            height: 1193,
            alt: "Tokenized Properties web portal displaying commercial real estate units and ownership records",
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
          title: "Field Service Dispatch & Work Orders",
          description:
            "Tablet and mobile operations suite for scheduling technicians, managing HVAC work orders, and tracking on-site completion.",
          tags: ["Field Service", "Custom Software"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/software/software1.png",
            width: 2016,
            height: 1440,
            alt: "Field service management application showing dispatch calendar and HVAC work order details",
          },
        },
        {
          id: "software-2",
          title: "Inventory & Order Management System",
          description:
            "Centralized warehouse platform monitoring 12,000+ SKUs, open purchase orders, stock alerts, and outbound shipments.",
          tags: ["Operations", "Custom Software"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/software/software2.png",
            width: 2016,
            height: 1440,
            alt: "Inventory and order management dashboard tracking SKU levels, open orders, and shipments",
          },
        },
        {
          id: "software-3",
          title: "Enterprise CRM & Sales Pipeline",
          description:
            "Custom Kanban sales pipeline and client portal unifying deal stages, document requests, and team approvals.",
          tags: ["CRM", "Custom Software"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/software/software4.png",
            width: 2016,
            height: 1440,
            alt: "Custom CRM Kanban board displaying New, Qualified, Proposal, and Won deal stages",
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
          title: "AI Invoice & Document Extraction",
          description:
            "Automated OCR and NLP pipeline that parses incoming PDF invoices into structured vendor, line-item, and total fields.",
          tags: ["Document AI", "Automation"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/ai-ml/ai-ml1.png",
            width: 2016,
            height: 1440,
            alt: "AI document extraction interface converting a scanned invoice into structured fields",
          },
        },
        {
          id: "ai-2",
          title: "Enterprise RAG Knowledge Assistant",
          description:
            "Internal AI assistant answering employee policy questions with grounded citations from verified company PDFs.",
          tags: ["RAG Chatbot", "GenAI"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/ai-ml/ai-ml3.png",
            width: 2016,
            height: 1440,
            alt: "Enterprise AI knowledge assistant answering a remote work policy question with source PDFs",
          },
        },
        {
          id: "ai-3",
          title: "Computer Vision Defect Inspection",
          description:
            "Real-time manufacturing vision system detecting surface scratches and component anomalies on high-precision metal parts.",
          tags: ["Computer Vision", "AI/ML"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/ai-ml/ai-ml6.png",
            width: 2016,
            height: 1440,
            alt: "Computer vision quality inspection rig highlighting a surface scratch defect on a metal component",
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
          title: "Kubernetes Deployment Management",
          description:
            "Cluster control plane tracking rolling pod updates, readiness checks, service replicas, and zero-downtime releases.",
          tags: ["Kubernetes", "DevOps"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/ai-ml/ai-ml4.png",
            width: 2016,
            height: 1440,
            alt: "Kubernetes deployment management dashboard showing 12 healthy deployments and rollout status",
          },
        },
        {
          id: "devops-2",
          title: "Cloud Infrastructure as Code",
          description:
            "Visual Terraform and IaC review console for previewing VPC, compute, network, and storage changes before production apply.",
          tags: ["Cloud IaC", "Automation"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/devops/devops2.png",
            width: 2016,
            height: 1440,
            alt: "Cloud Infrastructure as Code console displaying VPC topology and pending compute and storage changes",
          },
        },
        {
          id: "devops-3",
          title: "CI/CD Pipeline Automation",
          description:
            "Automated build, test, and production deployment dashboard providing instant run visibility and rollback confidence.",
          tags: ["CI/CD", "Release Ops"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/devops/devops5.png",
            width: 2016,
            height: 1440,
            alt: "CI/CD pipeline automation dashboard showing build, test, and deploy stages and recent runs",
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
          title: "Enterprise Design System Library",
          description:
            "Foundational UI kit defining color tokens, typography scale, interactive buttons, and accessible form validation states.",
          tags: ["Design System", "UI/UX"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/uiux/uiux5.png",
            width: 2016,
            height: 1440,
            alt: "Design system documentation showing color swatches, type scale, buttons, and form states",
          },
        },
        {
          id: "uiux-2",
          title: "Mobile Banking Onboarding UX",
          description:
            "Three-step account setup flow crafted to simplify KYC entry, password creation, and first-time mobile banking activation.",
          tags: ["Mobile UX", "FinTech"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/uiux/uiux2.png",
            width: 2016,
            height: 1440,
            alt: "Three iPhone screens illustrating a clean mobile banking onboarding and account setup flow",
          },
        },
        {
          id: "uiux-3",
          title: "Travel Discovery & Booking Experience",
          description:
            "From paper wireframes to tablet UI, a destination search experience for comparing dates, travelers, and European getaways.",
          tags: ["Product Design", "Travel"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/uiux/uiux6.png",
            width: 2016,
            height: 1440,
            alt: "Wireframe sketches beside a tablet travel booking interface featuring Rome, Barcelona, and Lisbon",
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
          title: "Paid Search & PPC Analytics",
          description:
            "Multi-campaign performance dashboard monitoring budget pacing, conversion volume, and ROAS across search channels.",
          tags: ["Paid Search", "Analytics"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/dm-seo/dmseo1.png",
            width: 2016,
            height: 1440,
            alt: "Paid search analytics dashboard displaying conversions, budget pacing, and campaign conversion rates",
          },
        },
        {
          id: "marketing-2",
          title: "Local SEO & Map Pack Growth",
          description:
            "Google Business Profile and local search optimization driving high-intent calls and directions for Riverside Dental Clinic.",
          tags: ["Local SEO", "Healthcare"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/dm-seo/dmseo3.png",
            width: 2016,
            height: 1440,
            alt: "Local SEO map pack and mobile Google Business listing for Riverside Dental Clinic",
          },
        },
        {
          id: "marketing-3",
          title: "Technical SEO Site Health Audit",
          description:
            "Ongoing crawlability, Core Web Vitals, and indexability monitoring keeping technical site health above 92%.",
          tags: ["Technical SEO", "Growth"],
          href: "/case-study",
          image: {
            src: "/images/our%20portfolio/dm-seo/dmseo4.png",
            width: 2016,
            height: 1440,
            alt: "Technical SEO site health audit dashboard showing 92% health, 98% indexability, and 1.8s load speed",
          },
        },
      ],
    },
  ] satisfies OurWorkGalleryGroup[],
};
