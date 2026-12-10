import { assets } from "@/lib/assets";
import { footerIndustries } from "./industries";
import { ourWorkCategoryBySlug } from "./our-work-categories";
import { services } from "./services";

/*
  Navbar navigation, used by components/layout/SiteHeader.tsx. The dropdowns list the Footer's
  Services, Industries and Company columns with the Footer's labels. A link points at a page only
  where that page already exists on the site; every other "#" is a placeholder until real URLs are
  provided. Do not invent URLs.

  The Footer (components/layout/SiteFooter.tsx) reads its company labels from `companyLinks`, and its
  social links, legal links, intro and regions from `socialLinks`, `legalLinks` and `navBrandCard`.
  It reuses the labels only: its link destinations stay in the Footer itself (of its column links,
  only About Us and Insights have a page; the rest, and the social and legal links, are "#").
  Whether the Footer should use these real routes is a pending owner decision (R3), so
  `footerColumns` is not used by it.
*/

export type NavLink = {
  label: string;
  href: string;
  /** Shown under the label in the Navbar dropdown: the service's Services-section card text. */
  description?: string;
};

/**
 * A Navbar dropdown: one Footer column, ending in its action link. `links` are the main links;
 * `extra` are the column's remaining links, shown smaller in the dropdown's action bar. The Footer
 * order is `links` then `extra`.
 */
export type NavMenu = {
  title: string;
  links: NavLink[];
  extra?: NavLink[];
  action: NavLink;
  /** Replaces the navy brand card with a titled list of people (the Our Work menu). */
  people?: NavPeopleCard;
};

/** A person in the Our Work menu's "Our Portfolios" card: photo, name and a link to their portfolio. */
export type NavPerson = {
  name: string;
  label: string;
  href: string;
  image: { src: string; width: number; height: number; alt: string };
};

export type NavPeopleCard = { title: string; people: NavPerson[] };

export type NavItem = NavLink & {
  menu?: NavMenu;
  /** Draws the chevron on an item that has no dropdown yet ("Our Work", as in the design). */
  chevron?: boolean;
};

/**
 * Each service links to its Details page, the same `href` its Services card uses. Only the six
 * featured services carry a description, so only they become main links.
 */
const serviceLinks: NavLink[] = services.map(({ title, featured, card }) => ({
  label: title,
  href: card?.href ?? "#",
  description: featured ? card?.description : undefined,
}));

/** The six featured services are the main links; the other two are extras. */
export const servicesMenu: NavMenu = {
  title: "Services",
  links: serviceLinks.filter((link) => link.description),
  extra: serviceLinks.filter((link) => !link.description),
  action: { label: "View All Services", href: "/services" },
};

/** Each industry's landing page, by its label in `footerIndustries`. A label not listed stays "#". */
const industryHrefs: Record<string, string> = {
  "Law Firms & Legal": "/law-firms-and-legal",
  Healthcare: "/healthcare",
  "Home Technicians & Repair Vendors": "/home-technicians-and-repair-vendors",
  "Restaurants & Hospitality": "/restaurants-and-hospitality",
  "Retail & E-Commerce": "/retail-and-ecommerce",
};

export const industriesMenu: NavMenu = {
  title: "Industries",
  links: footerIndustries.map((label) => ({
    label,
    href: industryHrefs[label] ?? "#",
  })),
  // Under Industries on purpose: the reference has it wrong (approved decision).
  action: { label: "View All Industries", href: "/industries" },
};

/**
 * The Our Work dropdown: keeps the eight service labels (left column first),
 * linking to the corresponding /our-work/[slug] category details pages, beside the "Our Portfolios" card.
 * The button is "View All Works" and goes to /our-work.
 */
const ourWorkDropdownLinks = [
  { label: "Custom Software Development", slug: "custom-software-development" },
  { label: "AI & ML Development", slug: "ai-ml-development" },
  { label: "UI/UX Design", slug: "ui-ux-design" },
  { label: "Web Design & Development", slug: "web-design-development" },
  {
    label: "Custom Blockchain Development",
    slug: "custom-blockchain-development",
  },
  { label: "Digital Marketing & SEO", slug: "digital-marketing-seo" },
  { label: "Mobile App Development", slug: "mobile-app-development" },
  { label: "DevOps & Automation", slug: "devops-automation" },
];

