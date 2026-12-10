import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/landing/plumber/footer_logo.webp";

/**
 * Footer.
 *
 * Same structure as the /restaurant footer — brand column with logo, blurb and socials,
 * then link columns and a bottom bar — with two differences from that page: there is no
 * "Start a Conversation" card, and the third column is contact details plus a CTA rather
 * than another link list.
 *
 * Standalone: no imports cross from the other verticals, so each stays independently
 * editable.
 *
 * The logo is a static import from `src/assets/`, so next/image reads its intrinsic
 * 190x40 size and no width/height is declared by hand.
 *
 * NOTE ON HREFS: entries marked `href: "#"` have no destination yet — the site has no
 * matching route. They are listed in the message to the user for a decision; do not
 * treat them as finished links.
 */

/** Body copy and link text. Figma spec: 18px / 20px, #F7F8F3. */
const bodyTypography = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
  fontSize: "18px",
  lineHeight: "20px",
  letterSpacing: "0",
} as const;

/** The brand blurb wraps to two lines, so it gets real leading rather than the 20px. */
const blurbTypography = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
  fontSize: "18px",
  lineHeight: "28px",
  letterSpacing: "0",
} as const;

// Figma spec: Plus Jakarta Sans Bold 18px / 16px, 0.3px letter-spacing, uppercase,
// #B6D500.
const headingTypography = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
  fontWeight: 700,
  fontSize: "18px",
  lineHeight: "16px",
  letterSpacing: "0.3px",
} as const;

// Figma spec: Plus Jakarta Sans SemiBold 16px / 130%, zero letter-spacing, centered,
// #101311.
const buttonTypography = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
  fontWeight: 600,
  fontSize: "16px",
  lineHeight: "130%",
  letterSpacing: "0",
} as const;

const solutionLinks = [
  { label: "Trade Websites", href: "/services" },
  { label: "Client Portals", href: "/services" },
  { label: "Project Dashboards", href: "/services" },
  { label: "CRM & Lead Tools", href: "/services" },
  { label: "Mobile Apps", href: "/services/mobile-app-development" },
  { label: "Custom Software", href: "/services/custom-software-development" },
];

const industryLinks = [
  { label: "Plumbing", href: "/home-technicians-and-repair-vendors" },
  { label: "Electrical", href: "/industries" },
  { label: "HVAC & Heating", href: "/industries" },
  { label: "Construction", href: "/industries" },
  { label: "Repair & Handyman", href: "/industries" },
  { label: "Roofing", href: "/industries" },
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
}: {
  heading: string;
  links: { label: string; href: string }[];
}) => (
  <div>
    {/* h2: siblings of the other footer column headings, under the page h1. */}
    <h2 className="mb-6 text-[#B6D500] uppercase" style={headingTypography}>
      {heading}
    </h2>
    <ul className="flex flex-col gap-4">
      {links.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            style={bodyTypography}
            className="text-[#F7F8F3] transition-colors duration-200 hover:text-[#B6D500]"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const PlumberFooter = () => {
  return (
    <footer id="contact-us" className="scroll-mt-[110px] bg-[#101311]">
      {/* 1420px, matching the navbar. Padding on the outer element, cap on the inner
          one, so content measures its stated width at wide viewports rather than that
          width minus the gutters. */}
      <div className="w-full px-4">
        <div className="mx-auto w-full max-w-[1420px] pt-10 pb-8 lg:pt-16">
          {/* The three right-hand columns are `auto`, so each is only as wide as its own
              longest entry, while the brand column takes `1fr` and absorbs the slack. */}
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto] lg:gap-x-14">
            <div className="max-w-[560px]">
              <Link
                href="/"
                className="inline-flex shrink-0 items-center"
                aria-label="Way Wise Tech"
              >
                <Image unoptimized
                  src={logo}
                  alt="Way Wise Tech"
                  className="h-auto w-[150px] xl:w-[190px]"
                />
              </Link>

              <p className="mt-7 text-[#F7F8F3]" style={blurbTypography}>
                Digital growth and operations partner for trade and construction
                businesses. From brand identity to full operations management.
              </p>

              <ul className="mt-7 flex items-center gap-3">
                {socials.map(({ label, href, path }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex size-9 items-center justify-center rounded-md border border-white/15 text-[#F7F8F3] transition-colors duration-200 hover:border-[#B6D500] hover:text-[#B6D500]"
                    >
                      {/* currentColor so the mark follows the link's hover colour — a
                          hardcoded stroke would stay put while the border moved. */}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d={path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <LinkColumn heading="Solutions" links={solutionLinks} />
            <LinkColumn heading="Industries" links={industryLinks} />

            {/* Contact column: details rather than a link list, then the CTA. */}
            <div>
              <h2
                className="mb-6 text-[#B6D500] uppercase"
                style={headingTypography}
              >
                Contact
              </h2>
              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href="mailto:firoz@waywise.pro"
                    style={bodyTypography}
                    className="text-[#F7F8F3] transition-colors duration-200 hover:text-[#B6D500]"
                  >
                    firoz@waywise.pro
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+13105286170"
                    style={bodyTypography}
                    className="text-[#F7F8F3] transition-colors duration-200 hover:text-[#B6D500]"
                  >
                    +1 310-528-6170
                  </a>
                </li>
                <li className="text-[#F7F8F3]" style={bodyTypography}>
                  California, USA
                </li>
              </ul>

              <Link
                href="/contact"
                style={buttonTypography}
                className="mt-6 inline-block rounded-md bg-[#B6D500] px-[25px] py-2.5 text-center whitespace-nowrap text-[#101311] transition-colors duration-200 hover:bg-[#a2bf00]"
              >
                Get Free Assessment
              </Link>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-14 flex flex-col items-center gap-6 border-t border-[#757575] pt-6 lg:flex-row lg:justify-between lg:gap-0">
            <p className="text-[#F7F8F3]" style={bodyTypography}>
              &copy; 2026 Way Wise Tech. All rights reserved.
            </p>

            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    style={bodyTypography}
                    className="text-[#F7F8F3] transition-colors duration-200 hover:text-[#B6D500]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="text-[#F7F8F3]" style={bodyTypography}>
              USA &bull; UAE &bull; Worldwide
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PlumberFooter;
