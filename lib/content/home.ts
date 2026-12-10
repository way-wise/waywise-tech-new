import { assets } from "@/lib/assets";
import { allServiceCards, serviceCards } from "@/lib/content/services";
import { industryCards } from "@/lib/content/industries";

/*
  Homepage content, for sections used only on the Homepage. Moved out of the components unchanged
  (owner-approved, one section at a time, with before/after checks); the components keep all
  layout, styling and animation.
*/

/**
 * The Homepage Hero (components/home/Hero.tsx). Both buttons are "#" placeholders until their
 * destinations are confirmed. Image sizes are the exported files' pixel sizes.
 */
export const homeHero = {
  eyebrow: "USA-BASED TECHNOLOGY | INNOVATION WITHOUT BOUNDARIES",
  /** The first line is ink; the second line ends in the red `accent`. */
  heading: {
    first: "Technology Built Around",
    second: "",
    accent: "Your Business Goals",
  },
  description:
    "We design and develop custom software, high-performance websites, mobile apps and AI-powered digital solutions that accelerate business growth.",
  primaryAction: {
    label: "Explore Our Work",
    href: "/our-work#portfolio-projects",
  },
  secondaryAction: {
    label: "Discuss Your Project",
    href: "/contact#contact-form",
  },
  /** In reading order: the first four make the first row, the last two the second (Hero.tsx). */
  features: [
    "Custom Software Development",
    "Web Development",
    "UI/UX Design",
    "Mobile Apps",
    "AI-Powered Digital Solutions",
    "SaaS Development",
  ],
  /** The photo grid, in order: the tall left image, then the top and bottom right images. */
  images: [
    {
      // The background only (owner, 2026-11-30); the floating head is laid over it in Hero.tsx.
      src: assets.heroAiBackground,
      width: 440,
      height: 520,
      alt: "AI head made of circuitry in a city of data",
    },
    {
      src: assets.heroStrategy,
      width: 600,
      height: 588,
      alt: "Businessman pointing at a rising bar chart",
    },
    {
      src: assets.heroDashboard,
      width: 600,
      height: 588,
      alt: "Hand pointing at a dashboard on a desktop monitor",
    },
  ],
};

/**
 * The Homepage Our Work section (components/home/OurWork.tsx). "View All Projects" is a "#"
 * placeholder until its destination is confirmed; the cards themselves are not links.
 *
 * UNVERIFIED CONTENT: every project and client detail below is copied exactly from the Figma
 * reference and has not been confirmed. Do not treat these as real clients or real project
 * records. Confirm or replace them before launch.
 *
 * `industryLabel`, `summary` and `details` are shown identically on every card, as in the design.
 * They are per-project facts with placeholder values, so they belong in each project once real
 * project data exists. Image sizes are the exported files' pixel sizes.
 */
/** One Our Work card. */
export type OurWorkProject = {
  number: string;
  title: string;
  industryLabel?: string;
  summary?: string;
  details?: { label: string; value: string }[];
  image: { src: string; width: number; height: number; alt: string };
  client: {
    name: string;
    role: string;
    photo: { src: string; width: number; height: number };
  };
};

/** The Our Work section's content (components/sections/OurWork.tsx); `action` is optional. */
export type OurWorkContent = {
  eyebrow: string;
  heading: { first: string; accent: string; second: string };
  description: string;
  action?: { label: string; href: string };
  industryLabel: string;
  summary: string;
  details: { label: string; value: string }[];
  projects: OurWorkProject[];
};

