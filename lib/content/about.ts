import { assets } from "@/lib/assets";
import type { IndustryStatIcon } from "@/lib/content/industries";

/**
 * The About Us page Hero, as written in its reference ("Hero Section (1).png"). "Get a Free Quote"
 * has no destination yet ("#"); "Our Work" points at the existing Our Portfolio page.
 */
export const aboutHero = {
  eyebrow: "About Way Wise Tech",
  heading: {
    first: "We Build Smarter",
    second: "",
    accent: "Digital Solutions",
  },
  description:
    "As a California-based leading technology company, we develop custom software, websites, mobile applications, and AI-powered solutions that empower businesses to achieve sustainable growth.",
  primaryAction: {
    label: "Discuss Your Project",
    href: "/contact#contact-form",
  },
  secondaryAction: { label: "Explore Our Work", href: "/our-work" },
  highlights: ["Global Team", "Modern Solutions", "Real Business Impact"],
  image: {
    src: assets.aboutHero,
    width: 3840,
    height: 1614,
    alt: "Laptop and phone on a sunlit desk beside a potted plant, both showing a modern house on a property website",
  },
};

/**
 * "Our Story" on the About Us page, as written in its reference (Frame 2147239133.png). Each photo
 * card carries a location label; the first two both read "California, USA" in the reference and are
 * kept as drawn until the owner confirms them.
 */
export const aboutStory = {
  eyebrow: "Our Story",
  heading: {
    first: "Who We Are",
    second: "",
    accent: "",
  },
  paragraphs: [
    "Way Wise Tech Inc. is a California-based technology company helping businesses grow through modern technology and digital solutions. We specialize in custom software development, AI solutions, website and mobile app development, business automation, and digital growth services.",
    "With a dedicated development center in South Asia and a talented team of 50+ developers from across the region, we combine international business standards with skilled technical expertise to deliver reliable, high-quality, and cost-effective solutions to clients worldwide.",
    "Our goal is to make technology simple and useful for businesses. We help companies improve their daily operations, save time, work more efficiently, and achieve sustainable growth through smart software, AI-powered tools, and modern digital platforms.",
  ],
  locations: [
    {
      label: "California, USA",
      image: {
        src: assets.aboutStoryCalifornia,
        width: 353,
        height: 449,
        alt: "City skyline of high-rise towers at sunset across the water",
      },
    },
    {
      label: "South Asia",
      image: {
        src: assets.aboutStoryDubai,
        width: 353,
        height: 449,
        alt: "Dubai skyline with the Burj Khalifa under a blue sky",
      },
    },
  ],
  stats: [
    {
      value: "253+",
      label: "Projects Handover",
      icon: "users" as IndustryStatIcon,
    },
    {
      value: "7+",
      label: "Industries Served",
      icon: "building" as IndustryStatIcon,
    },
    {
      value: "99%",
      label: "Client Satisfaction",
      icon: "star" as IndustryStatIcon,
    },
    {
      value: "4x",
      label: "Avg. Online Growth",
      icon: "growth" as IndustryStatIcon,
    },
  ],
};

/**
 * "Leadership Messages" on the About Us page. The first person has the tall card on the left; the
 * other two the stacked cards on the right. In each badge `strong` is bold and `rest` regular.
 * Paragraph breaks, heading, and stats match the owner's supplied Slider-04 content (2026-12-06).
 */
export const aboutLeadership = {
  heading: { first: "Leadership", accent: "Messages" },
  description:
    "Building strong businesses, creating opportunities, and making a global impact",
  people: [
    {
      name: "Firoz Bari",
      badge: { strong: "CEO", rest: " (Co-Founder)" },
      quote: "A Vision Beyond Business",
      paragraphs: [
        "At Way Wise, we believe in creating opportunities that go beyond business. Our mission is to help people discover their strengths, develop new skills, and build a brighter future. We believe everyone deserves an opportunity to grow and succeed. We value talent, encourage second chances, and support individuals at every stage of their personal and professional journey.",
        "Together, we aim to create a positive environment where people can learn, grow, achieve their goals, and build a better future.",
      ],
      image: {
        src: assets.aboutChairman,
        width: 1796,
        height: 1152,
        alt: "Firoz Bari, CEO and Co-Founder, standing beside a Way-Wise Global sign",
      },
    },
    {
      name: "Seung Lee",
      badge: { strong: "CTO", rest: " (Co-Founder)" },
      quote: "Innovation with Purpose",
      paragraphs: [
        "In today's ever-changing world, we use technology and fresh ideas to create smart solutions that make a real difference.",
        "With creativity, teamwork, and strong values guiding us, we turn new opportunities into positive change and work together to build a smarter, brighter, and more sustainable future.",
      ],
      image: {
        src: assets.aboutCeo,
        width: 480,
        height: 800,
        alt: "Seung Lee, CTO and Co-Founder, seated at his desk with a laptop",
      },
    },
    {
      name: "Fiona Bari",
      badge: { strong: "CFO & Head of Design", rest: "" },
      quote: "Building a Strong Financial Future",
      paragraphs: [
        "At Way Wise, we believe strong financial management is essential for long-term growth. We focus on using resources wisely, acting with integrity, and making smart decisions that create long-lasting value.",
        "We reinvest what we earn into our people, our tools, and the results we deliver for every client.",
      ],
      image: {
        src: assets.ctaCfo,
        width: 682,
        height: 682,
        alt: "Fiona Bari, CFO and Head of Design",
      },
    },
  ],
};

/** Icons drawn in AboutPresence.tsx for the office cards. */
export type AboutOfficeIcon = "team" | "gear";

/**
 * "Our Global Presence" on the About Us page. Redesigned 2026-11-29 (owner's reference): two office
 * cards, each with an icon, the office name, its role and six operations in two columns. The
 * operations are listed column by column, as they read in the design.
 */
export const aboutPresence = {
  eyebrow: "Our Global Presence",
  heading: { first: "A Global Team", second: "Working as One" },
  description:
    "Our team works across different locations to provide reliable service, clear communication, and modern digital solutions for businesses worldwide.",
  offices: [
    {
      title: "Way Wise Tech USA",
      subtitle: "Admin & Operations",
      icon: "team" as AboutOfficeIcon,
      operations: [
        "Business Administration",
        "Client Management",
        "Offshore Team Management",
        "Sales & Marketing",
        "Legal & Compliance",
        "Finance & Operations",
      ],
      image: {
        src: assets.aboutOfficeUsa,
        width: 1008,
        height: 700,
        alt: "The Statue of Liberty in front of a waving US flag, with the New York skyline behind",
      },
    },
    {
      title: "Way Wise Tech South Asia",
      subtitle: "Production House",
      icon: "gear" as AboutOfficeIcon,
      operations: [
        "Research & Development",
        "Software Production",
        "Project Delivery Management",
        "UI/UX & Product Engineering",
        "Quality Control (QC)",
        "System Maintenance",
      ],
      // As drawn: the design shows the Dubai skyline on this card.
      image: {
        src: assets.aboutOfficeUae,
        width: 1008,
        height: 700,
        alt: "Dubai skyline at dusk with the Burj Khalifa at its centre",
      },
    },
  ],
};
