/** Original design assets. */
export const assets = {
  logo: "/images/logo.svg",
  profileThumbnail: "/images/profile-thumbnail.png",
  pdfIcon: "/images/pdf-icon.svg",
  heroBackground: "/images/hero-background.png",
  heroAi: "/images/hero-ai.png",
  heroAiBackground: "/images/hero-ai-background.png", // 440x520, the AI tile's city-and-grid background without the head (owner, 2026-11-30); rounded corners in the file
  heroAiHead: "/images/hero-ai-head.png", // 259x280 cut-out of the head in hero-ai.png, transparent (owner, 2026-11-29)
  heroStrategy: "/images/hero-strategy.png",
  heroDashboard: "/images/hero-dashboard.png",
  // Homepage Mission & Vision (2026-11-16 redesign): 1500x863 RGBA, shown whole at 750x431.5 at 1920;
  // its rounded corners are in the file (transparent). A man smiling at his desk in a wood-panelled
  // office with bookshelves, a portrait, an armchair and a flag. The supplied file name says "Industry Card".
  missionVision: "/images/mission-vision/Industry%20Card.png",
  // Services cards.
  serviceUiUx: "/images/services/ui-ux.png",
  serviceCustomSoftware: "/images/services/custom-software-dev.png",
  serviceWeb: "/images/services/web-dev.png",
  serviceMobile: "/images/services/mobile-app-dev.png",
  serviceAi: "/images/services/ai-ml-development.png",
  serviceBlockchain: "/images/services/blockchain-dev.png",
  serviceDevops: "/images/services/devops-and-automation.png",
  serviceDigitalMarketing: "/images/services/digital-marketing-and-seo.png",
  serviceBranding: "/images/services/branding.png",
  // 1619x656 JPEGs with a .png name and square corners (the card's own radius rounds the top).
  serviceCloud: "/images/services/cloud%20api.png", // cloud linked to API, data and CI icons
  serviceSupport: "/images/services/maintenance.png", // gears linked to tools, monitoring, security, 24/7
  industryAttorney: "/images/industries/attorney1.png", // 457x530, rounded corners and a gold fade in the file
  industryAttorneyQr: "/images/industries/attor-qr.png", // 78x78, the bare QR code on transparent (frame and caption drawn in code)
  industryDoctorShowcase: "/images/industries/doctor1.png", // 457x530, rounded corners and a navy fade in the file
  industryDoctorQr: "/images/industries/doctor-qr.png", // 78x78, the bare QR code on transparent (frame and caption drawn in code)
  industryPlumberShowcase:
    "/images/industries/plumbers-electricians-technicians-others.png", // 457x530, rounded corners and an olive fade in the file
  industryPlumberQr: "/images/industries/plumber-qr.png", // 75x72, the bare QR code on transparent (frame and caption drawn in code)
  industryRestaurantQr: "/images/industries/restaurant-qr.png", // 72x72, the bare QR code on transparent (frame and caption drawn in code)
  industryRestaurant: "/images/industries/restaurant-and-food-brand.png", // 457x530, chef with a rust fade, rounded corners in the file (replaced 2026-11-26)
  industryRestaurantGlance: "/images/industries/restorant-food-brand-bg.png",
  industryEcommerceShowcase: "/images/industries/retail-shop-ecom-business.png", // 457x530, retail shop with a maroon fade, rounded corners in the file
  industryEcommerceGlance: "/images/industries/shop-ecommerce.png",
  industryEcommerceQr: "/images/industries/ecommerce-qr.png", // 72x72, the bare QR code on transparent (frame and caption drawn in code)
  industryRetailers: "/images/industries/retailers.png",
  industryDoctor: "/images/industries/doctor.png",
  industryPlumbers: "/images/industries/plumbers.png",
  workLaravelBackend: "/images/our-work/laravel-backend.png",
  workLandingPage: "/images/our-work/landing-page.png",
  workOnlineStore: "/images/our-work/online-store.png",
  workReactDashboard: "/images/our-work/react-dashboard.png",
  workMobileApp: "/images/our-work/mobile-app.png",
  homeWorkCard1: "/images/our-work/home-cards/card1.png",
  homeWorkCard2: "/images/our-work/home-cards/card2.png",
  homeWorkCard3: "/images/our-work/home-cards/card3.png",
  homeWorkCard4: "/images/our-work/home-cards/card4.png",
  homeWorkCard5: "/images/our-work/home-cards/card5.png",
  homeWorkCard6: "/images/our-work/home-cards/card6.png",
  homeWorkCard7: "/images/our-work/home-cards/card7.png",
  workClient1: "/images/our-work/client-1.png",
  workClient2: "/images/our-work/client-2.png",
  workClient3: "/images/our-work/client-3.png",
  workClient4: "/images/our-work/client-4.png",
  workClient5: "/images/our-work/client-5.png",
  clientValeriyaZhilko: "/images/client/Valeriya%20Zhilko.png",
  clientLupeGomez: "/images/client/Lupe%20Gomez.jpg",
  clientRogerDoumanian: "/images/client/Roger%20Doumanian,%20Esq.png",
  clientKinsella: "/images/client/Jean-Paul%20&%20Nikki%20Kinsella.jpg",
  clientMichaelFinley: "/images/client/Michael%20D.%20Finley.jpg",
  clientDavidChung: "/images/client/David%20H.%20Chung.jpg",
  clientMotazGerges: "/images/client/Motaz%20Gerges.png",
  ctaBackground: "/images/cto/final-cta-background.png",
  ctaChairman: "/images/cto/firoz-bari-2.png",
  ctaCeo: "/images/cto/seung-lee.png",
  navPortfolioFiroz: "/images/nav/firoz-portfolio.png", // Firoz Bari head-and-shoulders crop for the Our Work dropdown's portfolio card (owner, 2026-11-30)
  ctaCfo: "/images/about_us/cfo-and-hod.png",
  // /services Hero banner (owner, 2026-11-29): 1920x816, laptop and phone on a desk, empty peach wall on the left for the text.
  serviceListHero: "/images/service%20List/services-banner.png",
  serviceDetailsHero: "/images/service%20details/service%20details%20hero.png",
  serviceDetailsWhyChoose:
    "/images/service%20details/why%20business%20choose.png",
  projectRealEstate: "/images/service%20details/real%20state.png",
  projectSaasDashboard: "/images/service%20details/saas%20dashboard.png",
  projectMobileApp: "/images/service%20details/mobile%20app.png",
  projectAttorney: "/images/service%20details/Attorny.png",
  serviceDetailsDifference: "/images/service%20details/real%20difference.png",
  // Custom Software Development. TEMPORARY: these reuse the UI/UX images until the owner supplies
  // this service's own files. Replace each path with
  // /images/service%20details/custom-software-development/{hero,why-choose,why-choose-us}.png
  customSoftwareHero: "/images/service%20details/service%20details%20hero.png",
  customSoftwareWhyChoose:
    "/images/service%20details/why%20business%20choose.png",
  customSoftwareWhyChooseUs: "/images/service%20details/real%20difference.png",
  // Web Development. TEMPORARY: these reuse the UI/UX images until the owner supplies this
  // service's own files. Replace each path with
  // /images/service%20details/web-development/{hero,why-choose,why-choose-us}.png
  webDevelopmentHero: "/images/service%20details/service%20details%20hero.png",
  webDevelopmentWhyChoose:
    "/images/service%20details/why%20business%20choose.png",
  webDevelopmentWhyChooseUs: "/images/service%20details/real%20difference.png",
  // Mobile App Development. TEMPORARY: these reuse the UI/UX images until the owner supplies this
  // service's own files. Replace each path with
  // /images/service%20details/mobile-app-development/{hero,why-choose,why-choose-us}.png
  mobileAppHero: "/images/service%20details/service%20details%20hero.png",
  mobileAppWhyChoose: "/images/service%20details/why%20business%20choose.png",
  mobileAppWhyChooseUs: "/images/service%20details/real%20difference.png",
  // AI, Data & Automation. TEMPORARY: these reuse the UI/UX images until the owner supplies this
  // service's own files. Replace each path with
  // /images/service%20details/ai-data-automation/{hero,why-choose,why-choose-us}.png
  aiDataAutomationHero:
    "/images/service%20details/service%20details%20hero.png",
  aiDataAutomationWhyChoose:
    "/images/service%20details/why%20business%20choose.png",
  aiDataAutomationWhyChooseUs:
    "/images/service%20details/real%20difference.png",
  // Branding & Digital Growth. TEMPORARY: these reuse the UI/UX images until the owner supplies
  // this service's own files. Replace each path with
  // /images/service%20details/branding-digital-growth/{hero,why-choose,why-choose-us}.png
  brandingDigitalGrowthHero:
    "/images/service%20details/service%20details%20hero.png",
  brandingDigitalGrowthWhyChoose:
    "/images/service%20details/why%20business%20choose.png",
  brandingDigitalGrowthWhyChooseUs:
    "/images/service%20details/real%20difference.png",
  // Cloud, API & DevOps. TEMPORARY: these reuse the UI/UX images until the owner supplies this
  // service's own files. Replace each path with
  // /images/service%20details/cloud-api-devops/{hero,why-choose,why-choose-us}.png
  cloudApiDevopsHero: "/images/service%20details/service%20details%20hero.png",
  cloudApiDevopsWhyChoose:
    "/images/service%20details/why%20business%20choose.png",
  cloudApiDevopsWhyChooseUs: "/images/service%20details/real%20difference.png",
  // Support & Maintenance. TEMPORARY: these reuse the UI/UX images until the owner supplies this
  // service's own files. Replace each path with
  // /images/service%20details/support-maintenance/{hero,why-choose,why-choose-us}.png
  supportMaintenanceHero:
    "/images/service%20details/service%20details%20hero.png",
  supportMaintenanceWhyChoose:
    "/images/service%20details/why%20business%20choose.png",
  supportMaintenanceWhyChooseUs:
    "/images/service%20details/real%20difference.png",
  // Industries page Hero. The four photos keep their export names; each file shows the scene noted.
  industryHeroBackground: "/images/industry%20page/Industry%20Hero%20Image.png",
  industryHeroLaundry: "/images/industry%20page/Rectangle%2099.png", // appliance repair, 600x1134
  industryHeroLaw: "/images/industry%20page/Rectangle%20100.png", // law, 600x352
  industryHeroRestaurant: "/images/industry%20page/Rectangle%20101.png", // restaurant, 600x352
  industryHeroDental: "/images/industry%20page/Rectangle%20102.png", // dentist, 600x352
  // Industries page "Industries at a Glance" cards.
  industryLawFirm: "/images/industry%20page/Law%20firm.png", // 918x500
  industryHealthcare: "/images/industry%20page/Health%20care.png", // 918x500
  industryRealEstate: "/images/industry%20page/Real%20State.png", // 918x500, modern house
  industryConstruction: "/images/industry%20page/construction.png", // 1376x768 JPEG, construction site
  // Industries page "A Trusted Partner Across Industries": the team banner (owner, 2026-11-29), 1560x412, rounded corners in the file.
  industryTrustedPartner: "/images/industry%20page/trusted-partner-team.png",
  // Industries page "Industry Solutions" cards. Each about 1320x560, 2x its 660x280 frame.
  industrySolutionWeb: "/images/industry%20page/web%20design%20.png",
  industrySolutionMobile: "/images/industry%20page/mobile%20app.png",
  industrySolutionSoftware:
    "/images/industry%20page/custom%20software%20development.png",
  industrySolutionDesign: "/images/industry%20page/ui%20ux%20.png",
  // Our Portfolio testimonial portrait (Amy Marie), 600x674 (2x its 300x337 frame at 1920), with
  // rounded corners (52px) in the file. Renamed by the owner from "Frame 2147238128.png" (same file).
  portfolioTestimonialAmy: "/images/our%20portfolio/Amy.png",
  // Further Our Portfolio testimonial portraits, supplied by the owner 2026-11-15. Brandon, jad,
  // Morgan and Search are 667/668x1000 JPEGs with a .png name and square corners; Nichol is a
  // 300x400 PNG with rounded corners in the file. Each is framed in the 600x674 portrait frame.
  portfolioTestimonialBrandon: "/images/our%20portfolio/Brandon.png",
  portfolioTestimonialJad: "/images/our%20portfolio/jad.png",
  portfolioTestimonialMorgan: "/images/our%20portfolio/Morgan.png",
  portfolioTestimonialSearch: "/images/our%20portfolio/Search.png",
  portfolioTestimonialNichol: "/images/our%20portfolio/Nichol.png",
  // Our Portfolio "Why Businesses Choose WayWise" project card image, 1026x840 (2x its 513x420
  // frame at 1920): laptop and wall screens showing a property management dashboard. Its rounded
  // top corners are in the file. For now every project card uses it.
  portfolioProperty: "/images/our%20portfolio/property.png",
  // Blog Details (the Insights article page). Each file is 2x its frame at 1920.
  blogDetailsHero: "/images/blog%20details/Hero%20Section%20.png", // 2380x1000; title, meta and share icons baked in; rounded corners in the file
  blogDetailsWide: "/images/blog%20details/mid%20hero%20section.png", // 1808x760; man at a desk in a red circuit landscape; rounded corners in the file
  blogDetailsLeft: "/images/blog%20details/image%2011.png", // 1160x900; woman with a laptop on rocks; rounded corners in the file
  blogDetailsRight: "/images/blog%20details/image%2012.png", // 1160x900; man at a lit desk reflected in water; square corners
  blogDetailsAvatar1: "/images/blog%20details/image%201.png", // 128x128 round; Marvin McKinney (as drawn)
  blogDetailsAvatar2: "/images/blog%20details/image%202).png", // 128x128 round; Jemma Hall (as drawn)
  blogDetailsAvatar3: "/images/blog%20details/image%203.png", // 128x128 round; Eleanor Pena (as drawn)
  blogDetailsAvatar4: "/images/blog%20details/image%204.png", // 128x128 round; Ralph Edwards (as drawn)
  blogDetailsRelated1: "/images/blog%20details/blog%20image.png", // 976x560; man on the ground with a dog
  blogDetailsRelated2: "/images/blog%20details/blog%20image%20(1).png", // 976x560; gavel and scales by a city window
  blogDetailsRelated3: "/images/blog%20details/blog%20image%20(2).png", // 976x560; handshake over a desk
  // Our Portfolio page Hero: desk, laptop and phone artwork, 3840x1616 (2x its 1920x808 section).
  portfolioHero: "/images/our%20portfolio/Hero%20bg.png",
  // Contact Us page Hero: handshake artwork with its own left fade, 3840x1614.
  contactHero: "/images/contact%20us/contact.png",
  // Contact Us "Client Overview" image, 1500x545 (2x its 750px frame), rounded corners in the file.
  contactClientOverview: "/images/contact%20us/client-overview-team.png", // 751x211, rounded corners in the file (owner, 2026-11-29)
  // Contact Us "Have a Project Idea?" world map with its sky background and three office pins,
  // 3840x2160 (2x its 1920x1080 section). The pin labels are part of the file.
  contactMap: "/images/contact%20us/map.png",
  // Contact Us "Our Offices" photos, 2x their 150px frames, rounded corners in the files. The Los
  // Angeles export is 302x300, so its frame is 151px wide, as in the design.
  contactOfficeLosAngeles: "/images/contact%20us/usa.png",
  contactOfficeDubai: "/images/contact%20us/dubai.png",
  contactOfficeDhaka: "/images/contact%20us/dhaka.png",
  // About Us page Hero: sunlit desk with a laptop, phone and plants, 3840x1614 (2x its 1920x807
  // section). Matches the reference's background exactly, so no overlay is drawn on top.
  aboutHero: "/images/about_us/hero.png",
  // About Us "Our Story" photo cards, each 706x573 (2x its 353x286.5 card), rounded corners in the
  // files. Mapped to the reference by pixel comparison.
  aboutStoryTeam: "/images/about_us/team.png", // the team in their office
  aboutStoryCalifornia: "/images/about_us/story-california.png", // 353x449, city skyline at sunset over water (owner, 2026-11-29)
  aboutStoryDubai: "/images/about_us/story-dubai.png", // 353x449, Dubai skyline with the Burj Khalifa (owner, 2026-11-29)
  aboutStoryDhaka: "/images/about_us/dhaka.png", // aerial city view at dusk
  // About Us leadership portraits, each 480x800 (2x its 240x400 frame), square corners (the
  // frame rounds them).
  aboutChairman: "/images/about_us/chairman-cf.png", // the Chairman beside a Way-Wise Global sign
  aboutCeo: "/images/about_us/ceo.png", // the CEO seated at his desk with a laptop
  // About Us "Our Global Presence" office photos, each 1008x700 (2x its 504x350 card image), top
  // corners rounded in the files. Mapped to the reference by pixel comparison.
  aboutOfficeUsa: "/images/about_us/presence2.png", // Statue of Liberty, US flag and New York skyline
  aboutOfficeUae: "/images/about_us/presence1.png", // Dubai skyline with the Burj Khalifa at dusk
  aboutOfficeInternational: "/images/about_us/international.png", // city lights along a river at night
  // FAQ page Hero: a glossy red question mark on a marble table, 3840x1614 (2x its 1920x807
  // section). Matches the reference's background exactly, so no overlay is drawn on top.
  faqHero: "/images/faq/Hero%20Image.png",
  // Insights (Blog List) page Hero: a laptop and phone showing a property website on a sunlit
  // table, 3840x1614 (2x its 1920x807 section). Matches the reference's background exactly, so no
  // overlay is drawn on top.
  insightsHero: "/images/Blog%20List/Hero%20Image.png",
  // Case Study page Hero: a laptop showing a personal injury law firm website on a marble desk,
  // beside a plant and brass scales, 3840x1616 (2x its 1920x808 section). The file name has a
  // space before ".png", as supplied. The reference draws a light gradient over its left side,
  // which CaseStudyHero adds in CSS; the right side matches the file exactly.
  caseStudyHero: "/images/case%20study/Hero%20Image%20.png",
  // Case Study "Client Overview" image: a laptop, phone and tablet on a sunlit stone plinth with
  // wireframe cards above, 1502x545 (2x its 751x272.5 frame at 1920). Rounded corners are in the file.
  caseStudyOverview: "/images/contact%20us/client-overview-team.png", // 751x211, the Contact Client Overview photo, reused (owner, 2026-11-30); was case study/computer.png
  // Case Study "Technologies We Used" logos: authentic brand SVGs, unmodified, downloaded
  // 2026-11-12 (sources recorded in AGENTS.md, "Case Study page"). Served unoptimized by next/image.
  techFigma: "/images/case%20study/tech/figma.svg", // Figma mark (Devicon), 128x128 viewBox
  techHtml5: "/images/case%20study/tech/html5.svg", // HTML5 shield (Devicon), 128x128
  techCss3: "/images/case%20study/tech/css3.svg", // CSS3 shield (Devicon), 128x128
  techJavascript: "/images/case%20study/tech/javascript.svg", // JS logo (logo.js), 630x630
  techWordpress: "/images/case%20study/tech/Laravel.png", // WordPress W mark, blue #21759b
  techPhp: "/images/case%20study/tech/php.svg", // PHP logo (php.net), 711x384
  techMysql: "/images/case%20study/tech/mysql.svg", // MySQL dolphin (Devicon), 128x128
  techAws: "/images/case%20study/tech/aws.svg", // AWS wordmark and smile (Devicon), 128x128
  techGoogleAnalytics: "/images/case%20study/tech/google-analytics.svg", // GA icon (Google), 192x192
  techRankMath: "/images/case%20study/tech/rank-math.svg", // Rank Math logo with wordmark, 630x102
  techReact: "/images/case%20study/tech/react.svg", // React atom #61DAFB (Devicon), 128x128
  techNextjs: "/images/case%20study/tech/nextjs.svg", // Next.js circular N icon (Devicon), 128x128
  // Insights article card images, each 978x560 (2x its 489x280 card image). Mapped to the
  // reference cards (Frame 2147239113.png, left to right, top to bottom) by pixel comparison.
  insightsArticle1: "/images/Blog%20List/blog%20image.png", // figure at a desk in a glowing data room
  insightsArticle2: "/images/Blog%20List/blog%20image%20(8).png", // laptop at a desk among rocks
  insightsArticle3: "/images/Blog%20List/blog%20image%20(1).png", // man at a laptop among clouds
  insightsArticle4: "/images/Blog%20List/blog%20image%20(2).png", // man between server walls
  insightsArticle5: "/images/Blog%20List/blog%20image%20(3).png", // desk on a red circuit landscape
  insightsArticle6: "/images/Blog%20List/blog%20image%20(4).png", // red-lit corridor with reflections
  insightsArticle7: "/images/Blog%20List/blog%20image%20(5).png", // desk by water in golden light
  insightsArticle8: "/images/Blog%20List/blog%20image%20(6).png", // laptop on the ground before a fire
  insightsArticle9: "/images/Blog%20List/blog%20image%20(7).png", // woman with a laptop among papers
  footerBackground: "/images/footer/footer-background.png",
  footerLogo: "/images/footer/logo-white.svg",
  footerLinkedin: "/images/footer/Button.svg",
  footerTwitter: "/images/footer/Button%20(1).svg",
  footerInstagram: "/images/footer/Button%20(2).svg",
  workProcessYou: "/images/icons/team-line.png",
  workProcessProject: "/images/icons/stack-overflow-line.png",
  workProcessWayWise: "/images/icons/way-wise-icon.png",
  securityDataProtectionBg: "/images/security-data-protection-bg.png",
  securityDataProtectionLaptop: "/images/security-and-data-protection.png",
  securityLock: "/images/icons/security-data-protection/Vector.png",
  securityAccess:
    "/images/icons/security-data-protection/coolicons_users-group-sharp.png",
  securityServer:
    "/images/icons/security-data-protection/famicons_server-outline.png",
  securityBackup:
    "/images/icons/security-data-protection/hugeicons_database-backup.png",
  securityNda:
    "/images/icons/security-data-protection/fluent_document-bullet-list-20-regular.png",
  securityShield:
    "/images/icons/security-data-protection/griddy-icons_shield-check.png",
};

