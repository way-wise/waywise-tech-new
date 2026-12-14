import { assets } from "@/lib/assets";
import type { ourProcess } from "@/lib/content/process";
import {
  homeOurWork,
  homeWorkProcess,
  type OurWorkContent,
  type OurWorkProject,
  type WorkProcessContent,
} from "@/lib/content/home";

/*
  Content for the Service Details pages, one entry per service. Every page renders through
  components/service-details/ServiceDetailsPage.tsx, so a new service only needs an entry here, its
  image entries in lib/assets.ts and a page file. UI/UX & Product Design is the master design.
  Recent Projects is shared: every page shows the same section (`recentProjects` below).
*/

/** One headline line. `highlight` is the red part at the end of the line. */
export type HeadlineLine = {
  text: string;
  highlight?: string;
};

/** A hero image, always shown whole: never cropped or zoomed. */
export type HeroArtwork = {
  src: string;
  /** Size of the exported file in pixels, used for its aspect ratio. */
  width: number;
  height: number;
  /** Optional art direction for the shared desktop hero crop. */
  alignment?: "center" | "shift-right";
};

/** The "Why Choose" section: an image card beside a heading, a description and a checklist. */
export type WhyChooseContent = {
  eyebrow: string;
  /** The first line is ink, the second red. */
  heading: { first: string; second: string };
  description: string;
  points: string[];
  image: {
    src: string;
    /** Size of the file in pixels, used for its aspect ratio. Its rounded corners are in the file. */
    width: number;
    height: number;
    alt: string;
  };
};

/** One card in the Recent Projects carousel. */
export type ProjectCard = {
  title: string;
  tags: string[];
  /** 1008x1232 export, shown whole at the card's 504/616 ratio. */
  image: string;
  alt: string;
  /** Fade colour as space-separated RGB channels, as in the Industries carousel. */
  fade: string;
};

/** The "Recent Projects" section: heading and intro above a looping carousel of project cards. */
export type RecentProjectsContent = {
  eyebrow: string;
  /** The first line is ink, the second red. */
  heading: { first: string; second: string };
  intro: string;
  projects: ProjectCard[];
};

/** Icons drawn for the Why Choose Us cards. */
export type ReasonIcon =
  | "lightbulb"
  | "team"
  | "laptop"
  | "chat-check"
  | "search"
  | "layers"
  | "palette"
  | "rocket"
  | "smartphone"
  | "refresh"
  | "code"
  | "gauge"
  | "wrench"
  | "shield"
  | "sparkles"
  | "brain"
  | "cloud"
  | "workflow"
  | "megaphone"
  | "chart"
  | "blocks";

/** The "Why Choose Us" section: heading, description and image above four reason cards. */
export type WhyChooseUsContent = {
  eyebrow: string;
  /** The first line is navy, the second red. */
  heading: { first: string; second: string };
  description: string;
  image: {
    src: string;
    /** Size of the file in pixels, used for its aspect ratio. Its rounded corners are in the file. */
    width: number;
    height: number;
    alt: string;
  };
  reasons: {
    /** Two lines, broken where the design breaks them. */
    title: [string, string];
    description: string;
    icon: ReasonIcon;
    /** Icon circle colour. */
    tone: string;
  }[];
};

export type ServiceDetails = {
  /** URL segment under /services. */
  slug: string;
  /** Matches the title in lib/content/services.ts. */
  title: string;
  /** Page description for search results. */
  metaDescription: string;
  hero: {
    /** Optional parent segment between "Home" and `breadcrumb`. */
    parentBreadcrumb?: { label: string; href: string };
    /** Separator between breadcrumb items (defaults to "•"). */
    breadcrumbSeparator?: string;
    /** The current page in the breadcrumb, after "Home". */
    breadcrumb: string;
    /** Headline lines, each rendered on its own line. */
    headline: HeadlineLine[];
    description: string;
    primaryAction?: { label: string; href: string };
    secondaryAction?: { label: string; href: string };
    image: HeroArtwork;
  };
  whyChoose: WhyChooseContent;
  whyChooseUs: WhyChooseUsContent;
  process?: typeof ourProcess;
  workProcess?: WorkProcessContent;
  /**
   * Optional per-service Our Work section content. When omitted, ServiceDetailsPage falls back to
   * `homeOurWork` (the Homepage's Our Work content).
   */
  ourWork?: OurWorkContent;
  /**
   * Optional per-service project cards override (merged into `homeOurWork` if `ourWork` is omitted).
   */
  portfolio?: OurWorkProject[];
};

/**
 * The Our Work section on the Service Details pages (owner's reference, 2026-11-29): its own heading
 * and description, no button; the cards are the service's `portfolio`, or these sample projects
 * (the Homepage's) until each service's are supplied.
 */
export const serviceOurWork: OurWorkContent = {
  ...homeOurWork,
  eyebrow: "Our Work",
  heading: {
    first: "Real Projects.",
    accent: "Real",
    second: "Digital Solutions.",
  },
  description:
    "Explore some of the websites, apps, and software solutions we've designed and developed for different businesses.",
  action: undefined,
};

/** The Our Work section on /services only. */
export const servicesPageOurWork: OurWorkContent = {
  ...homeOurWork,
};

/** Recent Projects, identical on every Service Details page (owner decision). */
export const recentProjects: RecentProjectsContent = {
  eyebrow: "Real Examples",
  heading: { first: "Our Recent", second: "Design Projects" },
  intro:
    "Here are some of our recent UI/UX and product design projects. Each design is tailored to the business goals and user needs.",
  // Order, titles and tags confirmed by the owner. Card 4's text is cut off in the reference.
  projects: [
    {
      title: "Real Estate Website",
      tags: ["UI/UX Design", "Web Design"],
      image: assets.projectRealEstate,
      alt: "Laptop and phone showing a real estate website with featured property listings",
      fade: "46 62 86",
    },
    {
      title: "SaaS Dashboard",
      tags: ["UI/UX Design", "Dashboard"],
      image: assets.projectSaasDashboard,
      alt: "Laptop showing an analytics dashboard with revenue chart and activity panels",
      fade: "134 100 61",
    },
    {
      title: "Mobile App Design",
      tags: ["UI/UX Design", "Mobile App"],
      image: assets.projectMobileApp,
      alt: "Hands holding a tablet showing a property app, with a second screen behind",
      fade: "169 102 100",
    },
    {
      title: "Attorney Website",
      tags: ["UI/UX Design", "Mobile Design"],
      image: assets.projectAttorney,
      alt: "Attorney smiling at a large desk in a wood-panelled office",
      fade: "134 69 33",
    },
  ],
};

