import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/landing/doctor/logo.webp";
import AttorneyScrollToTop from "../attorney/AttorneyScrollToTop";

/**
 * Footer.
 *
 * Standalone: deliberately not the shared <Footer />, which has its own layout, and
 * not an import from the /attorney module — the two verticals stay physically separate.
 *
 * Structure mirrors the /attorney footer as requested; the palette is inverted to suit
 * this page's light theme.
 *
 * NOTE ON HREFS: entries marked `href: "#"` have no destination yet — the site has no
 * matching route. They are listed in the message to the user for a decision; do not
 * treat them as finished links.
 */

/** Body copy and link text. */
const bodyTypography = {
  fontFamily: "var(--font-urbanist), sans-serif",
  fontSize: "15px",
  lineHeight: "21.45px",
  letterSpacing: "0",
} as const;

/** Column headings. */
const headingTypography = {
  fontFamily: "var(--font-urbanist), sans-serif",
  fontSize: "20px",
  lineHeight: "24px",
  letterSpacing: "0",
} as const;

/**
 * Ink (#0C2F25) and accent (#007AFF) are applied as Tailwind classes rather than via
 * the typography objects above: an inline `color` would win over a hover class, so the
 * hover states would silently never fire.
 */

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

// Inline SVG paths rather than lucide's Facebook/Linkedin/Youtube components, which
// are deprecated in lucide-react (brand marks are being removed from the set). The
// shared site Footer hand-rolls its social SVGs for the same reason.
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
    <h2 className="mb-6 font-bold text-[#0C2F25]" style={headingTypography}>
      {heading}
    </h2>
    <ul className="flex flex-col gap-3.5">
      {links.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            style={bodyTypography}
            className="text-[#0C2F25] transition-colors duration-200 hover:text-[#007AFF]"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
    <Link
      href={cta.href}
      style={bodyTypography}
      className="mt-6 inline-block font-bold text-[#0C2F25] transition-colors duration-200 hover:text-[#007AFF]"
    >
      {cta.label}
    </Link>
  </div>
);

const DoctorFooter = () => {
  return (
    <footer className="bg-white">
      {/* 1420px, matching the navbar and the rest of this page. Padding on the outer
          element, cap on the inner one, so content measures its stated width at wide
          viewports rather than that width minus the gutters. */}
      <div className="w-full px-4">
        <div className="mx-auto w-full max-w-[1420px] pt-10 pb-8 lg:pt-16">
          {/* The three menu columns sit hard right: they are `auto`, so each is only as
              wide as its own longest link, while the brand column takes `1fr` and
              absorbs all the slack in between. */}
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_auto_auto_auto] lg:gap-x-14">
            <div className="max-w-146.5">
              <Link
                href="/"
                className="inline-flex shrink-0 items-center"
                aria-label="Way Wise Tech"
              >
                <Image
                  unoptimized
                  src={logo}
                  alt="Way Wise Tech"
                  // Intrinsic size is 190x40; width/height come from the static
                  // import, so only the rendered width is set here.
                  className="h-auto w-[150px] xl:w-[190px]"
                />
              </Link>

              <p className="mt-7 text-[#0C2F25]" style={bodyTypography}>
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
                      className="flex size-9 items-center justify-center rounded-md border border-[#2A2A2A] text-[#0C2F25] transition-colors duration-200 hover:border-[#007AFF] hover:text-[#007AFF]"
                    >
                      {/* currentColor so the mark follows the link's hover colour —
                          a hardcoded stroke would stay put while the border moved. */}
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
              <div className="mt-10 rounded-lg bg-[#BEDFFF] p-4">
                <p className="mb-3.5 text-[#0C2F25]" style={bodyTypography}>
                  Start a Conversation
                </p>
                <Link
                  href="/contact"
                  style={bodyTypography}
                  className="block rounded-md bg-[#007AFF] py-3 text-center font-medium !text-[14px] text-white transition-colors duration-200 hover:bg-[#0066d6]"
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
              // Label reproduced from the Figma frame, which repeats "View All
              // Services" here — flagged to the user as a probable copy slip.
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
          <div className="mt-14 flex flex-col items-center gap-6 border-t border-[#2A2A2A] pt-6 lg:flex-row lg:justify-between lg:gap-0">
            <p className="text-[#0C2F25]" style={bodyTypography}>
              &copy; 2026 Way Wise Tech. All rights reserved.
            </p>

            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    style={bodyTypography}
                    className="text-[#0C2F25] transition-colors duration-200 hover:text-[#007AFF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="text-[#0C2F25]" style={bodyTypography}>
              USA &bull; UAE &bull; Worldwide
            </p>
          </div>
        </div>
      </div>
      <AttorneyScrollToTop />
    </footer>
  );
};

export default DoctorFooter;
