/*
  Content for the three legal policy pages (/privacy-policy, /terms-of-service, /cookie-policy),
  rendered via components/legal/LegalPolicyPage.tsx.
*/

export type LegalSection = {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalPolicyContent = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  title: string;
  description: string;
  statusNote: string;
  sidebarNote: {
    title: string;
    text: string;
  };
  sections: LegalSection[];
};

export const privacyPolicy: LegalPolicyContent = {
  slug: "privacy-policy",
  metaTitle: "Privacy Policy | Way-Wise Tech",
  metaDescription:
    "Your privacy matters. Learn how Way Wise Tech collects, uses, and protects information when you visit our website or get in touch with our team.",
  breadcrumb: "Privacy Policy",
  title: "Privacy Policy",
  description:
    "Your privacy matters. Learn how Way Wise Tech collects, uses, and protects information when you visit our website or get in touch with our team.",
  statusNote:
    "POLICY DRAFT · For review before publication · Effective date to be confirmed",
  sidebarNote: {
    title: "Before publishing",
    text: "Confirm actual data practices, service providers, contact details, and regional requirements with your legal team.",
  },
  sections: [
    {
      id: "about-this-policy",
      number: "01",
      title: "About this policy",
      paragraphs: [
        'This Privacy Policy explains how Way Wise Tech ("we", "us", or "our") handles personal information in connection with our website, enquiries, and business communications. It also describes the choices available to you.',
        "Separate agreements or privacy notices may apply when we provide services to a client or process information on a client's behalf.",
      ],
    },
    {
      id: "information-we-collect",
      number: "02",
      title: "Information we collect",
      paragraphs: [
        "Information you provide. This may include your name, email address, phone number, company, and the details you share when you submit an enquiry, request a proposal, apply for a role, or communicate with us.",
        "Information collected automatically. When you use our website, technical information may include your IP address, browser and device type, pages visited, referring website, and interactions with the site. Please do not submit sensitive personal information unless it is necessary and specifically requested.",
      ],
    },
    {
      id: "how-we-use-information",
      number: "03",
      title: "How we use information",
      paragraphs: [
        "We use personal information to respond to enquiries, discuss and deliver requested services, manage business relationships, and maintain our website. We may also use it to understand website performance, protect against misuse, meet legal obligations, and send updates where permitted.",
        "Where applicable law requires a legal basis, we rely on consent, steps needed to enter into or perform a contract, legal obligations, or legitimate interests, as appropriate to the activity.",
      ],
    },
    {
      id: "cookies-and-similar-technologies",
      number: "04",
      title: "Cookies and similar technologies",
      paragraphs: [
        "Our website may use cookies and similar technologies to support essential functionality, remember preferences, and understand how visitors use the site. Non-essential technologies should be used only with consent where required by law.",
      ],
    },
    {
      id: "when-we-share-information",
      number: "05",
      title: "When we share information",
      paragraphs: [
        "We do not sell your personal information. We may share information with trusted service providers that support our website, communications, or operations under confidentiality obligations, or when required to comply with applicable law or protect our rights.",
      ],
    },
    {
      id: "international-data-transfers",
      number: "06",
      title: "International data transfers",
      paragraphs: [
        "Way Wise Tech works with clients and teams across multiple regions, including the United States, the United Arab Emirates, and Bangladesh. Where personal information is transferred across borders, we take steps designed to protect it in accordance with applicable data protection laws.",
      ],
    },
    {
      id: "retention-and-security",
      number: "07",
      title: "Retention and security",
      paragraphs: [
        "We retain personal information only for as long as necessary to fulfil the purposes described in this policy, resolve disputes, or meet legal and accounting requirements.",
        "We use reasonable technical and organisational safeguards to protect personal information, though no system or internet transmission can be guaranteed 100% secure.",
      ],
    },
    {
      id: "your-privacy-rights-and-choices",
      number: "08",
      title: "Your privacy rights and choices",
      paragraphs: [
        "Depending on where you live, you may have rights to request access to, correction of, or deletion of your personal information, or to object to or restrict certain processing. You can also opt out of marketing communications at any time.",
      ],
    },
    {
      id: "third-party-websites-and-children",
      number: "09",
      title: "Third-party websites and children",
      paragraphs: [
        "Our website may link to external websites operated by third parties. We are not responsible for their privacy practices. Our website and services are intended for business users and are not directed to children under 16.",
      ],
    },
    {
      id: "changes-to-this-policy",
      number: "10",
      title: "Changes to this policy",
      paragraphs: [
        "We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. The updated version will be posted on this page with a revised effective date.",
      ],
    },
    {
      id: "contact-us",
      number: "11",
      title: "Contact us",
      paragraphs: [
        "If you have questions about this Privacy Policy or how we handle personal information, please reach out through our Contact Us page.",
      ],
    },
  ],
};

