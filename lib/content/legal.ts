/*
  Content for the three legal policy pages (/privacy-policy, /terms-of-service, /cookie-policy),
  rendered via components/legal/LegalPolicyPage.tsx.
*/

export type LegalSubsection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  afterBullets?: string[];
};

export type LegalSection = {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  afterBullets?: string[];
  subsections?: LegalSubsection[];
};

export type LegalPolicyContent = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  title: string;
  description: string;
  statusNote: string;
  sidebarNote?: {
    title: string;
    text: string;
  };
  sections: LegalSection[];
};

export const privacyPolicy: LegalPolicyContent = {
  slug: "privacy-policy",
  metaTitle: "Privacy Policy | Way-Wise Tech",
  metaDescription:
    "Way Wise Tech, a US-based software company, explains how we collect, use, share, and safeguard personal information.",
  breadcrumb: "Privacy Policy",
  title: "Privacy Policy",
  description:
    "Way Wise Tech, a US-based software company, explains how we collect, use, share, and safeguard personal information.",
  statusNote:
    "Company: Way Wise Tech · Effective Date: 01 December 2026 · Last Updated: 01 December 2026",
  sidebarNote: {
    title: "Before publishing",
    text: "Confirm actual data practices, service providers, email address, and phone number before final publication.",
  },
  sections: [
    {
      id: "about-this-policy",
      number: "01",
      title: "About This Policy",
      paragraphs: [
        'At Way Wise Tech ("we," "us," or "our"), we respect your privacy and are committed to protecting your personal information.',
        "As a US-based software development and digital transformation company, we provide custom software, web and mobile applications, AI and machine learning solutions, UI/UX design, automation, and other technology services.",
        "This Privacy Policy explains how we collect, use, store, share, and protect personal information when you visit our website, contact our team, request a proposal, explore our services, or engage with our business.",
        "It also explains your privacy rights and how you can manage your personal information.",
      ],
    },
    {
      id: "information-we-collect",
      number: "02",
      title: "Information We Collect",
      paragraphs: [
        "We collect information that you voluntarily provide, information generated through your website interactions, and information received from authorized third parties.",
      ],
      subsections: [
        {
          title: "Information You May Provide",
          paragraphs: [],
          bullets: [
            "Name, email address, and phone number.",
            "Company name, job title, and business details.",
            "Project requirements, technical specifications, and inquiries.",
            "Messages, feedback, and business correspondence.",
            "Resume, portfolio, and professional information when applying for opportunities.",
          ],
        },
        {
          title: "Information Collected Automatically",
          paragraphs: [
            "When you visit our website, we may collect technical and usage information, including:",
          ],
          bullets: [
            "IP address and approximate location.",
            "Browser type, device, and operating system.",
            "Pages visited and website navigation activity.",
            "Referral sources and visit duration.",
            "Website performance and error information.",
            "Cookie identifiers and online activity data.",
          ],
          afterBullets: [
            "We collect only information reasonably necessary for the purposes described in this policy.",
          ],
        },
      ],
    },
    {
      id: "how-we-use-your-information",
      number: "03",
      title: "How We Use Your Information",
      paragraphs: [
        "We use personal information to operate our business, deliver services, communicate with visitors and clients, and improve our digital experiences.",
        "Our purposes include:",
      ],
      bullets: [
        "Service Delivery: Understand project requirements, prepare proposals, and coordinate technology solutions.",
        "Communication: Respond to inquiries, schedule consultations, and provide project updates.",
        "Website Improvement: Analyze visitor activity, improve navigation, and optimize website performance.",
        "Business Operations: Manage client relationships, partnerships, and business records.",
        "Recruitment: Review applications and communicate with prospective candidates.",
        "Security: Detects suspicious activities, prevents unauthorized access, and protects our systems.",
        "Marketing: Share relevant company updates and service information where permitted by law.",
        "Legal Compliance: Meet applicable legal obligations and protect our legitimate business interests.",
      ],
      afterBullets: [
        "We do not use personal information for purposes materially different from those described here without providing additional notice or obtaining consent when required.",
      ],
    },
    {
      id: "cookies-and-similar-technologies",
      number: "04",
      title: "Cookies and Similar Technologies",
      paragraphs: [
        "Our website may use cookies, analytics tools, pixels, and similar technologies to improve functionality, understand visitor behavior, remember preferences, and monitor website performance.",
        "These technologies may support:",
      ],
      bullets: [
        "Essential website functionality and security.",
        "User preferences and browsing settings.",
        "Website traffic and performance analytics.",
        "Marketing and advertising measurement, where applicable.",
      ],
      afterBullets: [
        "You can manage non-essential cookies through our cookie preference settings or your browser controls. Where required by law, we request consent before activating non-essential tracking technologies.",
        "For more information about cookie categories, third-party tracking, and preference management, please review our Cookie Policy (https://waywisetech.com/cookie-policy).",
      ],
    },
    {
      id: "how-we-share-your-information",
      number: "05",
      title: "How We Share Your Information",
      paragraphs: [
        "We do not disclose personal information indiscriminately. We may share relevant information with trusted parties when necessary for business operations, service delivery, or legal compliance.",
        "These parties may include:",
      ],
      bullets: [
        "Technology Providers: Website hosting, cloud infrastructure, software, and IT support providers.",
        "Business Service Providers: Email platforms, communication tools, CRM systems, and analytics providers.",
        "Clients and Authorized Partners: Individuals or organizations involved in delivering contracted projects.",
        "Professional Advisors: Legal, accounting, auditing, and business consultants.",
        "Legal Authorities: Government agencies or authorized parties when disclosure is required by law.",
      ],
      afterBullets: [
        "Our service providers are expected to handle information in accordance with applicable contractual and privacy requirements.",
        "We do not sell personal information for monetary compensation as a general business practice. If any of our advertising or tracking activities qualify as a sale or sharing under applicable privacy laws, we will provide the required disclosures and opt-out choices.",
      ],
    },
    {
      id: "international-data-processing",
      number: "06",
      title: "International Data Processing",
      paragraphs: [
        "Way Wise Tech is a US-based technology company with development operations and business collaborations that may involve individuals and service providers in other countries.",
        "Depending on the project and business requirements, personal information may be accessed, processed, or transferred internationally.",
        "When such transfers occur, we take appropriate steps to protect personal information through contractual safeguards, access controls, and reasonable technical and organizational security measures.",
        "We aim to ensure that international data processing is handled responsibly and in accordance with applicable privacy requirements.",
      ],
    },
    {
      id: "data-retention-and-security",
      number: "07",
      title: "Data Retention and Security",
      paragraphs: [],
      subsections: [
        {
          title: "Data Retention",
          paragraphs: [
            "We retain personal information only for as long as reasonably necessary to fulfill the purposes for which it was collected, maintain business relationships, meet contractual obligations, resolve disputes, and comply with applicable laws.",
            "Retention periods depend on the type of information, its purpose, and relevant legal requirements. When information is no longer required, we take reasonable steps to delete, securely dispose of, or de-identify it.",
          ],
        },
        {
          title: "Data Security",
          paragraphs: [
            "We use reasonable technical, administrative, and organizational safeguards designed to protect personal information against unauthorized access, loss, misuse, alteration, and disclosure.",
            "Our security practices may include:",
          ],
          bullets: [
            "Access controls and user authorization.",
            "Secure website and infrastructure configurations.",
            "Encryption where appropriate.",
            "Security monitoring and threat detection.",
            "Regular system maintenance and updates.",
            "Backup and recovery procedures where appropriate.",
            "Confidentiality requirements for authorized personnel.",
          ],
          afterBullets: [
            "Although we take reasonable precautions, no internet transmission or electronic storage system can be guaranteed to be completely secure.",
          ],
        },
      ],
    },
    {
      id: "your-privacy-rights-and-choices",
      number: "08",
      title: "Your Privacy Rights and Choices",
      paragraphs: [
        "Depending on your location and applicable privacy laws, you may have rights concerning your personal information.",
        "These rights may include:",
      ],
      bullets: [
        "Right to Know: Request information about the personal information we collect and how it is used or disclosed.",
        "Right to Access: Request access to eligible personal information.",
        "Right to Delete: Request deletion of personal information, subject to legal exceptions.",
        "Right to Correct: Request correction of inaccurate personal information.",
        "Right to Opt Out: Opt out of the sale or sharing of personal information where applicable.",
        "Right to Limit: Request limitations on certain uses of sensitive personal information where applicable.",
        "Right to Non-Discrimination: Exercise applicable privacy rights without unlawful discrimination.",
      ],
      subsections: [
        {
          title: "California Privacy Rights",
          paragraphs: [
            "California residents may have additional rights under the California Consumer Privacy Act (CCPA) (https://oag.ca.gov/privacy/ccpa), as amended by the California Privacy Rights Act (CPRA), where applicable.",
            "We recognize valid Global Privacy Control (GPC) opt-out preference signals where required by law.",
          ],
        },
        {
          title: "How to Exercise Your Rights",
          paragraphs: [
            "To submit a privacy request, contact us using the information in Section 10. We may request reasonable information to verify your identity or authorization before processing your request.",
            "We will review and respond to eligible requests within the timeframes established by applicable law.",
          ],
        },
      ],
    },
    {
      id: "third-party-websites-and-childrens-privacy",
      number: "09",
      title: "Third-Party Websites and Children's Privacy",
      paragraphs: [],
      subsections: [
        {
          title: "Third-Party Websites",
          paragraphs: [
            "Our website may contain links to external websites, applications, or services operated by third parties. These services have their own privacy policies and data practices.",
            "Way Wise Tech does not control independent third-party websites or their information collection practices. We encourage you to review their privacy policies before sharing personal information.",
          ],
        },
        {
          title: "Children's Privacy",
          paragraphs: [
            "Our website and general business services are not intentionally directed toward children under 13. We do not knowingly collect personal information directly from children under 13 without the required parental consent or other legal authorization.",
            "If we become aware of information collected from a child in violation of applicable law, we will take appropriate steps to address it.",
          ],
        },
      ],
    },
    {
      id: "changes-and-contact-us",
      number: "10",
      title: "Changes to This Policy & Contact Us",
      paragraphs: [],
      subsections: [
        {
          title: "Changes to This Privacy Policy",
          paragraphs: [
            "We may update this Privacy Policy to reflect changes in our business operations, technology, data practices, or applicable privacy laws.",
            'Any updates will be published on this page with a revised "Last Updated" date. Where required, we will provide additional notice or obtain consent before implementing material changes.',
            "We encourage you to review this page periodically to stay informed about our privacy practices.",
          ],
        },
        {
          title: "Contact Way Wise Tech",
          paragraphs: [
            "If you have questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please contact us.",
          ],
          bullets: [
            "Company: Way Wise Tech",
            "Office Address: 23216 Lyons Avenue Newhall, California, USA",
            "Email: info@waywisetech.com",
            "Website: https://waywisetech.com",
            "Phone: +1 (310) 528-6170",
          ],
          afterBullets: [
            'Please use the subject line "Privacy Policy Inquiry" or "Privacy Rights Request" when contacting us about privacy matters.',
          ],
        },
      ],
    },
  ],
};