export const homeOurWork: OurWorkContent = {
  eyebrow: "Success Stories",
  /** `accent` ends the first line in red; the whole `second` line is red. */
  heading: {
    first: "Engineered to Scale",
    accent: "",
    second: "Built for Impact",
  },
  description:
    "Discover some of the websites, apps, software solutions and AI-driven systems we built to solve operational challenges.",
  action: { label: "Explore Our Work", href: "/our-work" },
  industryLabel: "Industry",
  summary:
    "Our team of 10 highly skilled engineers excels in delivering innovative solutions.",
  details: [
    { label: "Project Scope", value: "Website Development" },
    { label: "Project Duration", value: "3 Months" },
  ],
  projects: [
    {
      number: "01",
      industryLabel: "Healthcare",
      title: "Custom Medical Inventory Management System",
      summary:
        "We developed custom software for managing medical inventory and claims, simplifying daily operations and improving efficiency.",
      details: [
        { label: "Project Scope", value: "Custom Software Development" },
        { label: "Project Duration", value: "3 Months" },
      ],
      image: {
        src: assets.homeWorkCard1,
        width: 1367,
        height: 910,
        alt: "Custom Medical Inventory Management System preview",
      },
      client: {
        name: "Valeriya Zhilko",
        role: "Owner | Medical Equipment & Software Business",
        photo: { src: assets.clientValeriyaZhilko, width: 1254, height: 1254 },
      },
    },
    {
      number: "02",
      industryLabel: "Home Technicians & Repair Vendors",
      title: "Custom Heavy Equipment Rental Management SaaS",
      summary:
        "We developed a custom equipment rental management platform with booking, scheduling, and AI-powered features to streamline operations and simplify rental management.",
      details: [
        { label: "Project Scope", value: "Custom SaaS Software" },
        { label: "Project Duration", value: "3 Months" },
      ],
      image: {
        src: assets.homeWorkCard2,
        width: 1367,
        height: 910,
        alt: "Custom Heavy Equipment Rental Management SaaS preview",
      },
      client: {
        name: "Lupe Gomez",
        role: "Owner | Calgrove Equipment Rentals",
        photo: { src: assets.clientLupeGomez, width: 581, height: 581 },
      },
    },
    {
      number: "03",
      industryLabel: "Law Firms & Legal",
      title: "Custom Legal Case Management SaaS Platform",
      summary:
        "A custom website and case management system designed to simplify client, case, and employee management in one place.",
      details: [
        {
          label: "Project Scope",
          value: "Custom Legal SaaS Software with Website",
        },
        { label: "Project Duration", value: "3 Months" },
      ],
      image: {
        src: assets.homeWorkCard3,
        width: 1367,
        height: 910,
        alt: "Custom Legal Case Management SaaS Platform preview",
      },
      client: {
        name: "Roger Doumanian",
        role: "Attorney",
        photo: { src: assets.clientRogerDoumanian, width: 612, height: 581 },
      },
    },
    {
      number: "04",
      industryLabel: "Law Firms & Legal",
      title:
        "Medical Provider Directory & Personal Injury Case Coordination Platform",
      summary:
        "A digital platform connecting doctors, attorneys, and patients to simplify provider searches and personal injury case coordination.",
      details: [
        { label: "Project Scope", value: "Custom Software Development" },
        { label: "Project Duration", value: "3 Months" },
      ],
      image: {
        src: assets.homeWorkCard4,
        width: 1367,
        height: 900,
        alt: "Medical Provider Directory & Personal Injury Case Coordination Platform preview",
      },
      client: {
        name: "Jean-Paul & Nikki Kinsella",
        role: "Founders | Doctors for Accidents",
        photo: { src: assets.clientKinsella, width: 4095, height: 4096 },
      },
    },
    {
      number: "05",
      industryLabel: "Law Firms & Legal",
      title: "Law Firm Website, SEO & Case Management SaaS",
      summary:
        "A complete digital solution combining website development, SEO, and case management to support law firm growth.",
      details: [
        {
          label: "Project Scope",
          value: "SaaS Software, Website Development & SEO",
        },
        { label: "Project Duration", value: "Ongoing" },
      ],
      image: {
        src: assets.homeWorkCard5,
        width: 1367,
        height: 900,
        alt: "Law Firm Website, SEO & Case Management SaaS preview",
      },
      client: {
        name: "Michael D. Finley",
        role: "Family Law & Divorce Attorney",
        photo: { src: assets.clientMichaelFinley, width: 726, height: 756 },
      },
    },
    {
      number: "06",
      industryLabel: "Law Firms & Legal",
      title: "Custom Bankruptcy Case & Law Office Management System",
      summary:
        "Our team replaced the client's outdated software with a custom management system to simplify bankruptcy cases, client records, and daily law office operations.",
      details: [
        { label: "Project Scope", value: "Custom Case Management Software" },
        { label: "Project Duration", value: "3 Months" },
      ],
      image: {
        // Placeholder until card6.png is added to public/images/our-work/home-cards/
        src: assets.homeWorkCard6,
        width: 1367,
        height: 900,
        alt: "Custom Bankruptcy Case & Law Office Management System preview",
      },
      client: {
        name: "David H. Chung",
        role: "Bankruptcy Attorney",
        photo: { src: assets.clientDavidChung, width: 1169, height: 1078 },
      },
    },
    {
      number: "07",
      industryLabel: "Law Firms & Legal",
      title: "Personal Injury Law Firm Website & Case Management Portal",
      summary:
        "We developed a modern website and custom case management portal to simplify client management, case tracking, and daily law firm operations.",
      details: [
        { label: "Project Scope", value: "Website & Case Management Portal" },
        { label: "Project Duration", value: "3 Months" },
      ],
      image: {
        // Placeholder until card7.png is added to public/images/our-work/home-cards/
        src: assets.homeWorkCard7,
        width: 1367,
        height: 900,
        alt: "Personal Injury Law Firm Website & Case Management Portal preview",
      },
      client: {
        name: "Motaz Gerges",
        role: "Personal Injury Attorney",
        photo: { src: assets.clientMotazGerges, width: 1254, height: 1254 },
      },
    },
  ],
};