export const uiUxProductDesign: ServiceDetails = {
  slug: "ui-ux-product-design",
  title: "UI/UX Design Services",
  metaDescription:
    "Design smarter websites and apps that simplify user journeys, improve engagement, boost conversions, and support your business growth.",
  hero: {
    breadcrumb: "UI/UX Design Services",
    headline: [
      { text: "Turning Ideas" },
      { text: "into Better" },
      { text: "", highlight: "Digital Experiences" },
    ],
    description:
      "Design smarter websites and apps that simplify user journeys, improve engagement, boost conversions, and support your business growth.",
    primaryAction: { label: "Book a Free Consultation", href: "/contact" },
    secondaryAction: { label: "Explore Our Work", href: "/our-work" },
    // The complete Figma export, shown whole. At 3840x1616 it has the hero frame's exact ratio.
    image: {
      src: assets.serviceDetailsHero,
      width: 3840,
      height: 1616,
      alignment: "shift-right",
    },
  },
  whyChoose: {
    eyebrow: "Why Choose Way Wise Tech",
    heading: {
      first: "Benefits of Choosing Way Wise Tech",
      second: "UI/UX Design Services",
    },
    description:
      "Our UI/UX experts team creates attractive, easy-to-use digital experiences that keep customers engaged. We design user-friendly websites and apps that improve customer satisfaction, build brand trust, and encourage more conversions.",
    points: [
      "User Research & UX Strategy",
      "Wireframing & Prototyping",
      "Modern & Responsive UI Design",
      "Design Systems & Consistency",
      "User-Friendly & Accessible Design",
      "Developer Collaboration & Handoff",
      "Usability Testing & Optimization",
      "Ongoing Design Support",
    ],
    image: {
      src: assets.serviceDetailsWhyChoose,
      width: 1414,
      height: 1760,
      alt: "Laptop and phone showing a design workspace, with typography, colour palette, image and flow cards floating above",
    },
  },
  whyChooseUs: {
    eyebrow: "Full-Cycle UI/UX Solutions",
    heading: {
      first: "Comprehensive UI/UX Design Services",
      second: "for Business Success",
    },
    description:
      "Great software starts with great experiences. From research and strategy to wireframes, prototypes, and final designs, we create intuitive digital experiences built for users and business growth.",
    image: {
      src: assets.serviceDetailsDifference,
      width: 1500,
      height: 625,
      alt: "Laptop, phone and tablet showing a design project, with typography, colour and flow cards above",
    },
    reasons: [
      {
        title: ["UX Research & Strategy", ""],
        description:
          "User personas, competitor insights, and clear step-by-step user journey maps.",
        icon: "search",
        tone: "#ecd4ba",
      },
      {
        title: ["Wireframes & Prototypes", ""],
        description:
          "Low-to-high fidelity wireframes and clickable previews you can test before coding.",
        icon: "layers",
        tone: "#c0d0fe",
      },
      {
        title: ["Web & Mobile UI Design", ""],
        description:
          "Clean, modern, mobile-friendly screens built for websites, SaaS, and mobile apps.",
        icon: "palette",
        tone: "#fedcdd",
      },
      {
        title: ["UX Audit & Redesign", ""],
        description:
          "Practical usability fixes that reduce drop-offs, improve speed, and increase sales.",
        icon: "refresh",
        tone: "#cef3e4",
      },
    ],
  },
  workProcess: {
    eyebrow: "How We Bring Ideas to Life",
    heading: {
      first: "From Ideas to",
      accent: "Exceptional User Experiences",
    },
    description:
      "A structured UI/UX design process that transforms ideas into intuitive, engaging, user-friendly, and development-ready digital experiences.",
    center: homeWorkProcess.center,
    steps: [
      {
        number: "01",
        title: "Discovery & Research",
        description:
          "Understand project goals, user needs, and market opportunities.",
        icon: "onboarding",
      },
      {
        number: "02",
        title: "User Analysis & Strategy",
        description:
          "Turn user insights into clear, goal-driven design strategies.",
        icon: "brief",
      },
      {
        number: "03",
        title: "Information Architecture",
        description:
          "Structure content and navigation for seamless user journeys.",
        icon: "roadmap",
      },
      {
        number: "04",
        title: "Wireframing & Layout",
        description:
          "Build clear wireframes to plan layouts and core functionality.",
        icon: "contract",
      },
      {
        number: "05",
        title: "UI Design & Prototyping",
        description:
          "Create engaging interfaces and interactive design prototypes.",
        icon: "communication",
      },
      {
        number: "06",
        title: "Usability Testing & Feedback",
        description:
          "Test user experiences and refine designs through feedback.",
        icon: "documentation",
      },
      {
        number: "07",
        title: "Responsive Design & Refinement",
        description:
          "Optimize layouts for seamless experiences across all devices.",
        icon: "reviews",
      },
      {
        number: "08",
        title: "Developer Handoff & Support",
        description:
          "Deliver polished design files and developer-ready specifications.",
        icon: "support",
      },
    ],
  },
};