export const ourWorkMenu: NavMenu = {
  title: "Our Work",
  links: ourWorkDropdownLinks.map(({ label, slug }) => ({
    label,
    href: ourWorkCategoryBySlug.has(slug) ? `/our-work/${slug}` : "/our-work",
  })),
  action: { label: "View All Work", href: "/our-work" },
  people: {
    title: "Our Portfolios",
    people: [
      {
        name: "Firoz B.",
        label: "View Portfolio",
        href: "https://firoz.waywisetech.com/",
        image: {
          src: assets.navPortfolioFiroz,
          width: 133,
          height: 158,
          alt: "",
        },
      },
      {
        name: "Fiona B.",
        label: "View Portfolio",
        href: "https://fiona.waywisetech.com/",
        image: { src: assets.ctaCfo, width: 682, height: 682, alt: "" },
      },
    ],
  },
};

/**
 * The Contact dropdown (owner, 2026-11-30): the two cards of the Contact page's "Send Us a Message /
 * Our Offices" section, by their anchors (`id`s on the cards in ContactForm.tsx).
 */
export const contactMenu: NavMenu = {
  title: "Contact",
  links: [
    { label: "Our Offices", href: "/contact#our-offices" },
    { label: "Send Us a Message", href: "/contact#send-message" },
  ],
  action: { label: "Contact Us", href: "/contact" },
};

/** The About Us page. The Footer looks this link up too, so the destination lives in one place. */
export const aboutUsLink: NavLink = { label: "About Us", href: "/about" };

/** The Footer's "Company" column. "Our Work" is listed here, while the Navbar also has it at the top level. */
export const companyLinks: NavLink[] = [
  aboutUsLink,
  { label: "How We Work", href: "/how-we-work" },
  // { label: "Our Team", href: "#" },
  // { label: "Global Delivery", href: "#" },
  // { label: "Careers", href: "#" },
  { label: "Insights", href: "/insights" },
  //{ label: "Our Work", href: "/our-work" },
];

/** "Our Work" is an extra here, because the Navbar also lists it at the top level. */
export const companyMenu: NavMenu = {
  title: "Company",
  links: companyLinks.filter((link) => link.label !== "Our Work"),
  extra: companyLinks.filter((link) => link.label === "Our Work"),
  action: { label: "Contact Us", href: "/contact" },
};

/** The navy card in every Navbar dropdown: the Footer's introduction and regions, word for word. */
export const navBrandCard = {
  intro:
    "A global technology company designing and building digital products for ambitious businesses in the USA, UAE, and worldwide.",
  regions: "USA • UAE • Worldwide",
};

/**
 * Navbar items, in order. An item with a menu and href "#" is one toggle button (no navigation):
 * Services works like Industries and Company, and /services is reached from its dropdown's
 * "View All Services" button.
 */
export const primaryNav: NavItem[] = [
  { label: "Company", href: "/about", menu: companyMenu },
  { label: "Services", href: "/services", menu: servicesMenu },
  { label: "Industries", href: "/industries", menu: industriesMenu },
  { label: "Our Work", href: "/our-work", menu: ourWorkMenu },
  { label: "Contact", href: "/contact", menu: contactMenu },
];

/** The Footer's three link columns, each ending in its action link (the same lists as the dropdowns). */
export const footerColumns: NavMenu[] = [
  servicesMenu,
  industriesMenu,
  companyMenu,
].map(({ extra = [], ...menu }) => ({
  ...menu,
  links: [...menu.links, ...extra],
}));

export const legalLinks: NavLink[] = [
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

/** The Footer's social buttons: the official WayWiseTech pages (owner, 2026-11-22). Icons by name. */
export type SocialIcon = "facebook" | "github" | "youtube" | "linkedin";

export const socialLinks: (NavLink & { icon: SocialIcon })[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/WayWiseTech/",
    icon: "facebook",
  },
  { label: "GitHub", href: "https://github.com/way-wise", icon: "github" },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@WayWiseTech",
    icon: "youtube",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/waywisetech/",
    icon: "linkedin",
  },
];