/**
 * The Homepage Our Services cards (components/sections/Services.tsx), from the
 * 2026-11-16 Figma redesign. The redesign shortened each card description; the owner approved the
 * new copy for the Homepage only (2026-11-16), so the shared `serviceCards` (used by /services and
 * the Navbar's Services dropdown) keep their descriptions. Titles, links and images are shared.
 *
 * Two descriptions keep a pair of words together with a non-breaking space (\u00a0), so their lines
 * break where the reference breaks them ("enhance / digital experiences", "apps for / easy
 * access"); Outfit is slightly narrower than the reference's face and would otherwise fit the
 * next word on the first line.
 */
const homeServiceDescriptions: Record<string, string> = {
  // "UI/UX & Product Design":
  //   "We design clean, modern interfaces that enhance digital\u00a0experiences for businesses.",
  // "Custom Software Development":
  //   "We develop custom software that streamlines work and boosts efficiency for your business.",
  // "Web Development": "We create fast, secure websites that attract customers and drive online growth.",
  // "Mobile App Development":
  //   "We design user-friendly iOS and Android apps for easy\u00a0access to your services.",
  // "AI, Data & Automation": "We build smart AI solutions that automate tasks and save businesses time.",
  // "Branding & Digital Growth":
  //   "We enhance online visibility through SEO, branding, and digital marketing.",
};

export const homeServiceCards = serviceCards.map((card) => ({
  ...card,
  description: homeServiceDescriptions[card.title] ?? card.description,
}));

/**
 * The /services page's Services section (2026-11-16 reference `Section.png`, 1920x942, the same
 * Services design as the Homepage): all eight cards, with the reference's short descriptions for the
 * six it shows. Cloud, API & DevOps and Support & Maintenance (the third row, below the frame) keep
 * their shared descriptions.
 */
export const servicesPageCards = allServiceCards.map((card) => ({
  ...card,
  description: homeServiceDescriptions[card.title] ?? card.description,
}));

