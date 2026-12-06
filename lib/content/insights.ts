import { assets } from "@/lib/assets";

/**
 * The Insights (Blog List) page Hero, as written in its reference ("Hero Section (1).png", the Blog
 * List version). Button labels set by the owner (2026-11-11): "Explore Insights" has no destination
 * yet ("#"), until the Insights content section exists; "Discuss a Project" opens the Contact Us page.
 */
export const insightsHero = {
  eyebrow: "Our Blog & Insights",
  heading: { first: "Fresh Ideas, Smarter", second: "Digital Solutions" },
  description:
    "Explore the latest trends, expert tips, and useful insights on technology, design, AI, and digital growth to help your business move forward.",
  primaryAction: { label: "Explore Insights", href: "#insights-articles" },
  secondaryAction: { label: "Discuss a Project", href: "/contact" },
  image: {
    src: assets.insightsHero,
    width: 3840,
    height: 1614,
    alt: "A laptop and a phone showing a property website on a sunlit table beside a small potted plant",
  },
};

export type InsightsArticle = {
  slug: string;
  category: string;
  /** ISO date for <time>; shown as written in `dateLabel`. */
  date: string;
  dateLabel: string;
  author: string;
  readTime: string;
  title: string;
  excerpt: string;
  lead: string;
  sectionsBeforeImages: { heading: string; paragraphs: string[] }[];
  sectionsAfterImages: { heading: string; paragraphs: string[] }[];
  tags: string[];
  /** The first, latest article: its title is set larger, as in the reference. */
  featured?: boolean;
  image: { src: string; width: number; height: number; alt: string };
};

const articleImage = (src: string, alt: string) => ({ src, width: 978, height: 560, alt });

export const insightsArticleHref = (slug: string) => `/insights/${slug}`;

const author = "Way-Wise Tech Team";