export const termsOfService: LegalPolicyContent = {
  slug: "terms-of-service",
  metaTitle: "Terms of Service | Way-Wise Tech",
  metaDescription:
    "Review the terms and conditions governing the use of the Way Wise Tech website, content, and service enquiries.",
  breadcrumb: "Terms of Service",
  title: "Terms of Service",
  description:
    "Review the terms and conditions governing the use of the Way Wise Tech website, content, and service enquiries.",
  statusNote:
    "POLICY DRAFT · For review before publication · Effective date to be confirmed",
  sidebarNote: {
    title: "Before publishing",
    text: "Confirm governing law, limitation of liability wording, and client contract precedence with your legal team.",
  },
  sections: [
    {
      id: "acceptance-of-terms",
      number: "01",
      title: "Acceptance of terms",
      paragraphs: [
        'By accessing or using the Way Wise Tech website ("Site"), you agree to be bound by these Terms of Service and all applicable laws. If you do not agree with these terms, please do not use the Site.',
        "Specific software development, design, or consulting engagements are governed by a separate written Master Services Agreement or Statement of Work executed between you and Way Wise Tech.",
      ],
    },
    {
      id: "use-of-the-website",
      number: "02",
      title: "Use of the website",
      paragraphs: [
        "You may use this Site for lawful business evaluation and enquiry purposes only. You agree not to misuse the Site, attempt unauthorised access to our systems, introduce malicious code, or scrape content in a way that disrupts normal operation.",
      ],
    },
    {
      id: "intellectual-property",
      number: "03",
      title: "Intellectual property",
      paragraphs: [
        "All text, graphics, logos, designs, and code on this Site are owned by or licensed to Way Wise Tech and are protected by copyright and trademark laws. You may view and print pages for internal evaluation, but may not reproduce or redistribute them commercially without our written consent.",
      ],
    },
    {
      id: "proposals-and-estimates",
      number: "04",
      title: "Proposals, pricing, and estimates",
      paragraphs: [
        "Information on this Site regarding services, timelines, or indicative pricing is provided for general guidance only and does not constitute a binding offer. Final scope, fees, and delivery schedules are confirmed only in a signed agreement.",
      ],
    },
    {
      id: "third-party-links",
      number: "05",
      title: "Third-party links and tools",
      paragraphs: [
        "This Site may reference or link to third-party websites, tools, or client projects. Way Wise Tech does not control and is not responsible for the content, availability, or practices of third-party sites.",
      ],
    },
    {
      id: "disclaimers",
      number: "06",
      title: "Disclaimers",
      paragraphs: [
        'The Site and its content are provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, or non-infringement.',
      ],
    },
    {
      id: "limitation-of-liability",
      number: "07",
      title: "Limitation of liability",
      paragraphs: [
        "To the fullest extent permitted by law, Way Wise Tech will not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Site.",
      ],
    },
    {
      id: "changes-to-terms",
      number: "08",
      title: "Changes to these terms",
      paragraphs: [
        "We may update these Terms of Service from time to time. Continued use of the Site after changes are posted constitutes acceptance of the revised terms.",
      ],
    },
    {
      id: "contact-us",
      number: "09",
      title: "Contact us",
      paragraphs: [
        "If you have any questions about these Terms of Service, please reach out through our Contact Us page.",
      ],
    },
  ],
};

export const cookiePolicy: LegalPolicyContent = {
  slug: "cookie-policy",
  metaTitle: "Cookie Policy | Way-Wise Tech",
  metaDescription:
    "Learn how Way Wise Tech uses cookies and similar technologies on our website and how you can manage your preferences.",
  breadcrumb: "Cookie Policy",
  title: "Cookie Policy",
  description:
    "Learn how Way Wise Tech uses cookies and similar technologies on our website and how you can manage your preferences.",
  statusNote:
    "POLICY DRAFT · For review before publication · Effective date to be confirmed",
  sidebarNote: {
    title: "Before publishing",
    text: "Confirm the exact analytics, preference, and consent tools active on the production site with your technical and legal teams.",
  },
  sections: [
    {
      id: "what-are-cookies",
      number: "01",
      title: "What are cookies",
      paragraphs: [
        "Cookies are small text files stored on your browser or device when you visit a website. They help websites function reliably, remember your preferences, and provide insight into how pages are used.",
      ],
    },
    {
      id: "how-we-use-cookies",
      number: "02",
      title: "How we use cookies",
      paragraphs: [
        "Way Wise Tech uses cookies and similar technologies only where needed to operate the website smoothly, keep forms and navigation secure, and understand general site performance.",
      ],
    },
    {
      id: "types-of-cookies",
      number: "03",
      title: "Types of cookies we may use",
      paragraphs: [
        "Depending on your region and consent settings, the Site may use the following categories of cookies:",
      ],
      bullets: [
        "Strictly necessary cookies — required for core site functionality, security, and navigation.",
        "Preference cookies — remember choices such as language or display settings.",
        "Analytics cookies — help us understand page traffic and improve user experience (used only with consent where required).",
      ],
    },
    {
      id: "third-party-cookies",
      number: "04",
      title: "Third-party cookies",
      paragraphs: [
        "Some embedded services or analytics providers may set their own cookies when enabled. We aim to keep third-party scripts minimal and aligned with our Privacy Policy.",
      ],
    },
    {
      id: "managing-your-preferences",
      number: "05",
      title: "Managing your cookie preferences",
      paragraphs: [
        "Most web browsers allow you to view, block, or delete cookies through browser settings. Please note that disabling strictly necessary cookies may affect how certain features of the Site behave.",
      ],
    },
    {
      id: "updates-to-this-policy",
      number: "06",
      title: "Updates to this policy",
      paragraphs: [
        "We may update this Cookie Policy as our website technologies or legal requirements evolve. Any changes will be posted on this page.",
      ],
    },
    {
      id: "contact-us",
      number: "07",
      title: "Contact us",
      paragraphs: [
        "If you have questions about our use of cookies, please contact us through our Contact Us page.",
      ],
    },
  ],
};