/**
 * The Mission & Vision section (components/about/MissionVision.tsx, on the About page since 2026-11-29; it was on the Homepage), transcribed from the
 * 2026-11-16 reference (`Frame 2147239025.png`) exactly as drawn.
 *
 * TO CONFIRM WITH THE OWNER: the eyebrow and heading repeat the Case Study's "The Challenge & Our
 * Solution" / "Turning Challenges Into Solutions" wording rather than naming Mission & Vision, and
 * both card texts are Lorem Ipsum placeholder. Kept as drawn until the owner supplies the copy.
 */
export const homeMissionVision = {
  eyebrow: "The Challenge & Our Solution",
  /** Line one ends in the red `accent`; the whole second line is red. */
  heading: {
    first: "Turning Business Challenges",
    accent: "",
    second: "Into Digital Progress",
  },
  description:
    "As technology evolves, Way Wise Tech turns business challenges into opportunities through custom software, web and mobile apps, AI, and automation, helping businesses streamline operations, improve efficiency, and deliver better digital experiences.",
  image: {
    src: assets.missionVision,
    width: 1500,
    height: 863,
    alt: "A smiling man seated at his desk in a wood-panelled office lined with bookshelves",
  },
  /** Each title is navy `first` and red `accent`. */
  cards: [
    {
      title: { first: "Mission", accent: "" },
      text: "Our mission is to help businesses progress through technology. By understanding each client's goals and challenges, we create digital solutions with custom software, web and mobile apps, AI, and automation. Through thoughtful engineering, clear communication, and lasting partnerships, we simplify work, improve productivity, and deliver real value for long-term growth.",
    },
    {
      title: { first: "Vision", accent: "" },
      text: "Our vision is to become a trusted technology partner for businesses ready to innovate, adapt and grow. By combining business insight, engineering excellence, and emerging technologies, we create lasting digital solutions. Through responsible innovation and global collaboration, we help organizations work smarter, serve customers better, and build a connected, sustainable future.",
    },
  ],
};

/**
 * The Homepage Industries cards (components/sections/industries/Industries.tsx, `variant="compact"`), from the
 * 2026-11-16 reference (`Frame 2147239126.png`). The reference shortens the three cards it shows;
 * that copy is used on the Homepage only (as for Services), so the shared `industryCards` (also on
 * /services) are unchanged. Doctor and Plumbers are not in the reference and keep their shared
 * descriptions (to confirm with the owner).
 */
const homeIndustryDescriptions: Record<string, string> = {
  "Attorney & Lawyers":
    "Websites and digital tools that help law firms build trust and attract clients.",
  Restaurant:
    "Websites and online systems that help restaurants serve more customers.",
  Retailers:
    "Online stores and tools that simplify shopping and boost retail sales.",
};

export const homeIndustryCards = industryCards.map((card) => ({
  ...card,
  description: homeIndustryDescriptions[card.title] ?? card.description,
}));

/**
 * The Homepage combined Footer (components/layout/Footer.tsx: the Final CTA and the footer as one
 * section), from the 2026-11-16 reference (`Frame 2147239202.png`, 1920x922; built to 942 by the
 * owner's decision). The CTA text and team come from `finalCta` (lib/content/contact.ts); the
 * intro, regions, legal and social links from lib/content/navigation.ts. Only what is new is here.
 *
 * Links (owner, 2026-11-16): a label links only where its page already exists; the rest stay "#".
 * Fixed as an obvious slip: the reference's Industries column ends "View All Services".
 */