/** Insights articles and their matching detail-page copy. */
export const insightsArticles: InsightsArticle[] = [
  {
    slug: "planning-a-successful-software-project",
    category: "Project Planning",
    date: "2026-07-15",
    dateLabel: "Jul 15, 2026",
    author,
    readTime: "5 min read",
    title: "From Idea to Launch: Planning a Successful Software Project",
    excerpt:
      "A practical guide to clarifying goals, setting a useful first release, and turning a business idea into a well-planned software project.",
    lead: "Plan the problem, scope, design, and delivery before building.",
    sectionsBeforeImages: [
      {
        heading: "Start with the problem and the people",
        paragraphs: [
          "Before choosing features or technology, describe the task your product should make easier. Talk with the people who do that task today, note where time or information gets lost, and agree on a few outcomes the project should improve.",
          "A clear brief gives designers, developers, and decision-makers a common point of reference. It also helps distinguish a useful feature from one that only adds complexity.",
        ],
      },
      {
        heading: "Choose a focused first release",
        paragraphs: [
          "List the capabilities the product needs to deliver its main value, then separate them from ideas that can wait. A focused first release is easier to design, build, test, and review with real users.",
          "Record assumptions, integrations, content needs, and constraints alongside the feature list. This makes scope and trade-offs visible before they affect the schedule.",
        ],
      },
    ],
    sectionsAfterImages: [
      {
        heading: "Plan the design and technical foundation",
        paragraphs: [
          "Map the main user journeys before development begins. Early wireframes and prototypes let stakeholders review the flow and language while changes are still inexpensive.",
          "Then choose an architecture and tools that fit the product's requirements, the team's skills, and its expected growth. The simplest suitable foundation is often easier to maintain than an unnecessarily complex one.",
        ],
      },
      {
        heading: "Deliver in steps and keep learning",
        paragraphs: [
          "Break the work into reviewable milestones, test important workflows as they are built, and share progress regularly. Frequent feedback helps a team resolve questions before they grow into rework.",
          "After launch, use support requests and product analytics to guide improvements. A good plan creates direction while leaving room to respond to what customers actually need.",
        ],
      },
    ],
    tags: ["Software Projects", "Product Planning", "Development"],
    featured: true,
    image: articleImage(assets.insightsArticle1, "A software professional working at a computer in a digital studio"),
  },
  {
    slug: "choosing-a-technology-stack-for-your-product",
    category: "Engineering",
    date: "2026-07-15",
    dateLabel: "Jul 15, 2026",
    author,
    readTime: "4 min read",
    title: "Choosing a Technology Stack for Your Product",
    excerpt:
      "Compare product needs, team experience, integrations, and maintenance before settling on the tools behind your next digital product.",
    lead: "Choose technology that fits your product and the team behind it.",
    sectionsBeforeImages: [
      {
        heading: "Begin with requirements, not trends",
        paragraphs: [
          "List the user-facing capabilities, data needs, integrations, performance expectations, and security requirements first. Those needs narrow the choices more reliably than a framework's popularity or a new tool's launch announcements.",
          "Separate requirements for the first release from possible future needs. This keeps the initial architecture focused while leaving clear paths for growth.",
        ],
      },
      {
        heading: "Account for the people building it",
        paragraphs: [
          "A stack is a long-term team decision. Consider the developers' experience, the availability of documentation and libraries, and how easily new team members can understand the code.",
          "A familiar, well-supported tool can reduce delivery and maintenance friction. A less familiar option may still be right when it solves a concrete product requirement.",
        ],
      },
    ],
    sectionsAfterImages: [
      {
        heading: "Check integrations and operating costs",
        paragraphs: [
          "Review the services the product must connect to, such as payments, identity, analytics, or existing business systems. Confirm that the APIs, data formats, and access controls fit the planned workflows.",
          "Include hosting, monitoring, licensing, and support in the comparison. The initial build cost is only one part of a product's total cost of ownership.",
        ],
      },
      {
        heading: "Make a decision you can revisit",
        paragraphs: [
          "Write down the key choices and why they were made. Small prototypes can answer uncertain questions before they become foundational commitments.",
          "Revisit the stack when the product's needs change, not simply because another tool is receiving attention. A measured review keeps technology in service of the product.",
        ],
      },
    ],
    tags: ["Technology", "Architecture", "Software Development"],
    image: articleImage(assets.insightsArticle2, "A developer working on a laptop in a creative workspace"),
  },
  {
    slug: "ux-principles-for-business-software",
    category: "UX/UI Design",
    date: "2026-07-15",
    dateLabel: "Jul 15, 2026",
    author,
    readTime: "4 min read",
    title: "UX Principles for Business Software People Actually Use",
    excerpt:
      "Make complex workflows easier to understand with clear language, consistent patterns, and thoughtful feedback at every step.",
    lead: "Make the most important user workflows clear and dependable.",
    sectionsBeforeImages: [
      {
        heading: "Design around real workflows",
        paragraphs: [
          "Observe how customers and staff complete the work today. Note the information they need, the decisions they make, and where hand-offs or repeated entry slow them down.",
          "Use those observations to shape user journeys and priorities. Designing for real tasks produces clearer screens than beginning with a list of features alone.",
        ],
      },
      {
        heading: "Make the interface easy to scan",
        paragraphs: [
          "Group related information, use familiar labels, and give important actions a clear visual order. Consistent spacing and reusable patterns help people understand new screens faster.",
          "Write interface text in plain language. Helpful field labels, examples, and error messages reduce uncertainty without adding more steps to the workflow.",
        ],
      },
    ],
    sectionsAfterImages: [
      {
        heading: "Keep people informed as they work",
        paragraphs: [
          "Show when an action has started, completed, or needs attention. Feedback is especially useful when a task takes time or changes important records.",
          "Give users a way to recover from mistakes. Clear undo options, confirmation for high-impact actions, and useful validation make software feel more dependable.",
        ],
      },
      {
        heading: "Test with the people who will use it",
        paragraphs: [
          "Short usability sessions can reveal unclear terminology, hidden actions, and unnecessary steps before a product is finished. Watch users attempt realistic tasks and listen for where they hesitate.",
          "Use what you learn to refine the design, then test again as the product changes. UX is an ongoing part of product quality, not a one-time visual pass.",
        ],
      },
    ],
    tags: ["User Experience", "Product Design", "Usability"],
    image: articleImage(assets.insightsArticle3, "A professional designing a digital product on a laptop"),
  },
  {
    slug: "when-to-automate-a-business-workflow",
    category: "Automation",
    date: "2026-07-15",
    dateLabel: "Jul 15, 2026",
    author,
    readTime: "4 min read",
    title: "When to Automate a Business Workflow",
    excerpt:
      "Learn how to spot repeatable tasks that are good candidates for automation—and how to improve them without losing needed human oversight.",
    lead: "Automate repeatable work after the process itself is understood.",
    sectionsBeforeImages: [
      {
        heading: "Find a stable, repeatable process",
        paragraphs: [
          "Look for work that follows known rules, happens often, and moves through clear steps. Examples may include routing a request, syncing records, sending a status update, or preparing a routine report.",
          "Talk to the people who do the work before choosing what to automate. They can identify exceptions and informal checks that are easy to miss in a process diagram.",
        ],
      },
      {
        heading: "Fix unnecessary steps first",
        paragraphs: [
          "Automating a confusing process can make its problems happen faster. Map the current workflow, remove duplicate work, and agree on what a successful outcome looks like.",
          "Start with a small, measurable workflow. A limited pilot makes it easier to identify missing information, edge cases, and the right point for human review.",
        ],
      },
    ],
    sectionsAfterImages: [
      {
        heading: "Connect systems carefully",
        paragraphs: [
          "When a workflow crosses several tools, decide which system owns each important record. Plan how updates, failures, and duplicate events should be handled before connecting services.",
          "Use access controls and logs that make automated actions traceable. Teams should be able to see what ran, what changed, and where a person needs to intervene.",
        ],
      },
      {
        heading: "Measure the result and maintain it",
        paragraphs: [
          "Track practical signals such as time spent, processing errors, and tasks that still require manual correction. Compare them with the process before automation.",
          "Review the workflow when business rules or connected systems change. Assigning an owner helps keep the automation useful and safe over time.",
        ],
      },
    ],
    tags: ["Workflow Automation", "Operations", "Integration"],
    image: articleImage(assets.insightsArticle4, "A digital product team working with software and cloud systems"),
  },
  {
    slug: "building-a-business-website-that-converts",
    category: "Web Development",
    date: "2026-07-15",
    dateLabel: "Jul 15, 2026",
    author,
    readTime: "4 min read",
    title: "Building a Business Website That Turns Visits into Leads",
    excerpt:
      "A useful business website connects clear messaging, fast pages, accessible design, and a straightforward next step for each visitor.",
    lead: "Help visitors understand your offer and take a clear next step.",
    sectionsBeforeImages: [
      {
        heading: "Make the offer clear",
        paragraphs: [
          "Explain who you help, what you provide, and why it may fit the visitor's needs. Specific service pages answer more useful questions than broad claims that could describe any business.",
          "Use headings and examples to make the page easy to scan. Put relevant proof, such as project examples or customer feedback, near the service it supports.",
        ],
      },
      {
        heading: "Guide visitors to a useful action",
        paragraphs: [
          "Choose a clear next step for each page, such as requesting a consultation, asking for a quote, or viewing a relevant case study. Keep the action visible and describe what happens after someone takes it.",
          "Ask only for information needed to respond. A shorter, accessible form is easier to complete on both phones and desktop screens.",
        ],
      },
    ],
    sectionsAfterImages: [
      {
        heading: "Build for speed and accessibility",
        paragraphs: [
          "Optimize images, limit unnecessary scripts, and keep page layouts stable while content loads. Fast pages make it easier for visitors to reach the information they came for.",
          "Use readable contrast, descriptive links, keyboard-friendly controls, and meaningful image text. Accessibility improvements often make the experience clearer for everyone.",
        ],
      },
      {
        heading: "Learn from how people use the site",
        paragraphs: [
          "Set up privacy-conscious analytics around meaningful actions, not just page views. Review search terms, form completion, and common exit points to find areas that need attention.",
          "Treat launch as the beginning of improvement. Regular content and technical reviews help the website stay accurate as services and customer needs change.",
        ],
      },
    ],
    tags: ["Web Design", "Web Development", "Digital Strategy"],
    image: articleImage(assets.insightsArticle5, "A website developer working at a computer with digital interface graphics"),
  },
  {
    slug: "what-to-include-in-your-first-mvp",
    category: "Product Strategy",
    date: "2026-07-15",
    dateLabel: "Jul 15, 2026",
    author,
    readTime: "4 min read",
    title: "What to Include in Your First MVP",
    excerpt:
      "Focus your minimum viable product on one meaningful user problem, the core workflow that solves it, and a way to learn from early use.",
    lead: "Build a focused first release that tests the product's main idea.",
    sectionsBeforeImages: [
      {
        heading: "Identify the riskiest assumption",
        paragraphs: [
          "Write down what must be true for the product to be useful: who needs it, what task they will complete, and why they would choose this solution. Rank assumptions by how little evidence you currently have.",
          "Customer interviews, workflow observation, and simple prototypes can test some questions before a full product is built.",
        ],
      },
      {
        heading: "Keep the first workflow complete",
        paragraphs: [
          "Choose the smallest set of capabilities that lets a user complete the central task from beginning to end. A complete, narrow workflow is more informative than many disconnected features.",
          "Include the essentials that make the workflow dependable: appropriate permissions, clear error handling, useful feedback, and the data the task requires.",
        ],
      },
    ],
    sectionsAfterImages: [
      {
        heading: "Define what you want to learn",
        paragraphs: [
          "Select a few indicators that reveal whether users can complete the task and whether the product fits their work. Combine quantitative signals with direct feedback so the team understands both what happened and why.",
          "Avoid adding analytics that do not answer a product question. Make sure data collection is appropriate for the product and communicated clearly to users.",
        ],
      },
      {
        heading: "Plan the next step before launch",
        paragraphs: [
          "Set a review point to decide what to improve, what to remove, and what evidence is still missing. The MVP is a learning milestone, not a promise to keep every early decision.",
          "A product team can then invest in the next release with a clearer view of user needs, technical constraints, and the work that will provide the most value.",
        ],
      },
    ],
    tags: ["MVP", "Product Development", "Startups"],
    image: articleImage(assets.insightsArticle6, "A digital product interface in a modern technology workspace"),
  },
  {
    slug: "making-third-party-integrations-work-together",
    category: "Integrations",
    date: "2026-07-15",
    dateLabel: "Jul 15, 2026",
    author,
    readTime: "4 min read",
    title: "Making Third-Party Integrations Work Together",
    excerpt:
      "Plan reliable integrations by understanding data ownership, failure handling, security, and how connected services affect everyday workflows.",
    lead: "Connect systems with reliable data flows and clear failure handling.",
    sectionsBeforeImages: [
      {
        heading: "Map the systems and the data",
        paragraphs: [
          "List the systems involved, the records that move between them, and which system is authoritative for each field. Map when updates happen and what users expect to see after each action.",
          "Confirm API limits, authentication methods, data formats, and available events before committing to a design. A short technical review can expose constraints early.",
        ],
      },
      {
        heading: "Design for delays and failures",
        paragraphs: [
          "External services can be slow or temporarily unavailable. Decide how to retry safely, prevent duplicate actions, and tell users when a request is still processing or needs attention.",
          "Keep useful logs and alerts so support teams can investigate a failed exchange without exposing sensitive information.",
        ],
      },
    ],
    sectionsAfterImages: [
      {
        heading: "Protect access and sensitive data",
        paragraphs: [
          "Use scoped credentials, store secrets securely, and limit the data each integration can access. Review how data is transferred, retained, and removed across services.",
          "Test permission changes and token expiry as part of the normal integration lifecycle. Security should be accounted for during design, not added after launch.",
        ],
      },
      {
        heading: "Monitor the workflow end to end",
        paragraphs: [
          "Test normal cases, missing data, duplicate events, and unavailable services. Monitoring should show whether the full business workflow completed—not just whether one API returned successfully.",
          "Assign ownership for updates and incident response. APIs change, so integrations need regular maintenance and a clear path for handling problems.",
        ],
      },
    ],
    tags: ["APIs", "Systems Integration", "Software Architecture"],
    image: articleImage(assets.insightsArticle7, "A developer reviewing an integrated software workflow at a desk"),
  },
  {
    slug: "security-by-design-for-digital-products",
    category: "Security",
    date: "2026-07-15",
    dateLabel: "Jul 15, 2026",
    author,
    readTime: "4 min read",
    title: "Security by Design for Growing Digital Products",
    excerpt:
      "Build security into product decisions with careful access controls, safer data handling, dependency reviews, and a plan for ongoing maintenance.",
    lead: "Build security into daily product decisions from the start.",
    sectionsBeforeImages: [
      {
        heading: "Understand the data and the risks",
        paragraphs: [
          "Identify the information the product stores or processes, who needs access, and what could go wrong if it were exposed or changed. This helps the team choose protections that fit the actual risks.",
          "Collect only the information the product needs and define how long it should be kept. Data minimization reduces unnecessary exposure and operational overhead.",
        ],
      },
      {
        heading: "Use strong identity and permissions",
        paragraphs: [
          "Require appropriate authentication and give users and services only the permissions needed for their tasks. Review administrative access and sensitive actions carefully.",
          "Keep credentials out of source code and use managed secret storage. Make access changes traceable so teams can investigate issues and remove access when it is no longer needed.",
        ],
      },
    ],
    sectionsAfterImages: [
      {
        heading: "Build security into development",
        paragraphs: [
          "Review dependencies, validate input, protect common application paths, and keep development and production environments separated. Automated checks can help catch known issues during normal work.",
          "Include security considerations in design and code reviews. Fixing issues early is usually easier than reworking a finished product.",
        ],
      },
      {
        heading: "Prepare to maintain the product",
        paragraphs: [
          "Keep software and dependencies updated, monitor relevant events, and define how the team will respond to a security report. A response plan helps people act clearly when something needs attention.",
          "Security needs change as products, teams, and integrations grow. Revisit controls and access regularly rather than treating launch as the final review.",
        ],
      },
    ],
    tags: ["Application Security", "Product Development", "Risk Management"],
    image: articleImage(assets.insightsArticle8, "A secure laptop and software development environment"),
  },
  {
    slug: "what-ongoing-software-support-should-include",
    category: "Product Support",
    date: "2026-07-15",
    dateLabel: "Jul 15, 2026",
    author,
    readTime: "4 min read",
    title: "What Ongoing Software Support Should Include",
    excerpt:
      "Reliable software support combines maintenance, monitoring, issue response, and a steady way to prioritize product improvements.",
    lead: "Keep software reliable with maintenance, monitoring, and planned improvement.",
    sectionsBeforeImages: [
      {
        heading: "Keep the product healthy",
        paragraphs: [
          "Regular maintenance includes reviewing errors, applying updates, checking dependencies, and confirming that backups and recovery processes work as intended.",
          "Monitoring helps teams notice performance changes or service interruptions. Clear alerts should point to an action, not simply create more noise.",
        ],
      },
      {
        heading: "Make issue response predictable",
        paragraphs: [
          "Agree on how users report issues, what information support needs, and how urgent problems are escalated. Set expectations for updates so customers know who is handling a request.",
          "A shared record of issues and resolutions helps the team spot recurring problems and avoid repeating investigation work.",
        ],
      },
    ],
    sectionsAfterImages: [
      {
        heading: "Prioritize improvements with evidence",
        paragraphs: [
          "Collect feedback from users and support teams, then compare it with product goals, technical health, and available capacity. This creates a practical basis for choosing the next improvements.",
          "Not every request needs to become a feature. Sometimes clearer guidance, a small workflow adjustment, or a reliability fix provides more value.",
        ],
      },
      {
        heading: "Treat support as a partnership",
        paragraphs: [
          "Good ongoing support gives a business access to people who understand its product and can explain trade-offs. Regular reviews help connect technical work to changing goals.",
          "A clear support plan defines responsibilities, communication, maintenance, and how new work is scoped. That clarity helps the product continue to serve its users over time.",
        ],
      },
    ],
    tags: ["Maintenance", "Technical Support", "Product Growth"],
    image: articleImage(assets.insightsArticle9, "A product designer using a laptop to review digital product content"),
  },
];

/** The reference's pagination: four pages with the first current. Only one page of articles exists. */
export const insightsPagination = { current: 1, total: 4 };