export const termsOfService: LegalPolicyContent = {
  slug: "terms-of-service",
  metaTitle: "Terms of Service | Way-Wise Tech",
  metaDescription:
    'Welcome to Way Wise Tech. These Terms of Service ("Terms") explain the conditions governing your access to and use of the Way Wise Tech website, digital platforms, and services.',
  breadcrumb: "Terms of Service",
  title: "Term Of Service",
  description:
    'Welcome to Way Wise Tech. These Terms of Service ("Terms") explain the conditions governing your access to and use of the Way Wise Tech website, digital platforms, and services.',
  statusNote:
    "Effective Date: 01 December 2026 · Last Updated: 01 December 2026",
  sidebarNote: {
    title: "Before publishing",
    text: "Confirm governing law state, email address, and phone number before final publication.",
  },
  sections: [
    {
      id: "about-way-wise-tech",
      number: "01",
      title: "About Way Wise Tech",
      paragraphs: [
        "Way Wise Tech is a U.S.-based technology and software development company providing digital solutions to businesses and organizations. By accessing our website, submitting an inquiry, requesting a proposal, or using our services, you acknowledge that you have read and understood these Terms and agree to be bound by the provisions that apply to your use.",
        "If you do not agree with these Terms, please discontinue using our website and services.",
        'Way Wise Tech ("Way Wise Tech," "we," "our," or "us") provides technology and digital services, including:',
      ],
      bullets: [
        "Custom Software Development",
        "Web Design and Development",
        "Mobile Application Development",
        "Artificial Intelligence (AI) and Machine Learning (ML)",
        "UI/UX Design",
        "DevOps and Infrastructure Automation",
        "Blockchain Development",
        "Digital Marketing and Search Engine Optimization (SEO)",
        "Software Consulting, Integration, Maintenance, and Technical Support",
      ],
      afterBullets: [
        "The availability, scope, and delivery of individual services depend on the applicable proposal, statement of work, service agreement, or other written arrangement between Way Wise Tech and the client.",
      ],
    },
    {
      id: "acceptance-of-these-terms",
      number: "02",
      title: "Acceptance of These Terms",
      paragraphs: [
        "By accessing or using our website or engaging with our services, you agree to comply with these Terms and all applicable laws and regulations.",
        "You confirm that:",
      ],
      bullets: [
        "You are legally capable of entering into a binding agreement.",
        "You will provide accurate and complete information when communicating with us.",
        "You will use our website and services for lawful purposes.",
        "You have the authority to accept these Terms on behalf of any business or organization you represent.",
      ],
      afterBullets: [
        "If you are using our services on behalf of a company, you confirm that you are authorized to bind that company to the applicable agreement.",
      ],
    },
    {
      id: "website-access-and-permitted-use",
      number: "03",
      title: "Website Access and Permitted Use",
      paragraphs: [
        "Our website is intended to provide information about Way Wise Tech, our services, capabilities, and business activities.",
        "You may use our website for lawful business, informational, and communication purposes. You agree not to:",
      ],
      bullets: [
        "Use the website for fraudulent, unlawful, or misleading activities.",
        "Attempt unauthorized access to our systems, servers, or networks.",
        "Introduce malicious software, viruses, or harmful code.",
        "Interfere with website functionality, security, or availability.",
        "Copy, reproduce, distribute, or commercially exploit website content without authorization.",
        "Use automated tools to scrape, extract, or collect website content in a manner that violates applicable laws or these Terms.",
        "Misrepresent your identity or submit false information through our contact forms.",
      ],
      afterBullets: [
        "We reserve the right to restrict or suspend access when we reasonably believe that these Terms have been violated or website security is at risk.",
      ],
    },
    {
      id: "services-and-project-agreements",
      number: "04",
      title: "Services and Project Agreements",
      paragraphs: [
        "Way Wise Tech provides customized technology solutions based on each client's business requirements, technical needs, and project objectives.",
        "Before starting a project, the parties may agree in writing on relevant details, including:",
      ],
      bullets: [
        "Project scope and deliverables.",
        "Functional and technical requirements.",
        "Development milestones and timelines.",
        "Project fees and payment schedules.",
        "Client responsibilities and required resources.",
        "Revision limits and approval procedures.",
        "Intellectual property ownership and licensing.",
        "Maintenance, support, and warranty arrangements.",
      ],
      afterBullets: [
        "A proposal, statement of work (SOW), master services agreement (MSA), or other signed project document may contain additional terms.",
        "If a project agreement conflicts with these general Terms, the project agreement will control that specific project to the extent of the conflict.",
        "Any additional work, changes to project requirements, or new features outside the agreed scope may require a revised estimate, timeline, or written change approval.",
      ],
    },
    {
      id: "client-responsibilities",
      number: "05",
      title: "Client Responsibilities",
      paragraphs: [
        "Successful project delivery requires clear communication and cooperation between Way Wise Tech and the client.",
        "Clients agree to:",
      ],
      bullets: [
        "Provide accurate project information, requirements, and instructions.",
        "Supply necessary content, materials, credentials, and access permissions.",
        "Review deliverables and provide feedback within agreed timeframes.",
        "Obtain appropriate rights and permissions for materials supplied to us.",
        "Ensure that their requested use of our solutions complies with applicable laws.",
        "Maintain appropriate backups of their own data unless otherwise agreed.",
        "Make payments according to the agreed project schedule.",
      ],
      afterBullets: [
        "Delays in receiving information, approvals, content, or access from the client may affect project timelines and delivery schedules.",
        "Way Wise Tech is not responsible for delays caused by incomplete client requirements, unavailable third-party services, or circumstances outside our reasonable control.",
      ],
    },
    {
      id: "payments-fees-and-refunds",
      number: "06",
      title: "Payments, Fees, and Refunds",
      paragraphs: [
        "All service fees, payment schedules, applicable taxes, and billing arrangements will be communicated through the relevant proposal, invoice, or project agreement.",
        "Unless otherwise agreed in writing:",
      ],
      bullets: [
        "Clients must pay invoices according to the stated payment terms.",
        "Additional features or work outside the agreed scope may incur additional charges.",
        "Applicable taxes and transaction fees may be added where required.",
        "Delayed payments may affect project schedules or service availability.",
      ],
      afterBullets: [
        "Any subscription, recurring payment, or ongoing support arrangement will be governed by its applicable agreement.",
        "Refund eligibility, cancellation fees, deposits, and payment disputes will be determined by the applicable project agreement and mandatory consumer protection laws.",
        "No refund policy or payment guarantee should be assumed unless it has been expressly confirmed in writing.",
      ],
    },
    {
      id: "intellectual-property-rights",
      number: "07",
      title: "Intellectual Property Rights",
      paragraphs: [
        "Unless otherwise stated in a separate written agreement, all intellectual property rights in the Way Wise Tech website and its original content remain with Way Wise Tech or the applicable rights holders.",
        "This includes, where applicable:",
      ],
      bullets: [
        "Website text, graphics, branding, and visual elements.",
        "Logos, trademarks, and company materials.",
        "Proprietary tools, software, and reusable components.",
        "Design assets, documentation, and original materials.",
      ],
      afterBullets: [
        "Clients retain ownership of their original content, data, trademarks, and materials supplied to Way Wise Tech, subject to any rights granted to us to perform the agreed services.",
        "Ownership and licensing of custom-developed software, source code, designs, documentation, and project deliverables will be determined by the applicable project agreement, including any payment, acceptance, or transfer conditions.",
        "Third-party software, open-source components, libraries, APIs, and licensed materials remain subject to their respective license terms.",
        "You may not reproduce, modify, distribute, or commercially exploit Way Wise Tech's website content or proprietary materials without prior written authorization.",
      ],
    },
    {
      id: "confidentiality-and-data-protection",
      number: "08",
      title: "Confidentiality and Data Protection",
      paragraphs: [
        "Way Wise Tech respects the confidentiality of client information and business communications.",
        "Where we receive confidential information during a project, we will handle it in accordance with applicable contractual obligations and relevant privacy and data protection laws.",
        "Clients should avoid submitting passwords, payment card details, sensitive personal information, or confidential materials through general website contact forms unless an appropriate secure method has been provided.",
        "The collection, use, storage, and processing of personal information through our website are explained in our separate Privacy Policy.",
        "Where applicable, additional data processing agreements or contractual safeguards may be required for projects involving personal information, regulated data, or third-party service providers.",
        "Nothing in these Terms replaces any separate confidentiality agreement, data processing agreement, or other written privacy commitment.",
      ],
    },
    {
      id: "third-party-services-and-integrations",
      number: "09",
      title: "Third-Party Services and Integrations",
      paragraphs: [
        "Our services may involve third-party platforms, software, hosting providers, APIs, cloud infrastructure, payment processors, analytics tools, or other external technologies.",
        "These services may have their own terms, privacy policies, licensing requirements, availability conditions, and fees.",
        "Way Wise Tech does not own or control independent third-party platforms and cannot guarantee their continued availability, performance, security, or compatibility.",
        "Clients are responsible for reviewing and complying with applicable third-party terms when using services connected to their projects.",
        "Any third-party integrations included in a project will be subject to the scope and responsibilities established in the relevant project agreement.",
      ],
    },
    {
      id: "software-quality-security-and-service-availability",
      number: "10",
      title: "Software Quality, Security, and Service Availability",
      paragraphs: [
        "Way Wise Tech aims to deliver reliable, secure, and scalable technology solutions using appropriate development practices, testing procedures, and technical standards.",
        "However, no software, website, cloud environment, or digital system can be guaranteed to operate without interruption, vulnerabilities, errors, or compatibility issues.",
        "Unless expressly agreed in writing:",
      ],
      bullets: [
        "We do not guarantee uninterrupted or error-free website access.",
        "We do not guarantee compatibility with every device, browser, operating system, or third-party platform.",
        "We do not guarantee that all security risks can be eliminated.",
      ],
      afterBullets: [
        "Maintenance, updates, hosting, monitoring, backups, and technical support are provided only where included in the applicable service agreement.",
        "Specific service levels, response times, uptime commitments, maintenance obligations, and support arrangements must be documented separately where required.",
      ],
    },
    {
      id: "ai-automation-and-technology-limitations",
      number: "11",
      title: "AI, Automation, and Technology Limitations",
      paragraphs: [
        "Certain Way Wise Tech services may include artificial intelligence, machine learning, automation, data processing, or third-party AI technologies.",
        "AI-generated outputs and automated processes may contain inaccuracies, incomplete information, or unexpected results.",
        "Clients are responsible for reviewing and validating AI-generated content, recommendations, decisions, and automated actions before relying on them for business, legal, financial, medical, or other consequential purposes.",
        "Unless expressly agreed in writing, Way Wise Tech does not guarantee that AI solutions will produce specific business outcomes, revenue increases, cost savings, or operational results.",
        "Clients must ensure that their use of AI-powered solutions complies with applicable laws, contractual obligations, and third-party platform requirements.",
      ],
    },
    {
      id: "warranties-and-disclaimers",
      number: "12",
      title: "Warranties and Disclaimers",
      paragraphs: [
        'Our website and its general informational content are provided on an "as available" basis.',
        "To the fullest extent permitted by applicable law, Way Wise Tech disclaims warranties that are not expressly provided in a written agreement, including implied warranties of merchantability, fitness for a particular purpose, and non-infringement.",
        "Information published on our website is provided for general informational purposes and does not constitute legal, financial, tax, or other professional advice.",
        "Any project-specific warranties, correction periods, acceptance criteria, or service commitments must be expressly stated in the applicable project agreement.",
        "Nothing in these Terms excludes or limits any warranty, right, or protection that cannot legally be excluded or limited under applicable law.",
      ],
    },
    {
      id: "limitation-of-liability",
      number: "13",
      title: "Limitation of Liability",
      paragraphs: [
        "To the fullest extent permitted by applicable law, Way Wise Tech will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for loss of profits, revenue, business opportunities, anticipated savings, data, or goodwill arising from or related to the use of our website or services.",
        "Any liability cap, exclusions, and exceptions applicable to a specific project should be expressly stated in the relevant written agreement.",
        "Nothing in these Terms limits liability where such limitation is prohibited by applicable law, including liability that cannot legally be waived or restricted.",
      ],
    },
    {
      id: "indemnification",
      number: "14",
      title: "Indemnification",
      paragraphs: [
        "To the extent permitted by applicable law, you agree to indemnify and hold harmless Way Wise Tech, its officers, employees, and authorized representatives from third-party claims, liabilities, damages, and reasonable expenses arising from:",
      ],
      bullets: [
        "Your unlawful use of our website or services.",
        "Your violation of these Terms.",
        "Your infringement of another party's intellectual property or legal rights.",
        "Materials or content you provide without the necessary rights or permissions.",
        "Your violation of applicable laws or third-party agreements.",
      ],
      afterBullets: [
        "This section does not apply to the extent a claim results from conduct for which Way Wise Tech is legally responsible.",
      ],
    },
    {
      id: "suspension-and-termination",
      number: "15",
      title: "Suspension and Termination",
      paragraphs: [
        "We may suspend or restrict access to our website or services if we reasonably determine that:",
      ],
      bullets: [
        "You have materially violated these Terms.",
        "Your activities create a security risk or threaten our systems.",
        "Your use of our services is unlawful or fraudulent.",
        "You have failed to meet material payment obligations.",
        "Continued service would violate applicable laws or third-party requirements.",
      ],
      afterBullets: [
        "Where appropriate, we will provide notice and an opportunity to address the issue.",
        "Termination of a specific project or ongoing service will be governed by the applicable project agreement, including its provisions on outstanding payments, deliverables, access, data, and intellectual property.",
        "Sections that by their nature should continue after termination will remain effective, including applicable provisions concerning intellectual property, confidentiality, payment obligations, disclaimers, liability, and indemnification.",
      ],
    },
    {
      id: "copyright-and-ip-complaints",
      number: "16",
      title: "Copyright and Intellectual Property Complaints",
      paragraphs: [
        "We respect intellectual property rights and expect users of our website and services to do the same.",
        "If our website or a service we operate allows users to submit or store content, and you believe that material infringes your copyright, you may contact our designated copyright agent using the contact information published on our website.",
        "Where applicable, copyright notices and counter-notices must meet the requirements of the Digital Millennium Copyright Act (DMCA), 17 U.S.C. § 512.",
        "This section must be completed and maintained in accordance with applicable DMCA requirements if Way Wise Tech operates a service that qualifies for and seeks the relevant statutory protections.",
      ],
    },
    {
      id: "governing-law-and-dispute-resolution",
      number: "17",
      title: "Governing Law and Dispute Resolution",
      paragraphs: [
        "These Terms will be governed by the laws of the State of [Insert Applicable State], United States, without regard to its conflict-of-law principles, except where mandatory law provides otherwise.",
        "Any dispute arising from these Terms will be handled in the courts or through the dispute resolution process specified in the applicable written agreement and permitted by law.",
        "If Way Wise Tech intends to use mandatory arbitration, class-action waivers, or specific venue requirements, those provisions should be separately and carefully drafted and reviewed by qualified legal counsel before publication.",
        "Nothing in this section limits rights or remedies that cannot legally be waived.",
      ],
    },
    {
      id: "changes-to-these-terms",
      number: "18",
      title: "Changes to These Terms",
      paragraphs: [
        "Way Wise Tech may update these Terms from time to time to reflect changes in our services, business operations, technology, or legal requirements.",
        'When updates are made, we will revise the "Last Updated" date displayed at the top of this page.',
        "Changes will take effect when posted unless a different effective date is stated or applicable law requires additional notice or consent.",
        "Your continued use of our website after updated Terms become effective indicates acceptance of the revised Terms to the extent permitted by law.",
      ],
    },
    {
      id: "severability-and-entire-agreement",
      number: "19",
      title: "Severability and Entire Agreement",
      paragraphs: [
        "If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions will continue in effect to the extent permitted by law.",
        "These Terms, together with any applicable project agreement, service agreement, and incorporated policies, form the agreement governing the matters they address.",
        "A separate written agreement may establish additional or different obligations for a particular project or service.",
      ],
    },
    {
      id: "contact-information",
      number: "20",
      title: "Contact Information",
      paragraphs: [
        "If you have questions about these Terms, our website, or our technology services, please contact us:",
      ],
      bullets: [
        "Company: Way Wise Tech",
        "Office Address: 23216 Lyons Avenue Newhall, California, USA",
        "Email: info@waywisetech.com",
        "Website: https://waywisetech.com",
        "Phone: +1 (310) 528-6170",
      ],
      afterBullets: [
        "We welcome your questions and value transparent, professional relationships with our clients and partners.",
        "Way Wise Tech — Technology. Innovation. Possibility.",
      ],
    },
  ],
};