/*
  Custom Software Development. Copy written for this page (no Figma design yet). Images are the
  UI/UX ones for now, through this service's own entries in lib/assets.ts, so alt text describes
  what those images show. Headline and heading lines are no wider than the UI/UX ones, so the
  master layout holds at every width.
*/
export const customSoftwareDevelopment: ServiceDetails = {
  slug: "custom-software-development",
  title: "Custom Software Development",
  metaDescription:
    "We design and develop custom software solutions that streamline workflows, connect systems, and scale with your business.",
  hero: {
    breadcrumb: "Custom Software Development",
    headline: [
      { text: "Custom Software" },
      { text: "Development Built" },
      { text: "", highlight: "Around Your Business" },
    ],
    description:
      "We design and develop custom software solutions that streamline workflows, connect systems, and scale with your business.",
    primaryAction: { label: "Book a Free Consultation", href: "/contact" },
    secondaryAction: { label: "Explore Our Work", href: "/our-work" },
    image: {
      src: assets.customSoftwareHero,
      width: 3840,
      height: 1616,
      alignment: "shift-right",
    },
  },
  whyChoose: {
    eyebrow: "Why Choose Way Wise",
    heading: {
      first: "Why Choose Way Wise Tech for Custom",
      second: "Software Development?",
    },
    description:
      "Partner with Way Wise Tech for secure, scalable, custom software, seamless integrations, and expert engineering backed by transparent communication and reliable ongoing support.",
    points: [
      "Tailored Software Architecture",
      "Scalable & Future-Ready Solutions",
      "Seamless API & Third-Party Integrations",
      "Enterprise-Grade Security & Data Protection",
      "Agile Development & Transparent Communication",
      "Quality Assurance & Performance Testing",
      "Ongoing Maintenance & Technical Support",
    ],
    image: {
      src: assets.customSoftwareWhyChoose,
      width: 1414,
      height: 1760,
      alt: "Laptop and phone showing a design workspace, with typography, colour palette, image and flow cards floating above",
    },
  },
  whyChooseUs: {
    eyebrow: "Comprehensive Services",
    heading: {
      first: "Comprehensive Custom Software",
      second: "Development Solutions",
    },
    description:
      "Way Wise Tech delivers tailored, scalable software solutions that transform ideas, modernize systems, and streamline business operations.",
    image: {
      src: assets.customSoftwareWhyChooseUs,
      width: 1500,
      height: 625,
      alt: "Laptop, phone and tablet showing a design project, with typography, colour and flow cards above",
    },
    reasons: [
      {
        title: ["Startup & Software Product Development", ""],
        description:
          "Turn innovative ideas into market-ready products with scalable MVP development.",
        icon: "rocket",
        tone: "#ecd4ba",
      },
      {
        title: ["Web & Mobile App Development", ""],
        description:
          "Build responsive web applications and high-performance iOS and Android apps.",
        icon: "smartphone",
        tone: "#c0d0fe",
      },
      {
        title: ["Enterprise Software Development", ""],
        description:
          "Manage complex operations with secure software and seamless system integration.",
        icon: "layers",
        tone: "#fedcdd",
      },
      {
        title: ["Legacy Software Modernization", ""],
        description:
          "Modernize outdated applications with better performance and updated technology.",
        icon: "refresh",
        tone: "#cef3e4",
      },
    ],
  },
  ourWork: {
    ...homeOurWork,
  },
  workProcess: {
    eyebrow: "OUR SOFTWARE DEVELOPMENT PROCESS",
    heading: {
      first: "From First Idea to Successful",
      accent: "Software Launch",
    },
    description:
      "A transparent, collaborative journey from discovery and planning to development, launch, and ongoing software support.",
    center: homeWorkProcess.center,
    steps: [
      {
        number: "01",
        title: "Discovery & Consultation",
        description:
          "Aligning your goals, challenges, and vision to define the right solution.",
        icon: "onboarding",
      },
      {
        number: "02",
        title: "Requirements & Project Planning",
        description:
          "Documenting features, workflows, scope, timelines, and technical needs.",
        icon: "brief",
      },
      {
        number: "03",
        title: "Solution Architecture & Design",
        description:
          "Designing scalable architecture, selecting tools, and planning integrations.",
        icon: "roadmap",
      },
      {
        number: "04",
        title: "Project Proposal & Agreement",
        description:
          "Agreeing on deliverables, milestones, budget, responsibilities, and terms.",
        icon: "contract",
      },
      {
        number: "05",
        title: "Development & Integration",
        description:
          "Building core functionality and connecting APIs, platforms, and services.",
        icon: "communication",
      },
      {
        number: "06",
        title: "Quality Assurance & Testing",
        description:
          "Validating functionality, performance, usability, compatibility, and security.",
        icon: "documentation",
      },
      {
        number: "07",
        title: "Deployment & Launch",
        description:
          "Configuring production environments and releasing your solution smoothly.",
        icon: "reviews",
      },
      {
        number: "08",
        title: "Maintenance & Technical Support",
        description:
          "Maintaining, monitoring, updating, and improving your software over time.",
        icon: "support",
      },
    ],
  },
};

/*
  Web Development. Copy written for this page (no Figma design yet), in line with the Web
  Development card in the Services section. Images are the UI/UX ones for now, through this
  service's own entries in lib/assets.ts, so alt text describes what those images show. Headline and
  heading lines are no wider than the UI/UX ones, so the master layout holds at every width.
*/
export const webDevelopment: ServiceDetails = {
  slug: "web-development",
  title: "Web Design & Development",
  metaDescription:
    "We design fast, responsive websites that build trust, improve user experiences, and turn visitors into valuable online business leads.",
  hero: {
    breadcrumb: "Web Design & Development",
    headline: [
      { text: "Web Design That" },
      { text: "Builds Trust" },
      { text: "", highlight: "& Drives Growth" },
    ],
    description:
      "We design fast, responsive websites that build trust, improve user experiences, and turn visitors into valuable online business leads.",
    primaryAction: { label: "Book a Free Consultation", href: "/contact" },
    secondaryAction: { label: "Explore Our Work", href: "/our-work" },
    image: {
      src: assets.webDevelopmentHero,
      width: 3840,
      height: 1616,
      alignment: "shift-right",
    },
  },
  whyChoose: {
    eyebrow: "WHY CHOOSE WAY WISE TECH",
    heading: {
      first: "Web Design & Development That Turns",
      second: "Visitors Into Customers",
    },
    description:
      "As a U.S.-based software company, Way Wise Tech creates responsive, secure websites with intuitive design, strong performance, and smart features that turn visitors into customers.",
    points: [
      "Website Strategy & Requirements Planning",
      "Creative UI/UX Design",
      "Responsive & Mobile-First Design",
      "Custom Website Development",
      "CMS & Third-Party Integrations",
      "SEO-Friendly Technical Optimization",
      "Website Performance, Security & Testing",
      "Website Launch & Ongoing Maintenance",
    ],
    image: {
      src: assets.webDevelopmentWhyChoose,
      width: 1414,
      height: 1760,
      alt: "Laptop and phone showing a design workspace, with typography, colour palette, image and flow cards floating above",
    },
  },
  whyChooseUs: {
    eyebrow: "OUR WEB DESIGN & DEVELOPMENT FEATURES",
    heading: {
      first: "Websites That Build Trust,",
      second: "Performance & Growth",
    },
    description:
      "We design and develop fast, responsive, user-focused websites that strengthen your brand, engage customers, and turn visitors into business opportunities.",
    image: {
      src: assets.webDevelopmentWhyChooseUs,
      width: 1500,
      height: 625,
      alt: "Laptop, phone and tablet showing a design project, with typography, colour and flow cards above",
    },
    reasons: [
      {
        title: ["Strategic Website Design", ""],
        description:
          "Designing user-focused websites that reflect your brand and goals.",
        icon: "palette",
        tone: "#ecd4ba",
      },
      {
        title: ["Custom Web Development", ""],
        description:
          "Building scalable, secure websites tailored to your business needs.",
        icon: "code",
        tone: "#c0d0fe",
      },
      {
        title: ["Responsive & Performance Optimization", ""],
        description:
          "Delivering fast, responsive websites across every screen size.",
        icon: "gauge",
        tone: "#fedcdd",
      },
      {
        title: ["Website Maintenance & Ongoing Support", ""],
        description:
          "Keeping your website secure, updated, and running smoothly.",
        icon: "wrench",
        tone: "#cef3e4",
      },
    ],
  },
  ourWork: {
    ...homeOurWork,
  },
  workProcess: {
    eyebrow: "OUR WEB DESIGN & DEVELOPMENT PROCESS",
    heading: {
      first: "From Website Vision to",
      accent: "Digital Success",
    },
    description:
      "Transforming your vision into engaging, high-performing websites through strategic planning, creative design, and expert development.",
    center: homeWorkProcess.center,
    steps: [
      {
        number: "01",
        title: "Discovery & Consultation",
        description: "Aligning your goals, audience, and website requirements.",
        icon: "onboarding",
      },
      {
        number: "02",
        title: "Strategy & Project Planning",
        description:
          "Defining site structure, content needs, and project milestones.",
        icon: "brief",
      },
      {
        number: "03",
        title: "Sitemap & Wireframe Development",
        description:
          "Mapping user journeys and building clear, conversion-focused wireframes.",
        icon: "roadmap",
      },
      {
        number: "04",
        title: "UI/UX Design & Prototyping",
        description:
          "Creating responsive visual designs that reflect your brand and engage users.",
        icon: "contract",
      },
      {
        number: "05",
        title: "Frontend & Backend Development",
        description:
          "Developing responsive frontends and reliable backend functionality.",
        icon: "communication",
      },
      {
        number: "06",
        title: "CMS & Third-Party Integrations",
        description:
          "Connecting your CMS, forms, analytics, and essential third-party tools.",
        icon: "documentation",
      },
      {
        number: "07",
        title: "Quality Assurance & Optimization",
        description:
          "Testing usability, accessibility, responsiveness, speed, and functionality.",
        icon: "reviews",
      },
      {
        number: "08",
        title: "Website Deployment & Support",
        description:
          "Launching your website and providing ongoing updates, monitoring, and support.",
        icon: "support",
      },
    ],
  },
};

