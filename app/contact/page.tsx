import type { Metadata } from "next";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { PinnedSection } from "@/components/motion/PinnedSection";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactOverview } from "@/components/contact/ContactOverview";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = {
  title: "Contact Us | Way-Wise Tech",
  description:
    "Have a project idea or need expert advice? Our team is here to help. Get in touch and let's build something amazing together.",
};

/*
  The Contact Us page, at the Navbar's "Contact" item. Sections: the Hero, the Client Logo strip,
  Client Overview, the world map ("Have a Project Idea?"), the form with the offices ("Send Us a
  Message" and "Our Offices"), then the shared FAQ and Footer, reused unchanged as on /services and
  the Details pages. Each section holds while the next rises over it, ending with the Footer.
*/
export default function ContactPage() {
  return (
    <>
      {/* The shared floating Homepage Navbar. */}
      <SiteHeader showBanner={false} variant="floating" />
      <main>
        {/*
          Hero + Client Logo strip standard: one combined section, pinned as one unit, held while
          the form section rises over both.
        */}
        <PinnedSection>
          <ContactHero />
          {/* The Homepage's 100px strip: Hero (842) + strip fill the 1920x942 frame. */}
          <ClientLogos height="compact" />
        </PinnedSection>
        {/* The form and offices section, held while Client Overview rises over it (30svh rest first). */}
        <PinnedSection limitCoverTo='[aria-labelledby="contact-overview-heading"]' hold="30svh">
          <ContactForm />
        </PinnedSection>
        {/*
          Client Overview, after the form since 2026-11-29 (owner); the "Have a Project Idea?" map
          section was removed the same day (ContactLocations kept, unused). Held while the FAQ rises
          over it, after a 30svh rest. Only one Contact page is ever mounted, so the selectors find
          the visible sections.
        */}
        <PinnedSection hold="30svh">
          <ContactOverview />
        </PinnedSection>
        {/*
          Held while the shared Footer rises over it. The shared Footer (942px at 1920) can be shorter
          than this pin on tall screens, so the pin is capped at this page's Footer, as on /services,
          /about and /faq.
        */}
        <PinnedSection limitCoverTo="main:has(#contact-form) + footer" hold="30svh">
          <Faq showAction={false} />
        </PinnedSection>
      </main>
      {/* The shared Footer (Final CTA + footer), as on the Homepage. */}
      <Footer />
    </>
  );
}