/** Client logos in design order, at their design size. */
export const clientLogos = [
  {
    name: "Seat Waves",
    src: "/images/logos/seat-waves.svg",
    width: 122,
    height: 34,
  },
  {
    name: "FileWyse",
    src: "/images/logos/filewyse.svg",
    width: 126,
    height: 34,
  },
  {
    name: "FlyArzan",
    src: "/images/logos/flyarzan.svg",
    width: 152,
    height: 36,
  },
  { name: "r&n", src: "/images/logos/r-and-n.svg", width: 77, height: 34 },
  { name: "PenWise", src: "/images/logos/penwise.svg", width: 155, height: 30 },
  {
    name: "Michael D. Finley",
    src: "/images/logos/michael-finley.svg",
    width: 170,
    height: 34,
  },
  {
    name: "Arizona Accidents Angels",
    src: "/images/logos/arizona.svg",
    width: 104,
    height: 34,
  },
  // Added 2026-11-18 (owner-supplied exports, in export order). All are 34px-high grey marks with
  // transparent backgrounds; ak-printing, Bui-IQ, calgrove, Captivate, pleage and "Zealous Law" wrap
  // PNGs (ak-printing and "Zealous Law" are about 1MB each). Names are the wording on each logo.
  {
    name: "Super Speciosa Raw Leaf",
    src: "/images/logos/speciosa.svg",
    width: 120,
    height: 50,
  },
  {
    name: "AK Sign",
    src: "/images/logos/ak-sign.svg",
    width: 100,
    height: 34,
  },
  {
    name: "MilkyMama",
    src: "/images/logos/MilkyMama.svg",
    width: 163,
    height: 34,
  },
  { name: "Fiera", src: "/images/logos/Fiera.svg", width: 116, height: 34 },
  {
    name: "GleeFull Supplements",
    src: "/images/logos/GleeFull.svg",
    width: 116,
    height: 34,
  },
  { name: "Numin", src: "/images/logos/numin.svg", width: 128, height: 35 },
  { name: "Feno", src: "/images/logos/feno.svg", width: 116, height: 34 },
  {
    name: "AK Printing",
    src: "/images/logos/ak-printing.svg",
    width: 100,
    height: 34,
  },
  { name: "Pleage", src: "/images/logos/pleadge.svg", width: 115, height: 34 },
  {
    name: "Zealous Law",
    src: "/images/logos/Zealous-Law.svg",
    width: 116,
    height: 34,
  },
  {
    name: "Calgrove Rentals",
    src: "/images/logos/calgrove.svg",
    width: 196,
    height: 34,
  },
  {
    name: "Renovo",
    src: "/images/logos/renovo.svg",
    width: 116,
    height: 34,
  },
  { name: "BU-IQ", src: "/images/logos/Bui-IQ.svg", width: 83, height: 34 },
  {
    name: "Captivate",
    src: "/images/logos/Captivate.svg",
    width: 175,
    height: 34,
  },
];