/*
  Mobile App Development. Copy written for this page (no Figma design yet), in line with the Mobile
  App Development card in the Services section. Images are the UI/UX ones for now, through this
  service's own entries in lib/assets.ts, so alt text describes what those images show. Headline and
  heading lines are no wider than the UI/UX ones, so the master layout holds at every width.
*/
export const mobileAppDevelopment: ServiceDetails = {
  slug: "mobile-app-development",
  title: "Mobile Application Development",
  metaDescription:
    "We build fast, secure, and scalable iOS, Android, and cross-platform apps that simplify operations, engage users, and support business growth.",
  hero: {
    breadcrumb: "Mobile App Development",
    headline: [
      { text: "Custom Mobile Apps" },
      { text: "Built for Your" },
      { text: "", highlight: "Business Growth" },
    ],
    description:
      "We build fast, secure, and scalable iOS, Android, and cross-platform apps that simplify operations, engage users, and support business growth.",
    primaryAction: { label: "Book a Free Consultation", href: "/contact" },
    secondaryAction: { label: "Explore Our Work", href: "/our-work" },
    image: {
      src: assets.mobileAppHero,
      width: 3840,
      height: 1616,
    },
  },
  process: {
    eyebrow: "Road Map / Work Process",
    heading: {
      first: "Our Mobile App Development",
      accent: "Road Map / Work Process",
    },
    description:
      "From strategy to launch, we deliver mobile app solutions that fit your business goals.",
    steps: [
      {
        title: "Discovery & Strategy",
        description:
          "We understand your vision, define project goals, identify user needs, and prioritize key features for measurable success.",
      },
      {
        title: "Planning & Architecture",
        description:
          "We establish the right tools, technology, roadmap, and system architecture to ensure a smooth development journey.",
      },
      {
        title: "Design, Development & QA",
        description:
          "Transform ideas into engaging designs, build essential features, and maintain quality at every step.",
      },
      {
        title: "User Acceptance Testing (UAT)",
        description:
          "Test real-world functionality, usability, and performance to ensure everything works smoothly for your users.",
      },
      {
        title: "Launch & Ongoing Support",
        description:
          "Launch your app on the App Store and Google Play, with continuous updates, monitoring, and reliable support.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why Choose Way Wise Tech",
    heading: {
      first: "Why Choose Way Wise Tech for",
      second: "Mobile App Development?",
    },
    description:
      "Way Wise Tech develops app ideas into fast, reliable iOS and Android experiences-combining intuitive design, seamless integrations, thorough testing, launch, and ongoing support.",
    points: [
      "iOS & Android App Development",
      "Intuitive UI/UX Design",
      "Custom Features & Functionality",
      "Backend & API Integration",
      "Security & Data Protection",
      "Quality Assurance & Performance Testing",
      "App Store Deployment & Launch",
      "Ongoing Updates & Maintenance Support",
    ],
    image: {
      src: assets.mobileAppWhyChoose,
      width: 1414,
      height: 1760,
      alt: "Laptop and phone showing a design workspace, with typography, colour palette, image and flow cards floating above",
    },
  },
  whyChooseUs: {
    eyebrow: "WORK FEATURES",
    heading: {
      first: "End-to-End Our Mobile App",
      second: "Development Expertise",
    },
    description:
      "We build intuitive, scalable, and high-performance mobile applications through innovative design, custom engineering, and advanced technologies for businesses worldwide.",
    image: {
      src: assets.mobileAppWhyChooseUs,
      width: 1500,
      height: 625,
      alt: "Laptop, phone and tablet showing a design project, with typography, colour and flow cards above",
    },
    reasons: [
      {
        title: ["Mobile App UI/UX Design", ""],
        description:
          "User-focused designs for intuitive and engaging mobile experiences.",
        icon: "palette",
        tone: "#ecd4ba",
      },
      {
        title: ["Custom & Cross-Platform App Development", ""],
        description:
          "Scalable iOS and Android apps with seamless integrations.",
        icon: "smartphone",
        tone: "#c0d0fe",
      },
      {
        title: ["Startup & MVP App Development", ""],
        description:
          "Launch-ready MVPs built for faster market validation and growth.",
        icon: "rocket",
        tone: "#fedcdd",
      },
      {
        title: ["Enterprise & IoT App Development", ""],
        description:
          "Intelligent mobile solutions with cloud connectivity and IoT integration.",
        icon: "cloud",
        tone: "#cef3e4",
      },
    ],
  },
  ourWork: {
    ...homeOurWork,
  },
  workProcess: {
    eyebrow: "OUR WORK PROCESS",
    heading: {
      first: "Our Custom Mobile App Development",
      accent: "Process",
    },
    description:
      "We turn ideas into secure, scalable, and user-friendly mobile apps, guiding every stage from planning and design to launch and ongoing support.",
    center: homeWorkProcess.center,
    steps: [
      {
        number: "01",
        title: "Discovery & Strategy",
        description:
          "Understand your vision, business goals, and target audience.",
        icon: "onboarding",
      },
      {
        number: "02",
        title: "Requirements & Project Planning",
        description:
          "Define app features, project requirements, timelines, and milestones.",
        icon: "brief",
      },
      {
        number: "03",
        title: "Technical Architecture & Planning",
        description:
          "Choose the right technologies and architecture for scalable development.",
        icon: "roadmap",
      },
      {
        number: "04",
        title: "UI/UX Design & Prototyping",
        description:
          "Create intuitive interfaces and interactive prototypes for better user experiences.",
        icon: "contract",
      },
      {
        number: "05",
        title: "App Development & Integration",
        description:
          "Build essential app features and integrate APIs, databases, and systems.",
        icon: "communication",
      },
      {
        number: "06",
        title: "Quality Assurance & Testing",
        description:
          "Test functionality, security, and performance for a reliable app experience.",
        icon: "documentation",
      },
      {
        number: "07",
        title: "User Acceptance & Deployment",
        description:
          "Validate app functionality and prepare for successful store submission.",
        icon: "reviews",
      },
      {
        number: "08",
        title: "Launch & Ongoing Support",
        description:
          "Monitor performance, deliver updates, and keep your app running smoothly.",
        icon: "support",
      },
    ],
  },
};

/*
  AI, Data & Automation. Copy written for this page (no Figma design yet), in line with the AI, Data
  & Automation card in the Services section. Images are the UI/UX ones for now, through this
  service's own entries in lib/assets.ts, so alt text describes what those images show. Headline and
  heading lines are no wider than the UI/UX ones, so the master layout holds at every width.
*/
export const aiDataAutomation: ServiceDetails = {
  slug: "ai-data-automation",
  title: "AI, Data & Automation",
  metaDescription:
    "Build intelligent AI solutions that automate workflows, unlock data insights, and drive smarter business growth.",
  hero: {
    breadcrumb: "AI & ML Development",
    headline: [
      { text: "Transforming Ideas" },
      { text: "Into", highlight: "Intelligent AI" },
    ],
    description:
      "Build intelligent AI solutions that automate workflows, unlock data insights, and drive smarter business growth.",
    primaryAction: { label: "Book a Free Consultation", href: "/contact" },
    secondaryAction: { label: "Explore Our Work", href: "/our-work" },
    image: {
      src: assets.aiDataAutomationHero,
      width: 3840,
      height: 1616,
    },
  },
  whyChoose: {
    eyebrow: "WHY CHOOSE WAY WISE TECH",
    heading: {
      first: "Intelligent AI & ML Solutions Built for",
      second: "Smarter Business Growth",
    },
    description:
      "Way Wise Tech builds scalable AI and machine learning solutions that automate workflows, unlock data-driven insights, and help businesses innovate, operate smarter, and grow.",
    points: [
      "AI Strategy & Solution Development",
      "Custom Machine Learning Development",
      "Generative AI & LLM Integration",
      "Natural Language Processing (NLP)",
      "Computer Vision & Image Recognition",
      "Intelligent Automation & AI Integration",
      "AI Model Testing, Validation & Security",
      "AI Deployment, MLOps & Continuous Optimization",
    ],
    image: {
      src: assets.aiDataAutomationWhyChoose,
      width: 1414,
      height: 1760,
      alt: "Laptop and phone showing a design workspace, with typography, colour palette, image and flow cards floating above",
    },
  },
  whyChooseUs: {
    eyebrow: "OUR FEATURES",
    heading: {
      first: "Our Impressive AI & ML",
      second: "Development Services",
    },
    description:
      "We build intelligent AI and ML solutions to automate workflows, uncover insights, improve decisions, and drive business growth.",
    image: {
      src: assets.aiDataAutomationWhyChooseUs,
      width: 1500,
      height: 625,
      alt: "Laptop, phone and tablet showing a design project, with typography, colour and flow cards above",
    },
    reasons: [
      {
        title: ["Generative AI", ""],
        description: "LLMs, RAG, AI agents, intelligent applications",
        icon: "sparkles",
        tone: "#ecd4ba",
      },
      {
        title: ["Machine Learning", ""],
        description:
          "Predictive modeling, classification, forecasting, recommendations",
        icon: "brain",
        tone: "#c0d0fe",
      },
      {
        title: ["Computer Vision & NLP", ""],
        description:
          "Image recognition, document processing, speech and language understanding",
        icon: "search",
        tone: "#fedcdd",
      },
      {
        title: ["MLOps", ""],
        description:
          "Model training, evaluation, deployment, monitoring, lifecycle management",
        icon: "cloud",
        tone: "#cef3e4",
      },
    ],
  },
  ourWork: {
    ...homeOurWork,
  },
  workProcess: {
    eyebrow: "OUR AI & ML DEVELOPMENT PROCESS",
    heading: {
      first: "From Business Vision to",
      accent: "Intelligent AI Solutions",
    },
    description:
      "A collaborative, end-to-end AI journey from business discovery and data readiness to model engineering, responsible deployment, and continuous improvement.",
    center: homeWorkProcess.center,
    steps: [
      {
        number: "01",
        title: "AI Discovery & Business Consultation",
        description:
          "Align business goals, users, use cases, success metrics, and feasibility.",
        icon: "onboarding",
      },
      {
        number: "02",
        title: "Data Assessment & Engineering",
        description:
          "Assess, clean, secure, and prepare data for reliable AI development.",
        icon: "brief",
      },
      {
        number: "03",
        title: "AI Solution Architecture & Planning",
        description:
          "Design scalable AI architecture, technology choices, integrations, and roadmap.",
        icon: "roadmap",
      },
      {
        number: "04",
        title: "Project Proposal & Delivery Strategy",
        description:
          "Define scope, milestones, deliverables, budget, risks, and delivery plan.",
        icon: "contract",
      },
      {
        number: "05",
        title: "AI Model Development & Training",
        description:
          "Build, train, fine-tune, and engineer ML, deep learning, or GenAI models.",
        icon: "communication",
      },
      {
        number: "06",
        title: "AI Validation, Testing & Responsible AI",
        description:
          "Test accuracy, robustness, bias, security, explainability, and real-world fit.",
        icon: "documentation",
      },
      {
        number: "07",
        title: "AI Deployment & System Integration",
        description:
          "Integrate models, APIs, and applications; release into production securely.",
        icon: "reviews",
      },
      {
        number: "08",
        title: "Monitoring & Continuous Optimization",
        description:
          "Monitor quality, drift, cost, and uptime; retrain and improve continuously.",
        icon: "support",
      },
    ],
  },
};

/*
  Branding & Digital Growth. Copy written for this page (no Figma design yet), in line with the
  Branding & Digital Growth card in the Services section. Images are the UI/UX ones for now, through
  this service's own entries in lib/assets.ts, so alt text describes what those images show.
  Headline and heading lines are no wider than the UI/UX ones, so the master layout holds at every
  width.
*/
export const brandingDigitalGrowth: ServiceDetails = {
  slug: "branding-digital-growth",
  title: "Digital Marketing & SEO",
  metaDescription:
    "Boost online visibility, attract the right audience, and turn website traffic into customers through strategic SEO and data-driven digital marketing.",
  hero: {
    breadcrumb: "Digital Marketing & SEO",
    headline: [
      { text: "Turn Digital" },
      { text: "Visibility Into" },
      { text: "", highlight: "Business Growth" },
    ],
    description:
      "Boost online visibility, attract the right audience, and turn website traffic into customers through strategic SEO and data-driven digital marketing.",
    primaryAction: { label: "Book a Free Consultation", href: "/contact" },
    secondaryAction: { label: "Explore Our Work", href: "/our-work" },
    image: {
      src: assets.brandingDigitalGrowthHero,
      width: 3840,
      height: 1616,
      alignment: "shift-right",
    },
  },
  whyChoose: {
    eyebrow: "WHY CHOOSE WAY WISE TECH",
    heading: {
      first: "Digital Marketing & SEO Strategies That Drive",
      second: "Real Business Growth",
    },
    description:
      "Way Wise Tech combines SEO, content, and data-driven campaigns to improve online visibility, attract qualified leads, and support sustainable business growth.",
    points: [
      "SEO Strategy & Keyword Research",
      "On-Page SEO Optimization",
      "Technical SEO & Website Optimization",
      "Local SEO & Google Business Profile",
      "Content Marketing & SEO Copywriting",
      "Strategic Link Building & Online Authority",
      "Digital Advertising & Campaign Management",
      "Analytics, Reporting & Conversion Optimization",
    ],
    image: {
      src: assets.brandingDigitalGrowthWhyChoose,
      width: 1414,
      height: 1760,
      alt: "Laptop and phone showing a design workspace, with typography, colour palette, image and flow cards floating above",
    },
  },
  whyChooseUs: {
    eyebrow: "OUR FEATURES",
    heading: {
      first: "The Expertise Behind Our",
      second: "Digital Marketing & SEO Services",
    },
    description:
      "We combine smart SEO, targeted campaigns, engaging content, and data-driven insights to boost visibility, attract quality leads, and drive sustainable business growth.",
    image: {
      src: assets.brandingDigitalGrowthWhyChooseUs,
      width: 1500,
      height: 625,
      alt: "Laptop, phone and tablet showing a design project, with typography, colour and flow cards above",
    },
    reasons: [
      {
        title: ["SEO & Organic Search Growth", ""],
        description:
          "Build stronger rankings with technical SEO and targeted keywords.",
        icon: "search",
        tone: "#ecd4ba",
      },
      {
        title: ["Performance Marketing & Paid Advertising", ""],
        description:
          "Drive qualified leads through targeted, optimized paid campaigns.",
        icon: "megaphone",
        tone: "#c0d0fe",
      },
      {
        title: ["Content & Social Media Marketing", ""],
        description:
          "Build brand trust with engaging content across social channels.",
        icon: "chat-check",
        tone: "#fedcdd",
      },
      {
        title: ["Analytics & Conversion Rate Optimization", ""],
        description:
          "Use analytics to improve user journeys and increase conversions.",
        icon: "chart",
        tone: "#cef3e4",
      },
    ],
  },
  ourWork: {
    ...homeOurWork,
  },
  workProcess: {
    eyebrow: "OUR DIGITAL MARKETING & SEO PROCESS",
    heading: {
      first: "From Digital Strategy to Measurable",
      accent: "Business Growth",
    },
    description:
      "Boost your online presence with smart digital marketing that attracts customers and drives business growth.",
    center: homeWorkProcess.center,
    steps: [
      {
        number: "01",
        title: "Discovery & Consultation",
        description:
          "Understand business goals, challenges, and growth opportunities.",
        icon: "onboarding",
      },
      {
        number: "02",
        title: "Market Research & SEO Audit",
        description:
          "Analyze competitors, keywords, website health, and audience behavior.",
        icon: "brief",
      },
      {
        number: "03",
        title: "Marketing Strategy & Channel Planning",
        description:
          "Build channel strategies, campaign roadmaps, and growth targets.",
        icon: "roadmap",
      },
      {
        number: "04",
        title: "Content Strategy & Creative Development",
        description:
          "Create engaging content, visuals, messaging, and brand assets.",
        icon: "contract",
      },
      {
        number: "05",
        title: "SEO Implementation & Website Optimization",
        description:
          "Optimize technical SEO, on-page elements, and user experience.",
        icon: "communication",
      },
      {
        number: "06",
        title: "Campaign Execution & Digital Promotion",
        description: "Launch SEO, paid ads, social media, and email campaigns.",
        icon: "documentation",
      },
      {
        number: "07",
        title: "Performance Tracking & Conversion Analytics",
        description:
          "Measure traffic, rankings, engagement, leads, and conversions.",
        icon: "reviews",
      },
      {
        number: "08",
        title: "Reporting, Optimization & Continuous Growth",
        description:
          "Refine campaigns, improve ROI, and scale successful strategies.",
        icon: "support",
      },
    ],
  },
};

/*
  Cloud, API & DevOps. Copy written for this page (no Figma design yet), in line with the Cloud, API
  & DevOps card in the Services section. Images are the UI/UX ones for now, through this service's
  own entries in lib/assets.ts, so alt text describes what those images show. Headline and heading
  lines are no wider than the UI/UX ones, so the master layout holds at every width.
*/
export const cloudApiDevops: ServiceDetails = {
  slug: "cloud-api-devops",
  title: "DevOps & Automation Services",
  metaDescription:
    "Automate deployments, simplify workflows, and optimize cloud infrastructure for faster, more reliable software delivery and business growth.",
  hero: {
    breadcrumb: "DevOps & Automation",
    headline: [
      { text: "Accelerating" },
      { text: "Innovation Through" },
      { text: "", highlight: "Automation" },
    ],
    description:
      "Automate deployments, simplify workflows, and optimize cloud infrastructure for faster, more reliable software delivery and business growth.",
    primaryAction: { label: "Book a Free Consultation", href: "/contact" },
    secondaryAction: { label: "Explore Our Work", href: "/our-work" },
    image: {
      src: assets.cloudApiDevopsHero,
      width: 3840,
      height: 1616,
      alignment: "shift-right",
    },
  },
  whyChoose: {
    eyebrow: "WHY CHOOSE WAY WISE TECH",
    heading: {
      first: "Automate Smarter. Deliver Faster.",
      second: "Scale With Confidence.",
    },
    description:
      "We automate software delivery, optimizes cloud infrastructure, and strengthens DevOps workflows for faster, more reliable releases.",
    points: [
      "DevOps Strategy & Implementation",
      "CI/CD Pipeline Automation",
      "Cloud Infrastructure Management",
      "Infrastructure as Code (IaC)",
      "Containerization & Orchestration",
      "Monitoring, Logging & Performance Optimization",
      "DevSecOps & Automated Testing",
      "Ongoing DevOps Support & Optimization",
    ],
    image: {
      src: assets.cloudApiDevopsWhyChoose,
      width: 1414,
      height: 1760,
      alt: "Laptop and phone showing a design workspace, with typography, colour palette, image and flow cards floating above",
    },
  },
  whyChooseUs: {
    eyebrow: "OUR FEATURES",
    heading: {
      first: "The Expertise Behind Our",
      second: "DevOps & Automation Services",
    },
    description:
      "We automate DevOps, cloud infrastructure, security, and monitoring to accelerate releases, minimize manual work, and deliver reliable, scalable operations.",
    image: {
      src: assets.cloudApiDevopsWhyChooseUs,
      width: 1500,
      height: 625,
      alt: "Laptop, phone and tablet showing a design project, with typography, colour and flow cards above",
    },
    reasons: [
      {
        title: ["CI/CD Pipeline & Release Automation", ""],
        description:
          "Automate builds, tests, and releases for faster, safer delivery.",
        icon: "workflow",
        tone: "#ecd4ba",
      },
      {
        title: ["Cloud Infrastructure", ""],
        description:
          "Provision consistent cloud environments with reusable code.",
        icon: "cloud",
        tone: "#c0d0fe",
      },
      {
        title: ["DevSecOps & Security Automation", ""],
        description:
          "Build security checks into pipelines to reduce risk early.",
        icon: "shield",
        tone: "#fedcdd",
      },
      {
        title: ["Monitoring, Reliability & Operations", ""],
        description:
          "Track system health and resolve issues before users are affected.",
        icon: "gauge",
        tone: "#cef3e4",
      },
    ],
  },
  ourWork: {
    ...homeOurWork,
  },
  workProcess: {
    eyebrow: "OUR DEVOPS & AUTOMATION PROCESS",
    heading: {
      first: "From Development Vision to",
      accent: "Seamless Deployment",
    },
    description:
      "Transforming development workflows into secure, automated, and scalable delivery pipelines with continuous optimization.",
    center: homeWorkProcess.center,
    steps: [
      {
        number: "01",
        title: "DevOps Discovery & Consultation",
        description:
          "Assess goals, workflows, bottlenecks, and automation needs.",
        icon: "onboarding",
      },
      {
        number: "02",
        title: "Analysis & Workflow Assessment",
        description:
          "Define delivery needs, environments, and success metrics.",
        icon: "brief",
      },
      {
        number: "03",
        title: "Cloud & Infrastructure Architecture",
        description:
          "Design cloud, network, security, and infrastructure as code.",
        icon: "roadmap",
      },
      {
        number: "04",
        title: "DevOps Strategy & Toolchain Planning",
        description:
          "Select tools, standards, ownership, and delivery milestones.",
        icon: "contract",
      },
      {
        number: "05",
        title: "CI/CD Pipeline & Build Automation",
        description: "Automate source control, builds, and artifact creation.",
        icon: "communication",
      },
      {
        number: "06",
        title: "Automated Testing & DevSecOps",
        description: "Run automated tests, security scans, and policy checks.",
        icon: "documentation",
      },
      {
        number: "07",
        title: "Management & Deployment Automation",
        description: "Promote verified builds through staged deployments.",
        icon: "reviews",
      },
      {
        number: "08",
        title: "Monitoring & Continuous Improvement",
        description:
          "Monitor services, resolve incidents, and continuously improve.",
        icon: "support",
      },
    ],
  },
};

/*
  Support & Maintenance. Copy written for this page (no Figma design yet), in line with the Support &
  Maintenance card in the Services section. Images are the UI/UX ones for now, through this
  service's own entries in lib/assets.ts, so alt text describes what those images show. Headline and
  heading lines are no wider than the UI/UX ones, so the master layout holds at every width.
*/
export const supportMaintenance: ServiceDetails = {
  slug: "support-maintenance",
  title: "Support & Maintenance",
  metaDescription:
    "We keep your websites, apps, and software secure, up to date, and running smoothly with ongoing support you can count on.",
  hero: {
    breadcrumb: "Support & Maintenance",
    headline: [
      { text: "Software That" },
      { text: "Keeps", highlight: "Running" },
    ],
    description:
      "We keep your websites, apps, and software secure, up to date, and running smoothly with ongoing support you can count on.",
    image: {
      src: assets.supportMaintenanceHero,
      width: 3840,
      height: 1616,
    },
  },
  whyChoose: {
    eyebrow: "Why Choose WayWise",
    heading: { first: "Why Businesses Choose", second: "WayWise for Support" },
    description:
      "We help businesses look after the digital products they rely on. Our team fixes issues, applies updates, and keeps an eye on performance so you can focus on your work.",
    points: [
      "Bug Fixes & Troubleshooting",
      "Security Updates & Patches",
      "Performance Monitoring",
      "Regular Backups & Recovery",
      "Content & Feature Updates",
      "Clear Updates & Reporting",
    ],
    image: {
      src: assets.supportMaintenanceWhyChoose,
      width: 1414,
      height: 1760,
      alt: "Laptop and phone showing a design workspace, with typography, colour palette, image and flow cards floating above",
    },
  },
  whyChooseUs: {
    eyebrow: "Why Choose Us",
    heading: { first: "Support That", second: "Keeps You Moving" },
    description:
      "We combine responsive support with careful upkeep to keep your website and software stable, secure, and up to date.",
    image: {
      src: assets.supportMaintenanceWhyChooseUs,
      width: 1500,
      height: 625,
      alt: "Laptop, phone and tablet showing a design project, with typography, colour and flow cards above",
    },
    reasons: [
      {
        title: ["Proactive", "Maintenance"],
        description: "Regular checks that catch issues early.",
        icon: "refresh",
        tone: "#ecd4ba",
      },
      {
        title: ["Experienced", "Support Team"],
        description: "Skilled developers who know how your system works.",
        icon: "team",
        tone: "#c0d0fe",
      },
      {
        title: ["Secure &", "Up to Date"],
        description: "Updates and patches that keep your software protected.",
        icon: "shield",
        tone: "#fedcdd",
      },
      {
        title: ["Clear", "Communication"],
        description: "Simple updates on every request and change.",
        icon: "chat-check",
        tone: "#cef3e4",
      },
    ],
  },
};

/*
  Custom Blockchain Development.
*/
export const customBlockchainDevelopment: ServiceDetails = {
  slug: "custom-blockchain-development",
  title: "Custom Blockchain Development",
  metaDescription:
    "Develop secure blockchain solutions and smart contracts that improve transparency, streamline transactions, and create new digital opportunities for your business.",
  hero: {
    breadcrumb: "Custom Blockchain Development",
    headline: [
      { text: "Building Trust" },
      { text: "Through", highlight: "Blockchain" },
      { text: "", highlight: "Innovation" },
    ],
    description:
      "Develop secure blockchain solutions and smart contracts that improve transparency, streamline transactions, and create new digital opportunities for your business.",
    primaryAction: { label: "Book a Free Consultation", href: "/contact" },
    secondaryAction: { label: "Explore Our Work", href: "/our-work" },
    image: {
      src: assets.serviceDetailsHero,
      width: 3840,
      height: 1616,
      alignment: "shift-right",
    },
  },
  whyChoose: {
    eyebrow: "WHY CHOOSE WAY WISE TECH",
    heading: {
      first: "Custom Blockchain Solutions Built for a",
      second: "Decentralized Future",
    },
    description:
      "Way Wise Tech builds blockchain solutions and smart contracts that support secure transactions, transparent operations, and connected digital experiences with trust.",
    points: [
      "Blockchain Strategy & Architecture",
      "Custom Blockchain Development",
      "Smart Contract Development",
      "Decentralized Application (dApp) Development",
      "Tokenization & Digital Asset Solutions",
      "Blockchain Integration & Interoperability",
      "Smart Contract Testing & Security Audits",
      "Blockchain Deployment & Ongoing Support",
    ],
    image: {
      src: assets.serviceDetailsWhyChoose,
      width: 1414,
      height: 1760,
      alt: "Laptop and phone showing a design workspace, with typography, colour palette, image and flow cards floating above",
    },
  },
  whyChooseUs: {
    eyebrow: "OUR FEATURES",
    heading: {
      first: "The Expertise Behind Our Custom",
      second: "Blockchain Development",
    },
    description:
      "We develop secure, scalable blockchain solutions, smart contracts, and dApps to streamline operations, enhance transparency, and drive business innovation.",
    image: {
      src: assets.serviceDetailsDifference,
      width: 1500,
      height: 625,
      alt: "Laptop, phone and tablet showing a design project, with typography, colour and flow cards above",
    },
    reasons: [
      {
        title: ["Smart Contract Development", ""],
        description: "Solidity, contract architecture, testing, deployment",
        icon: "code",
        tone: "#ecd4ba",
      },
      {
        title: ["Decentralized App Development", ""],
        description: "Web3, wallet connectivity, blockchain APIs",
        icon: "blocks",
        tone: "#c0d0fe",
      },
      {
        title: ["Enterprise Blockchain", ""],
        description:
          "Private networks, token standards, blockchain integration",
        icon: "layers",
        tone: "#fedcdd",
      },
      {
        title: ["Security & Integration", ""],
        description:
          "Access control, vulnerability testing, code reviews, API connectivity",
        icon: "shield",
        tone: "#cef3e4",
      },
    ],
  },
  ourWork: {
    ...homeOurWork,
  },
  workProcess: {
    eyebrow: "OUR BLOCKCHAIN DEVELOPMENT PROCESS",
    heading: {
      first: "From Blockchain Vision to Secure",
      accent: "Decentralized Solutions",
    },
    description:
      "Transforming business ideas into secure, scalable blockchain solutions from discovery to deployment and ongoing support.",
    center: homeWorkProcess.center,
    steps: [
      {
        number: "01",
        title: "Blockchain Discovery & Consultation",
        description:
          "Understand business goals, validate use cases, and assess feasibility.",
        icon: "onboarding",
      },
      {
        number: "02",
        title: "Requirements Analysis & Platform Selection",
        description:
          "Define project requirements, network needs, scalability, and compliance.",
        icon: "brief",
      },
      {
        number: "03",
        title: "Blockchain Architecture & Network Design",
        description:
          "Design network infrastructure, consensus mechanisms, and data structures.",
        icon: "roadmap",
      },
      {
        number: "04",
        title: "Technical Planning & Project Roadmap",
        description:
          "Finalize technical specifications, milestones, and delivery strategy.",
        icon: "contract",
      },
      {
        number: "05",
        title: "Smart Contract & Blockchain Development",
        description:
          "Build smart contracts, dApps, APIs, and blockchain integrations.",
        icon: "communication",
      },
      {
        number: "06",
        title: "Security Auditing & Quality Assurance",
        description:
          "Test smart contracts, vulnerabilities, performance, and transaction reliability.",
        icon: "documentation",
      },
      {
        number: "07",
        title: "Testnet Validation & Mainnet Deployment",
        description:
          "Test network operations and launch production-ready blockchain solutions.",
        icon: "reviews",
      },
      {
        number: "08",
        title: "Monitoring, Upgrades & Support",
        description:
          "Monitor network health, optimize performance, and manage ongoing upgrades.",
        icon: "support",
      },
    ],
  },
};
