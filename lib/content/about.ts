import { assets } from "@/lib/assets";
import { industryStats } from "@/lib/content/industries";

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
    first: "Way Wise Tech",
    second: "",
    accent: "Company Structure",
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
};

/**
 * "Meet The People Behind Our Vision" on the About Us page (owner's reference, 2026-11-29). The
 * first person has the tall card on the left; the other two the stacked cards on the right. In each
 * badge `strong` is bold and `rest` regular. Text as drawn (double spaces removed; a missing full
 * stop added after "long-lasting value"). Seung Lee's quote reads "CEO’s Statement" in the design,
 * although his badge says CTO; to confirm.
 */
export const aboutLeadership = {
  heading: { first: "Meet The People Behind", accent: "Our Vision" },
  description:
    "Building strong businesses, creating opportunities, and making a global impact",
  people: [
    {
      name: "Firoz Bari",
      badge: { strong: "CEO", rest: " (Co-Founder)" },
      quote: "Vision That Moves Businesses Forward.",
      text: "At Way Wise Global, we turn bold visions into successful businesses. Driven by strong values and the right people, we create lasting value, solve real market needs, and unlock new opportunities across industries, while fostering innovation, collaboration, and sustainable global growth.",
      image: {
        src: assets.aboutChairman,
        width: 3355,
        height: 4119,
        alt: "Firoz Bari, CEO and Co-Founder, standing beside a Way-Wise Global sign",
      },
    },
    {
      name: "Seung Lee",
      badge: { strong: "CTO", rest: " (Co-Founder)" },
      quote: "CEO’s Statement",
      text: "Through technology, creativity, and teamwork, we develop smart solutions that drive innovation, empower people, and create lasting opportunities. Together, we bring positive change to businesses and communities worldwide, building a brighter, more connected, and sustainable future.",
      image: {
        src: assets.aboutCeo,
        width: 480,
        height: 800,
        alt: "Seung Lee, CTO and Co-Founder, seated at his desk with a laptop",
      },
    },
    {
      name: "Fiona Bari",
      badge: { strong: "CFO & Head Of Design", rest: "" },
      quote: "Vision That Moves Businesses Forward.",
      text: "At Way Wise, we believe strong financial management is essential for long-term growth. We focus on using resources wisely, working with honesty and making smart decisions that create long-lasting value. We also believe in the potential of every individual. We value talent, support second chances, and encourage everyone to grow, achieve their goals, and build a sustainable financial future.",
      image: {
        src: assets.ctaCfo,
        width: 682,
        height: 682,
        alt: "Fiona Bari, CFO and Head of Design",
      },
    },
  ],
  stats: industryStats,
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
