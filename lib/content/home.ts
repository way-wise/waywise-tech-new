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
    first: "Technology Built",
    second: "Around",
    accent: "Your Business",
  },
  description:
    "We design and develop custom software, high-performance websites, mobile apps and AI-powered digital solutions that accelerate business growth.",
  primaryAction: { label: "Explore Our Work", href: "#" },
  secondaryAction: { label: "Discuss Your Project", href: "#" },
  /** In reading order: the first four make the first row, the last two the second (Hero.tsx). */
  features: [
    "Web Development",
    "Mobile Apps",
    "UI/UX Design",
    "AI & Automation",
    "Saas Programme",
    "Custom Software Development",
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
  image: { src: string; width: number; height: number; alt: string };
  client: { name: string; role: string; photo: { src: string; width: number; height: number } };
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
  eyebrow: "OUR WORK",
  /** `accent` ends the first line in red; the whole `second` line is red. */
  heading: {
    first: "Engineered for Scale",
    accent: "",
    second: "Built for Impact",
  },
  description:
    "Discover some of the websites, apps, software solutions and AI-driven systems we built to solve complex operational challenges.",
  action: { label: "View All Case Studies", href: "/our-work" },
  industryLabel: "Industry",
  summary:
    "Our team of 10 highly skilled engineers excels in delivering innovative solutions.",
  details: [
    { label: "Project Scope", value: "Website Development" },
    { label: "Project Duration", value: "3 Month" },
  ],
  projects: [
    {
      number: "01",
      title: "Laravel Backend System",
      image: {
        src: assets.workLaravelBackend,
        width: 1367,
        height: 910,
        alt: "Laptop on a blue chair showing a medical website",
      },
      client: {
        name: "Marvin McKinney",
        role: "Nursing Assistant",
        photo: { src: assets.workClient1, width: 84, height: 84 },
      },
    },
    {
      number: "02",
      title: "Landing Page Dev Work",
      image: {
        src: assets.workLandingPage,
        width: 1367,
        height: 910,
        alt: "Laptop in a spotlight showing a dark green landing page",
      },
      client: {
        name: "Brooklyn Simmons",
        role: "Web Designer",
        photo: { src: assets.workClient2, width: 84, height: 84 },
      },
    },
    {
      number: "03",
      title: "Online Store Launch",
      image: {
        src: assets.workOnlineStore,
        width: 1367,
        height: 910,
        alt: "Laptop on a stone surface showing a furniture store",
      },
      client: {
        name: "Bessie Cooper",
        role: "Marketing Coordinator",
        photo: { src: assets.workClient3, width: 84, height: 84 },
      },
    },
    {
      number: "04",
      title: "React Dashboard Panel",
      image: {
        src: assets.workReactDashboard,
        width: 1367,
        height: 900,
        alt: "Tablet showing a medical dashboard on a pastel background",
      },
      client: {
        name: "Ronald Richards",
        role: "Medical Assistant",
        photo: { src: assets.workClient4, width: 84, height: 84 },
      },
    },
    {
      number: "05",
      title: "Mobile App UI Design",
      image: {
        src: assets.workMobileApp,
        width: 1367,
        height: 900,
        alt: "Hand holding a phone showing a medical appointment app",
      },
      client: {
        name: "Esther Howard",
        role: "President of Sales",
        photo: { src: assets.workClient5, width: 84, height: 84 },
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
  heading: { first: "Turning Challenges", accent: "Into", second: "Solutions" },
  description:
    "We understand business challenges and create smart digital solutions that improve performance, attract customers, and support business growth.",
  image: {
    src: assets.missionVision,
    width: 1500,
    height: 863,
    alt: "A smiling man seated at his desk in a wood-panelled office lined with bookshelves",
  },
  /** Each title is navy `first` and red `accent`. PLACEHOLDER text, as drawn. */
  cards: [
    {
      title: { first: "Our", accent: "Mission" },
      text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle.",
    },
    {
      title: { first: "Our", accent: "Vision" },
      text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum you need to be sure there isn't anything embarrassing hidden in the middle of text.",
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
  cta: { label: "BOOK YOUR FREE CONSULTATION", href: "/contact#contact-form" },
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
        { label: "Law Firms & Legal", href: "/attorney" },
        { label: "Healthcare", href: "/doctor" },
        { label: "Retail & E-Commerce", href: "/ecommerce" },
        { label: "Restaurants & Hospitality", href: "/restaurant" },
        { label: "Home Technicians & Repair Vendors", href: "/plumber" },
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
      headline: "Complete Healthcare SaaS Platform",
      quote:
        "We built a complete software platform that helps doctors, attorneys, and patients work together in one place. doctorsforaccidents.com",
      name: "Jean-Paul & Nikki Kinsella",
      role: "Founders | Doctors for Accidents",
      location: "Santa Clarita, California",
      rating: 5,
      image: {
        src: assets.workClient1,
        width: 84,
        height: 84,
        alt: "Portrait of Jean-Paul & Nikki Kinsella",
      },
    },
    {
      id: "ak-prints",
      // PLACEHOLDER: replace with real quote, role, location and photo.
      headline: "AK Prints",
      quote:
        "“The team took time to understand our goals and turned a complex workflow into a fast, intuitive ordering experience. We always knew what was happening next.”",
      name: "AK Prints",
      role: "Client | AK Prints",
      location: "United States",
      rating: 5,
      image: {
        src: assets.workClient2,
        width: 84,
        height: 84,
        alt: "Portrait of AK Prints client",
      },
    },
    {
      id: "corepromed",
      // PLACEHOLDER: replace with real quote, role, location and photo.
      headline: "CoreProMed",
      quote:
        "“From the first workshop to the final handoff, communication was clear and thoughtful. Their attention to detail made the whole experience feel effortless.”",
      name: "CoreProMed",
      role: "Client | CoreProMed",
      location: "United States",
      rating: 5,
      image: {
        src: assets.workClient3,
        width: 84,
        height: 84,
        alt: "Portrait of CoreProMed client",
      },
    },
    {
      id: "coreally-claims-rcm",
      // PLACEHOLDER: replace with real quote, role, location and photo.
      headline: "CoreAlly Claims/RCM Portal",
      quote:
        "“They brought fresh thinking to every challenge and stayed with us after launch. It felt like a true partnership, not just another software project.”",
      name: "CoreAlly",
      role: "Client | CoreAlly Claims/RCM Portal",
      location: "United States",
      rating: 5,
      image: {
        src: assets.workClient4,
        width: 84,
        height: 84,
        alt: "Portrait of CoreAlly client",
      },
    },
    {
      id: "calgrove-rentals",
      // PLACEHOLDER: replace with real quote, role, location and photo.
      headline: "Calgrove Rentals",
      quote:
        "“Way Wise Tech modernized our digital presence and simplified how customers browse and book with us online.”",
      name: "Calgrove Rentals",
      role: "Client | Calgrove Rentals",
      location: "California, USA",
      rating: 5,
      image: {
        src: assets.workClient5,
        width: 84,
        height: 84,
        alt: "Portrait of Calgrove Rentals client",
      },
    },
    {
      id: "roger-doumanian",
      // PLACEHOLDER: replace with real quote, role, location and photo.
      headline: "Roger Doumanian, Attorney at Law",
      quote:
        "“Professional, responsive, and deeply knowledgeable. They delivered a clean, trustworthy web experience tailored to our legal practice.”",
      name: "Roger Doumanian",
      role: "Attorney at Law",
      location: "California, USA",
      rating: 5,
      image: {
        src: assets.workClient1,
        width: 84,
        height: 84,
        alt: "Portrait of Roger Doumanian",
      },
    },
    {
      id: "filewyse",
      // PLACEHOLDER: replace with real quote, role, location and photo.
      headline: "FileWyse",
      quote:
        "“They helped us turn a complex document workflow into a streamlined, dependable platform our team uses every day.”",
      name: "FileWyse",
      role: "Client | FileWyse",
      location: "United States",
      rating: 5,
      image: {
        src: assets.workClient2,
        width: 84,
        height: 84,
        alt: "Portrait of FileWyse client",
      },
    },
    {
      id: "michael-danis-finlay",
      // PLACEHOLDER: replace with real quote, role, location and photo.
      headline: "Michael Danis Finlay",
      quote:
        "“Clear communication, reliable engineering, and thoughtful design from start to finish.”",
      name: "Michael Danis Finlay",
      role: "Client",
      location: "United States",
      rating: 5,
      image: {
        src: assets.workClient3,
        width: 84,
        height: 84,
        alt: "Portrait of Michael Danis Finlay",
      },
    },
    {
      id: "jpaliaisonsolutions",
      // PLACEHOLDER: replace with real quote, role, location and photo.
      headline: "jpaliaisonsolutions",
      quote:
        "“A committed team that listened carefully to our business needs and delivered beyond expectations.”",
      name: "jpaliaisonsolutions",
      role: "Client | jpaliaisonsolutions",
      location: "United States",
      rating: 5,
      image: {
        src: assets.workClient4,
        width: 84,
        height: 84,
        alt: "Portrait of jpaliaisonsolutions client",
      },
    },
  ] satisfies HomeClientTestimonial[],
  stats: [
    { value: "100+", label: "Businesses Served", icon: "users" },
    { value: "6+", label: "Industries", icon: "building" },
    { value: "98%", label: "Client Satisfaction", icon: "star" },
    { value: "2x", label: "Avg. Online Growth", icon: "growth" },
  ] satisfies { value: string; label: string; icon: "users" | "building" | "star" | "growth" }[],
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

/**
 * The Our Work Process section (components/sections/WorkProcess.tsx): on the Homepage after Our Work, and on /our-work since 2026-11-29.
 */
export const homeWorkProcess = {
  eyebrow: "Our Work Process",
  heading: {
    first: "A Simple Process for",
    accent: "Successful Projects",
  },
  description:
    "A clear and structured process to turn your idea into a successful solution, from start to long-term support.",
  center: {
    leftLabel: "You",
    middleLabel: "YOUR PROJECT",
    rightLabel: "Way Wise Tech",
  },
  steps: [
    {
      number: "01",
      title: "Onboarding",
      description: "We get to know your business, goals, and requirements.",
      icon: "onboarding",
    },
    {
      number: "02",
      title: "Detailed Client Brief",
      description: "We gather the details needed to define your project scope.",
      icon: "brief",
    },
    {
      number: "03",
      title: "Preliminary Roadmap",
      description: "We outline the project plan, timeline, and best approach.",
      icon: "roadmap",
    },
    {
      number: "04",
      title: "Contract Management",
      description: "We finalize the agreement, scope, and deliverables.",
      icon: "contract",
    },
    {
      number: "05",
      title: "Communication Setup",
      description: "We set up channels to keep you connected and updated.",
      icon: "communication",
    },
    {
      number: "06",
      title: "Documentation & Setup",
      description: "We organize project files, access, and documentation.",
      icon: "documentation",
    },
    {
      number: "07",
      title: "Periodic Reviews",
      description: "We review progress, collect feedback, and refine our work.",
      icon: "reviews",
    },
    {
      number: "08",
      title: "Meeting & Ongoing Support",
      description: "We deliver, review, and provide ongoing support as needed.",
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
    first: "Your Data is",
    accent: "Safe with Us",
  },
  description:
    "We follow strong security practices and industry standards to keep your business and client data private, secure, and protected at all times.",
  cards: [
    {
      title: "Data Encryption",
      description: "Your data encrypted in transit and at rest.",
      icon: "lock",
    },
    {
      title: "Secure Access Control",
      description: "Role-based access with multi-factor login.",
      icon: "access",
    },
    {
      title: "Secure Servers",
      description: "Hosted on trusted, enterprise-grade cloud.",
      icon: "server",
    },
    {
      title: "Data Backup",
      description: "Automated backups to prevent data loss.",
      icon: "backup",
    },
    {
      title: "NDA Ready",
      description: "We sign a NDA to keep your data confidential.",
      icon: "nda",
    },
    {
      title: "Security Monitoring",
      description: "Continuous monitoring to detect and stop threats.",
      icon: "shield",
    },
  ] satisfies SecurityCardItem[],
};
