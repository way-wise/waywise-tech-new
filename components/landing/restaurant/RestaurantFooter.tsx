import Image from "next/image";
import Link from "next/link";

/**
 * Footer.
 *
 * Same structure as the /doctor footer, as requested — brand column with the logo,
 * blurb, socials and a "Start a Conversation" card, then three link columns and a
 * bottom bar. Only the palette differs: dark ground with light copy here, rather than
 * that page's light theme.
 *
 * Standalone: no imports cross from the /attorney or /doctor modules, so each vertical
 * stays independently editable.
 *
 * The logo lives in `public/` rather than `src/assets/`, which is where it was supplied,
 * so it is referenced by path and needs its intrinsic size declared.
 *
 * NOTE ON HREFS: entries marked `href: "#"` have no destination yet — the site has no
 * matching route. They are listed in the message to the user for a decision; do not
 * treat them as finished links.
 */
const LOGO = "/images/restaurant/white_logo.webp";
const LOGO_WIDTH = 190;
const LOGO_HEIGHT = 40;

/** Body copy and link text. */
const bodyTypography = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
  fontSize: "16px",
  lineHeight: "26px",
  letterSpacing: "0",
} as const;

/** Column headings. */
const headingTypography = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
  fontWeight: 700,
  fontSize: "20px",
  lineHeight: "24px",
  letterSpacing: "0",
} as const;

const serviceLinks = [
  { label: "UI/UX & Product Design", href: "/services/ui-ux-product-design" },
  { label: "Custom Software Development", href: "/services/custom-software-development" },
  { label: "Web Design & Development", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "AI, Data & Automation", href: "/services/ai-data-automation" },
  { label: "Branding & Digital Growth", href: "/services/branding-digital-growth" },
  { label: "Cloud, API & DevOps", href: "/services/cloud-api-devops" },
  { label: "Support & Maintenance", href: "/services/support-maintenance" },
];

const industryLinks = [
  { label: "Healthcare & Medical", href: "/healthcare" },
  { label: "Legal & Professional Services", href: "/law-firms-and-legal" },
  { label: "Real Estate & Construction", href: "/industries" },
  { label: "Finance, Insurance & Accounting", href: "/industries" },
  { label: "Retail, E-commerce & Logistics", href: "/retail-and-ecommerce" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Our Team", href: "/about" },
  { label: "Global Delivery", href: "/about" },
  { label: "Careers", href: "/contact" },
  { label: "Insights", href: "/insights" },
  { label: "Our Work", href: "/our-work" },
];

const legalLinks = [
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

// Inline SVG paths rather than lucide's Facebook/Linkedin/Youtube components, which are
// deprecated in lucide-react (brand marks are being removed from the set). The shared
// site Footer hand-rolls its social SVGs for the same reason.
const socialPaths = {
  facebook:
    "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  github:
    "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  youtube:
    "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
} as const;

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/WayWiseTech/",
    path: socialPaths.facebook,
  },
  {
    label: "GitHub",
    href: "https://github.com/way-wise",
    path: socialPaths.github,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@WayWiseTech",
    path: socialPaths.youtube,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/waywisetech/",
    path: socialPaths.linkedin,
  },
];

const LinkColumn = ({
  heading,
  links,
  cta,
}: {
  heading: string;
  links: { label: string; href: string }[];
  cta: { label: string; href: string };
}) => (
  <div>
    {/* h2: siblings of the other footer column headings, under the page h1. */}
    <h2 className="mb-6 text-white" style={headingTypography}>
      {heading}
    </h2>
    <ul className="flex flex-col gap-3.5">
      {links.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            style={bodyTypography}
            className="text-[#EDE6E1] transition-colors duration-200 hover:text-[#E94222]"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
    <Link
      href={cta.href}
      style={headingTypography}
      className="mt-6 inline-block text-white transition-colors duration-200 hover:text-[#E94222]"
    >
      {cta.label}
    </Link>
  </div>
);

const RestaurantFooter = () => {
  return (
    <footer id="contact-us" className="scroll-mt-[110px] bg-[#16110E]">
      {/* 1320px, matching this page's content sections. Padding on the outer element,
          cap on the inner one, so content measures its stated width at wide viewports
          rather than that width minus the gutters. */}
      <div className="w-full px-4">
        <div className="mx-auto w-full max-w-[1320px] pt-10 pb-8 lg:pt-16">
          {/* The three menu columns sit hard right: they are `auto`, so each is only as
              wide as its own longest link, while the brand column takes `1fr` and
              absorbs all the slack in between. */}
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_auto_auto_auto] lg:gap-x-14">
            <div className="max-w-[560px]">
              <Link
                href="/"
                className="inline-flex shrink-0 items-center"
                aria-label="Way Wise Tech"
              >
                <Image
                  unoptimized
                  src={LOGO}
                  alt="Way Wise Tech"
                  width={LOGO_WIDTH}
                  height={LOGO_HEIGHT}
                  className="h-auto w-[150px] xl:w-[190px]"
                />
              </Link>

              <p className="mt-7 text-[#EDE6E1]" style={bodyTypography}>
                A global technology company designing and building digital
                products for ambitious businesses in the USA, UAE, and
                worldwide.
              </p>

              <ul className="mt-7 flex items-center gap-3">
                {socials.map(({ label, href, path }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex size-9 items-center justify-center rounded-md border border-white/15 text-[#EDE6E1] transition-colors duration-200 hover:border-[#E94222] hover:text-[#E94222]"
                    >
                      {/* currentColor so the mark follows the link's hover colour — a
                          hardcoded stroke would stay put while the border moved. */}
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d={path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>

              {/* "Start a Conversation" card */}
              <div className="mt-10 rounded-lg bg-[#FFE0D1] p-4">
                <p className="mb-3.5 text-[#17120F]" style={bodyTypography}>
                  Start a Conversation
                </p>
                <Link
                  href="/contact"
                  style={bodyTypography}
                  className="block rounded-md bg-[#E94222] py-3 text-center font-semibold text-white transition-colors duration-200 hover:bg-[#cf3517]"
                >
                  Get in Touch
                </Link>
              </div>
            </div>

            <LinkColumn
              heading="Services"
              links={serviceLinks}
              cta={{ label: "View All Services", href: "/services" }}
            />
            <LinkColumn
              heading="Industries"
              // Label reproduced from the Figma frame, which repeats "View All Services"
              // here — flagged to the user as a probable copy slip.
              links={industryLinks}
              cta={{ label: "View All Services", href: "/services" }}
            />
            <LinkColumn
              heading="Company"
              links={companyLinks}
              cta={{ label: "Contact Us", href: "/contact" }}
            />
          </div>

          {/* Bottom bar */}
          <div className="mt-14 flex flex-col items-center gap-6 border-t border-white/10 pt-6 lg:flex-row lg:justify-between lg:gap-0">
            <p className="text-[#EDE6E1]" style={bodyTypography}>
              &copy; 2026 Way Wise Tech. All rights reserved.
            </p>

            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    style={bodyTypography}
                    className="text-[#EDE6E1] transition-colors duration-200 hover:text-[#E94222]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="text-[#EDE6E1]" style={bodyTypography}>
              USA &bull; UAE &bull; Worldwide
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default RestaurantFooter;