export const homeFooter = {
  /** The owner's exact button text (the reference reads "Start Our Free Consultation"). */
  cta: { label: "BOOK A FREE CONSULTATION", href: "/contact#contact-form" },
  columns: [
    {
      title: "Services",
      links: [
        {
          label: "UI/UX & Product Design",
          href: "/services/ui-ux-product-design",
        },
        {
          label: "Custom Software",
          href: "/services/custom-software-development",
        },
        {
          label: "Web & Mobile Apps",
          href: "/services/mobile-app-development",
        },
        { label: "AI & Cloud DevOps", href: "/services/ai-data-automation" },
      ],
      action: { label: "View All Services", href: "/services" },
    },
    {
      title: "Industries",
      links: [
        { label: "Law Firms & Legal", href: "/law-firms-and-legal" },
        { label: "Healthcare", href: "/healthcare" },
        { label: "Retail & E-Commerce", href: "/retail-and-ecommerce" },
        { label: "Restaurants & Hospitality", href: "/restaurants-and-hospitality" },
        { label: "Home Technicians & Repair Vendors", href: "/home-technicians-and-repair-vendors" },
      ],
      action: { label: "View All Industries", href: "/industries" },
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "How We Work", href: "/how-we-work" },
        { label: "FAQ", href: "/faq" },
        { label: "Our Work", href: "/our-work" },
      ],
      action: { label: "Contact Us", href: "/contact" },
    },
  ],
  copyright: "© 2026 Way Wise Tech. All rights reserved.",
  /**
   * The Footer CTA's designations (owner, updated 2026-11-29), in the team's order (Firoz Bari,
   * Seung Lee, Fiona Bari). The shared `finalCta.team` roles stay unchanged for the old Final CTA.
   */
  teamRoles: ["CEO (Co-Founder)", "CTO (Co-Founder)", "CFO & Head Of Design"],
};

export type HomeClientTestimonial = {
  id: string;
  headline: string;
  quote: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
};

/**
 * The Homepage Client Testimonials section (components/home/ClientTestimonials.tsx), placed after
 * Our Work. All copy, author details, ratings and avatars are managed here.
 *
 * Items #2–#9 currently use placeholder quotes, roles, locations and avatar photos until the real
 * client copy and photos are supplied.
 */
export const homeClientTestimonials = {
  eyebrow: "Client Testimonials",
  heading: {
    first: "Real Voices.",
    accent: "Meaningful Results.",
  },
  description:
    "A collaborative process. A committed team. Hear it from our clients.",
  intro: {
    heading: "What Our Clients Say",
    subtext: "Real Voices. Real Impact. Real Success.",
  },
  items: [
    {
      id: "doctors-for-accidents",
      headline: "Outstanding Experience",
      quote:
        "“Way Wise Tech delivered an excellent healthcare SaaS platform. Their team was professional, responsive, and easy to work with. We highly recommend them!”",
      name: "Jean-Paul & Nikki Kinsella",
      role: "Founders | Doctors for Accidents",
      location: "Santa Clarita, California",
      rating: 5,
      image: {
        src: assets.clientKinsella,
        width: 4095,
        height: 4096,
        alt: "Portrait of Jean-Paul & Nikki Kinsella",
      },
    },
    {
      id: "motaz-gerges",
      headline: "Reliable & Professional Team",
      quote:
        "“Working with Way Wise Tech was an excellent experience. They delivered a great website and case management system. I highly recommend their team!”",
      name: "Motaz Gerges",
      role: "Personal Injury Attorney",
      location: "Los Angeles County, California",
      rating: 5,
      image: {
        src: assets.clientMotazGerges,
        width: 1254,
        height: 1254,
        alt: "Portrait of Motaz Gerges",
      },
    },
    {
      id: "david-chung",
      headline: "A Team Worth Recommending",
      quote:
        "“They delivered a Law related solution that truly improved our workflow. Their expertise and support made all the difference. Really, an amazing team to work with!”",
      name: "David H. Chung",
      role: "Bankruptcy Attorney",
      location: "Burbank, CA",
      rating: 5,
      image: {
        src: assets.clientDavidChung,
        width: 1169,
        height: 1078,
        alt: "Portrait of David H. Chung",
      },
    },
    {
      id: "valeriya-zhilko",
      headline: "Exceptional Service & Support",
      quote:
        "“Way Wise Tech understood our business needs and delivered solutions that made a real difference. A dedicated team I’m happy to recommend!”",
      name: "Valeriya Zhilko",
      role: "Owner | Medical Equipment & Software Business",
      location: "Newhall, CA",
      rating: 5,
      image: {
        src: assets.clientValeriyaZhilko,
        width: 1254,
        height: 1254,
        alt: "Portrait of Valeriya Zhilko",
      },
    },
    {
      id: "lupe-gomez",
      headline: "Quality Work, Great Experience",
      quote:
        "“Way Wise Tech made managing our rental business easier with a solution built around our needs. Great team, great results, and highly recommended!”",
      name: "Lupe Gomez",
      role: "Owner | Calgrove Equipment Rentals",
      location: "San Fernando, California",
      rating: 5,
      image: {
        src: assets.clientLupeGomez,
        width: 581,
        height: 581,
        alt: "Portrait of Lupe Gomez",
      },
    },
  ] satisfies HomeClientTestimonial[],
  stats: [
    { value: "253+", label: "Projects Handover", icon: "users" },
    { value: "7+", label: "Industries Served", icon: "building" },
    { value: "99%", label: "Client Satisfaction", icon: "star" },
    { value: "4x", label: "Avg. Online Growth", icon: "growth" },
  ] satisfies {
    value: string;
    label: string;
    icon: "users" | "building" | "star" | "growth";
  }[],
};