export const cookiePolicy: LegalPolicyContent = {
  slug: "cookie-policy",
  metaTitle: "Cookie Policy | Way-Wise Tech",
  metaDescription:
    "Way Wise Tech uses cookies and similar technologies to improve website performance, personalize experiences, analyze traffic, and protect user privacy.",
  breadcrumb: "Cookie Policy",
  title: "Cookie Policy – Way Wise Tech",
  description:
    "Way Wise Tech uses cookies and similar technologies to improve website performance, personalize experiences, analyze traffic, and protect user privacy.",
  statusNote:
    "Effective Date: December 01, 2026 · Company: Way Wise Tech · Website: https://waywisetech.com",
  sidebarNote: {
    title: "Before publishing",
    text: "Confirm the exact analytics, preference, and consent tools active on the production site with your technical and legal teams.",
  },
  sections: [
    {
      id: "introduction",
      number: "01",
      title: "Introduction",
      paragraphs: [
        "At Way Wise Tech, we value your privacy and are committed to providing a secure, transparent, and user-friendly digital experience. As a USA-based software development and digital transformation company, we use cookies and similar tracking technologies to improve website functionality, understand visitor interactions, enhance performance, and deliver relevant content.",
        "This Cookie Policy explains what cookies are, how we use them, what information they collect, and how you can manage your cookie preferences when visiting our website.",
        "By continuing to use our website, you acknowledge that cookies may be used in accordance with your selected preferences and applicable privacy laws. Where consent is required, we will request it before placing non-essential cookies.",
      ],
    },
    {
      id: "what-are-cookies",
      number: "02",
      title: "What Are Cookies?",
      paragraphs: [
        "Cookies are small text files stored on your computer, smartphone, tablet, or other internet-connected device when you visit a website. They help websites recognize your browser, remember certain preferences, maintain sessions, and understand how visitors interact with digital content.",
        "Cookies may contain information such as browser identifiers, session details, website preferences, and interaction data. They generally do not directly identify you by name, although some information collected through cookies may be associated with personal information.",
      ],
    },
    {
      id: "why-we-use-cookies",
      number: "03",
      title: "Why We Use Cookies",
      paragraphs: [
        "Way Wise Tech uses cookies to maintain a reliable website experience, improve digital services, and better understand visitor needs.",
        "Our purposes include:",
      ],
      bullets: [
        "Website Functionality: Enable essential website features, navigation, and secure access.",
        "Performance Optimization: Monitor website speed, responsiveness, and technical performance.",
        "User Preferences: Remember language, display settings, and other selected preferences.",
        "Analytics & Insights: Understand website traffic, visitor behavior, and content engagement.",
        "Security & Protection: Help identify suspicious activities and protect website functionality.",
        "Marketing & Advertising: Measure campaign performance and, where permitted, deliver relevant promotional content.",
      ],
    },
    {
      id: "types-of-cookies-we-use",
      number: "04",
      title: "Types of Cookies We Use",
      paragraphs: [
        "Depending on the technologies and services implemented on our website, cookies may fall into the following categories.",
      ],
      subsections: [
        {
          title: "4.1 Strictly Necessary Cookies",
          paragraphs: [
            "These cookies are essential for the website to operate correctly. They support core functionality, security, navigation, and session management.",
            "Examples:",
          ],
          bullets: [
            "Maintaining secure browsing sessions.",
            "Supporting website navigation and essential features.",
            "Preventing fraudulent or unauthorized activities.",
            "Remembering cookie consent preferences.",
          ],
          afterBullets: [
            "Can you disable them? Some browser-level restrictions are possible, but disabling essential cookies may affect website functionality.",
          ],
        },
        {
          title: "4.2 Functional Cookies",
          paragraphs: [
            "Functional cookies help remember your preferences and provide a more personalized browsing experience.",
            "Examples:",
          ],
          bullets: [
            "Remembering language preferences.",
            "Saving display and accessibility settings.",
            "Maintaining previously selected website preferences.",
            "Supporting interactive website features.",
          ],
        },
        {
          title: "4.3 Analytics and Performance Cookies",
          paragraphs: [
            "Analytics cookies help us understand how visitors interact with our website. They provide insights that support technical improvements and better user experiences.",
            "Examples:",
          ],
          bullets: [
            "Measuring website traffic and visitor engagement.",
            "Identifying frequently visited pages.",
            "Understanding navigation patterns.",
            "Monitoring loading speed and website performance.",
            "Identifying technical errors and usability issues.",
          ],
          afterBullets: [
            "We may use third-party analytics platforms to collect aggregated or pseudonymous website usage information.",
          ],
        },
        {
          title: "4.4 Advertising and Marketing Cookies",
          paragraphs: [
            "Where implemented and permitted by applicable law, marketing cookies help measure promotional campaigns and understand the effectiveness of our advertising activities.",
            "Examples:",
          ],
          bullets: [
            "Measuring advertising campaign performance.",
            "Understanding interactions with promotional content.",
            "Supporting relevant advertising.",
            "Measuring conversions from marketing campaigns.",
          ],
          afterBullets: [
            "These cookies may be provided by third-party advertising platforms. They are not essential for basic website functionality and can be controlled through available privacy settings.",
          ],
        },
      ],
    },
    {
      id: "first-party-and-third-party-cookies",
      number: "05",
      title: "First-Party and Third-Party Cookies",
      paragraphs: [
        "Cookies may be categorized according to the organization that places them on your device.",
        "First-Party Cookies: These cookies are created directly by Way Wise Tech through our website. They support essential functionality, remember preferences, and help us understand website performance.",
        "Third-Party Cookies: These cookies are placed by external service providers whose technologies or services may be integrated into our website. Depending on our actual website configuration, third-party providers may include:",
      ],
      bullets: [
        "Google Analytics – Website traffic and performance analysis.",
        "Google Tag Manager – Management of website tracking tags.",
        "Advertising Platforms – Campaign measurement and advertising performance.",
        "Embedded Media Services – Displaying externally hosted videos or other interactive content.",
        "Security and Infrastructure Providers – Website protection, traffic management, and technical reliability.",
      ],
      afterBullets: [
        "Third-party providers may process information according to their own privacy policies and applicable agreements. Their cookies and technologies are subject to their respective terms and privacy practices.",
      ],
    },
    {
      id: "session-cookies-and-persistent-cookies",
      number: "06",
      title: "Session Cookies and Persistent Cookies",
      paragraphs: [
        "We may use two types of cookies based on how long they remain on your device.",
        "Session Cookies: Session cookies are temporary and generally expire when you close your browser. They help maintain website functionality during an individual browsing session.",
        "Persistent Cookies: Persistent cookies remain on your device for a specified period or until you delete them manually. They help remember preferences, recognize returning browsers, and support analytics activities.",
        "The expiration period depends on the cookie's purpose and the configuration established by the relevant service provider.",
      ],
    },
    {
      id: "how-we-collect-and-use-cookie-information",
      number: "07",
      title: "How We Collect and Use Cookie Information",
      paragraphs: [
        "When you visit our website, certain information may be collected automatically through cookies and similar technologies.",
        "Depending on your browser, device, and cookie preferences, this information may include:",
      ],
      bullets: [
        "IP address and approximate geographic location.",
        "Browser type and version.",
        "Device type and operating system.",
        "Website pages visited and navigation activity.",
        "Visit duration and interaction patterns.",
        "Referral sources and referring website information.",
        "Cookie identifiers and session information.",
        "Website performance and technical error information.",
      ],
      afterBullets: [
        "We use this information to improve website usability, maintain security, analyze performance, understand visitor engagement, and optimize our digital services.",
        "We do not intend to use cookies to collect sensitive personal information unnecessarily.",
      ],
    },
    {
      id: "how-to-manage-your-cookie-preferences",
      number: "08",
      title: "How to Manage Your Cookie Preferences",
      paragraphs: [
        "Your privacy matters to us. Way Wise Tech aims to provide visitors with meaningful control over how cookies and similar technologies are used.",
        "You can manage your cookie preferences through the following methods:",
        "Cookie Consent Settings: Where available, our cookie preference tool allows you to accept, reject, or customize non-essential cookies according to the choices provided.",
        "Browser Settings: Most modern browsers allow you to review, block, restrict, or delete cookies through their privacy and security settings. You can generally manage cookies through:",
      ],
      bullets: [
        "Google Chrome – Settings → Privacy and Security.",
        "Mozilla Firefox – Settings → Privacy & Security.",
        "Microsoft Edge – Settings → Cookies and Site Permissions.",
        "Apple Safari – Settings → Privacy.",
      ],
      afterBullets: [
        "Deleting Existing Cookies: You can remove cookies already stored on your device through your browser settings. Please be aware that deleting cookies may reset saved preferences or require you to sign in again to certain websites.",
        "Important: Disabling certain cookies may affect website functionality, performance, or access to specific features.",
      ],
    },
    {
      id: "your-privacy-rights-and-choices",
      number: "09",
      title: "Your Privacy Rights and Choices",
      paragraphs: [
        "Way Wise Tech respects applicable privacy laws and recognizes that individuals may have rights concerning personal information collected through cookies and similar technologies.",
        "Depending on your location and applicable privacy legislation, you may have the right to:",
      ],
      bullets: [
        "Right to Know: Request information about the personal information collected and how it is used.",
        "Right to Access: Request access to certain personal information we maintain about you.",
        "Right to Delete: Request deletion of eligible personal information, subject to applicable exceptions.",
        "Right to Correct: Request correction of inaccurate personal information.",
        "Right to Opt Out: Opt out of the sale or sharing of personal information, including certain activities involving targeted advertising.",
        "Right to Limit: Request limitations on certain uses and disclosures of sensitive personal information where applicable.",
        "Right to Non-Discrimination: Exercise applicable privacy rights without unlawful discrimination.",
      ],
    },
    {
      id: "cookies-and-global-privacy-control",
      number: "10",
      title: "Cookies and Global Privacy Control (GPC)",
      paragraphs: [
        "Global Privacy Control is a browser-based privacy signal that communicates a user's preference to opt out of the sale or sharing of personal information.",
        "Where required by applicable law, Way Wise Tech will recognize and process valid GPC signals in accordance with applicable privacy requirements.",
        "Users can enable GPC through supported browsers or privacy extensions.",
        "Please note that a cookie preference banner and a legally required opt-out mechanism are not necessarily the same thing. We will provide the appropriate privacy controls where required.",
      ],
    },
    {
      id: "how-long-do-cookies-remain",
      number: "11",
      title: "How Long Do Cookies Remain on Your Device?",
      paragraphs: [
        "Cookie retention periods vary depending on their purpose, technical configuration, and the service provider responsible for placing them.",
      ],
      bullets: [
        "Session cookies generally expire when your browser session ends.",
        "Preference cookies may remain until their configured expiration date.",
        "Analytics cookies may remain for a defined period to support website performance analysis.",
        "Marketing cookies may remain according to the settings and retention practices of the relevant advertising provider.",
      ],
      afterBullets: [
        "We aim to use appropriate retention periods and avoid keeping cookie-related information longer than reasonably necessary for its intended purpose, subject to applicable legal requirements.",
      ],
    },
    {
      id: "third-party-websites-and-external-services",
      number: "12",
      title: "Third-Party Websites and External Services",
      paragraphs: [
        "Our website may contain links to third-party websites, external platforms, embedded content, or services operated by other organizations.",
        "These external websites and service providers may use their own cookies, tracking technologies, and privacy practices.",
        "Way Wise Tech does not control the cookie policies or data collection practices of independent third-party websites. We encourage visitors to review the relevant privacy and cookie policies before interacting with external services.",
      ],
    },
    {
      id: "data-security-and-privacy-protection",
      number: "13",
      title: "Data Security and Privacy Protection",
      paragraphs: [
        "Protecting website information and maintaining user privacy are important considerations in our digital operations.",
        "We implement and maintain appropriate technical and organizational safeguards designed to protect information collected through our website against unauthorized access, misuse, alteration, or disclosure.",
        "Our security practices may include:",
      ],
      bullets: [
        "Secure website configurations.",
        "Access controls and authorization mechanisms.",
        "Encryption where appropriate.",
        "Security monitoring and threat detection.",
        "Regular technical maintenance and updates.",
        "Responsible management of third-party service integrations.",
      ],
      afterBullets: [
        "However, no internet-based system or electronic data transmission can be guaranteed to be completely secure.",
      ],
    },
    {
      id: "childrens-privacy",
      number: "14",
      title: "Children's Privacy",
      paragraphs: [
        "Our website and services are not intentionally directed toward children under the age of 13.",
        "We do not knowingly use cookies or similar tracking technologies to collect personal information from children under 13 without the required parental consent or other legal authorization.",
        "If we become aware that personal information has been collected from a child in a manner that violates applicable law, we will take appropriate steps to address the situation.",
        "Parents or legal guardians who have concerns about children's information may contact us using the details provided below.",
      ],
    },
    {
      id: "changes-to-this-cookie-policy",
      number: "15",
      title: "Changes to This Cookie Policy",
      paragraphs: [
        "Way Wise Tech may update this Cookie Policy periodically to reflect changes in our website technologies, cookie practices, business operations, third-party integrations, or applicable privacy laws.",
        "When updates are made, we will revise the Effective Date displayed at the beginning of this policy. Where legally required, we will provide additional notice or obtain renewed consent for material changes.",
        "We encourage visitors to review this page periodically to remain informed about our cookie practices and privacy choices.",
      ],
    },
    {
      id: "contact-way-wise-tech",
      number: "16",
      title: "Contact Way Wise Tech",
      paragraphs: [
        "If you have questions, concerns, or requests regarding this Cookie Policy, our cookie practices, or your privacy preferences, please contact our team.",
        "We are committed to addressing privacy-related inquiries and providing clear information about how our website uses cookies and similar technologies.",
      ],
      bullets: [
        "Company: Way Wise Tech",
        "Office Address: 23216 Lyons Avenue Newhall, California, USA",
        "Email: info@waywisetech.com",
        "Website: https://waywisetech.com",
        "Phone: +1 (310) 528-6170",
      ],
    },
    {
      id: "additional-information",
      number: "17",
      title: "Additional Information",
      paragraphs: [
        "This Cookie Policy should be read together with our other privacy-related policies to understand how Way Wise Tech manages personal information across its website and digital services.",
      ],
      bullets: [
        "Privacy Policy: Explains how we collect, use, store, and protect personal information.",
        "Terms of Service: Outlines the terms and conditions governing access to and use of our website and services.",
      ],
      afterBullets: [
        "If any provision of this Cookie Policy conflicts with applicable privacy legislation, the relevant legal requirements will take precedence.",
      ],
    },
  ],
};