export type WorkProcessIcon =
  | "onboarding"
  | "brief"
  | "roadmap"
  | "contract"
  | "communication"
  | "documentation"
  | "reviews"
  | "support";

export type WorkProcessStep = {
  number: string;
  title: string;
  description: string;
  icon: WorkProcessIcon;
};

export type WorkProcessContent = {
  eyebrow: string;
  heading: { first: string; accent: string };
  description: string;
  center: {
    /** The title at the top of the centre column (desktop). */
    title: string;
    leftLabel: string;
    middleLabel: string;
    rightLabel: string;
  };
  steps: WorkProcessStep[];
};

/**
 * The Our Work Process section (components/sections/WorkProcess.tsx): on the Homepage after Our Work, and on /our-work since 2026-11-29.
 */
export const homeWorkProcess: WorkProcessContent = {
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
    middleLabel: "WORKING TOGETHER",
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
  ] satisfies WorkProcessStep[],
};

export type SecurityCardIcon =
  | "lock"
  | "access"
  | "server"
  | "backup"
  | "nda"
  | "shield";

export type SecurityCardItem = {
  title: string;
  description: string;
  icon: SecurityCardIcon;
};

/**
 * The Homepage Security & Data Protection section (components/home/SecurityProtection.tsx),
 * placed after Our Work Process.
 */
export const homeSecurity = {
  eyebrow: "Security & Data Protection",
  heading: {
    first: "Your Data. Our Priority.",
    accent: "Your Trust.",
  },
  description:
    "We protect your data and privacy through secure development, controlled access, and reliable security practices across our digital solutions.",
  cards: [
    {
      title: "Data Encryption",
      description: "Protecting sensitive information through encryption.",
      icon: "lock",
    },
    {
      title: "Access Management",
      description: "Restricting system and data access to authorized users.",
      icon: "access",
    },
    {
      title: "Secure Infrastructure",
      description:
        "Applying security-focused configurations to hosting and server environments.",
      icon: "server",
    },
    {
      title: "Data Backup & Recovery",
      description:
        "Maintaining data availability through reliable backup and recovery processes.",
      icon: "backup",
    },
    {
      title: "Client Confidentiality",
      description:
        "Respecting client privacy and protecting confidential project information.",
      icon: "nda",
    },
    {
      title: "Security Monitoring",
      description:
        "Monitoring system activity and conducting regular security checks.",
      icon: "shield",
    },
  ] satisfies SecurityCardItem[],
};
