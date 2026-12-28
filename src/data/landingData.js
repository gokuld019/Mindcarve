export const NAV_LINKS = [
  { label: "Home", href: "/", hasDropdown: false },
  { label: "About", href: "/Aboutus/", hasDropdown: false },
  { label: "Services", href: "/Services", hasDropdown: true },
  { label: "Our Works", href: "/Portfolio", hasDropdown: false },
  { label: "Our Company", href: "#", hasDropdown: true },
  { label: "Contact us", href: "/Contactus", hasDropdown: false },
];

/* ---------- Trusted clients: 24 logos ----------
   Files live in /public/client-logos/1.png ... 24.png (4.png is replaced by 25.png)
   Optional: add the real client names below, in the SAME order as the files
   (1.png first). They are used as the image alt text for accessibility / SEO.
   Any missing name falls back to "Client N". */
const CLIENT_NAMES = [
  // "Murugappa",
  // "Athma Mind Care Hospital",
  // "Chettinad Burgundy",
  // "Anjani Cement",
  // "Chettinad Cement",
];

/* File used for each slot, in order. Slot 4 uses 25.png instead of 4.png. */
const CLIENT_FILES = Array.from({ length: 24 }, (_, i) => (i + 1 === 4 ? 25 : i + 1));

export const CLIENTS = CLIENT_FILES.map((file, i) => ({
  name: CLIENT_NAMES[i] || `Client ${i + 1}`,
  src: `/client-logos/${file}.png`,
}));

export const SERVICES = [
  // --- TOP ROW (row: 1) ---
  {
    id: "Branding",
    number: "01",
    title: "Branding",
    description: "Crafting identities with a point of view",
    iconSrc: "/assets/icon-brand.png",
    iconAlt: "Stone diamond icon",
    shardSrc: "/assets/shard-brand.png",
    row: 1,
  },
  {
    id: "Marketing",
    number: "02",
    title: "Marketing",
    description: "Creating buzz around what brands do",
    iconSrc: "/assets/icon-marketing.png",
    iconAlt: "Stone megaphone icon",
    shardSrc: "/assets/shard-marketing.png",
    row: 1,
  },
  {
    id: "SEO",
    number: "03",
    title: "SEO",
    description: "Making every search a discovery",
    iconSrc: "/assets/icon-seo.png",
    iconAlt: "Stone magnifying glass icon",
    shardSrc: "/assets/shard-seo.png",
    row: 1,
  },
  // --- BOTTOM ROW (row: 2) ---
  {
    id: "Creative Works",
    number: "04",
    title: "Creative Works",
    description: "Putting a creative spin on every idea",
    iconSrc: "/assets/icon-creative.png",
    iconAlt: "Stone light bulb icon",
    shardSrc: "/assets/shard-creative.png",
    row: 2,
  },
  {
    id: "Development",
    number: "05",
    title: "Development",
    description: "Building the digital behind the vision",
    iconSrc: "/assets/icon-content.png",
    iconAlt: "Stone page icon",
    shardSrc: "/assets/shard-content.png",
    row: 2,
  },
  {
    id: "Advertising",
    number: "06",
    title: "Advertising",
    description: "Making every message make a mark",
    iconSrc: "/assets/icon-media.png",
    iconAlt: "Stone play-screen icon",
    shardSrc: "/assets/shard-media.png",
    row: 2,
  },
];

export const SERVICE_ORDER = SERVICES.map((service) => service.id);

export const STONE_W = 732;

// Shard rectangles inside the 732x1320 stone image (from the cut-out)
export const SHARDS = {
  brand: { x: 71, y: 112, w: 404, h: 370 },
  marketing: { x: 382, y: 1, w: 349, h: 433 },
  seo: { x: 418, y: 348, w: 313, h: 385 },
  creative: { x: 1, y: 423, w: 434, h: 590 },
  media: { x: 294, y: 545, w: 393, h: 454 },
  content: { x: 111, y: 921, w: 540, h: 398 },
};

/* ---------- Section 4: About Us ---------- */
export const ABOUT_STATS = [
  { tag: "Creativity", value: "800", label: "Completed Projects" },
  { tag: "Expertise", value: "15", label: "Years of Excellence" },
  { tag: "Trust", value: "500", label: "Happy Clients" },
];

/* ---------- Section 5: Recent Works ---------- */
export const FEATURED_WORKS_LARGE = [
  {
    id: "chettinad-cement",
    title: "CHETTINAD CEMENT",
    subtitle: "Strengthening Identity Through Creative Design",
    tags: ["Branding", "Print", "OOH", "Video","Events"],
    accent: "from-[#0242C2] via-[#013299] to-[#001A5C]",
    logoSrc: "/Clients/chettinad-cement.png",
    badgeText: "Brand System & Collateral",
  },
  {
    id: "athma-hospital",
    title: "ATHMA MIND CARE HOSPITAL",
    subtitle: "Connecting Branding With Digital Visibility",
    tags: ["Website Design", "SEO", "Printing", "Branding"],
    accent: "from-[#0F3D3E] via-[#0A292B] to-[#07191B]",
    logoSrc: "/Clients/Athma.png",
    badgeText: "Healthcare Identity & Web",
  },
];

export const FEATURED_WORKS_SMALL = [
    {
    id: "staar-homes",
    title: "STAAR HOMES",
    subtitle: "Crafting Distinctive Digital Identities",
    tags: ["Branding", "Website Design", "Printing"],
    accent: "from-[#1F2937] via-[#111827] to-[#090D16]",
    badgeText: "Real Estate Experience",
    imageSrc: "/Clients/Staar-Homes.png",
  },
  {
    id: "madhura-inners",
    title: "MADHURA INNERS",
    subtitle: "Bringing Brand Stories Alive",
    tags: ["Branding", "Printing"],
    accent: "from-[#3B1D2A] via-[#241019] to-[#12070C]",
    badgeText: "Apparel & Packaging",
    imageSrc: "/Clients/Madura-inners.png",
  },
  {
    id: "icp-mascrete",
    title: "ICP MASCRETE",
    subtitle: "Strengthening Brands Through Design",
    tags: ["Branding", "Website Design", "Printing"],
    accent: "from-[#27272A] via-[#18181B] to-[#0C0C0E]",
    badgeText: "Industrial Brand Identity",
    imageSrc: "/Clients/Icp.png",
  },
];

/* ---------- Section 6: Our Process ---------- */
export const PROCESS_MARQUEE_WORDS = [
  "Discover",
  "Strategy",
  "Create",
  "Build",
  "Grow",
];

export const PROCESS_CARDS = [
   {
    id: "insights",
    step: "01",
    title: "DIGITAL CRAFT",
    description:
      "We understand your business, audience, challenges and opportunities before defining the right direction.",
    image: "/Process/digital-craft.png",
    gradient: "from-[#2C2C2C] via-[#1C1C1C] to-[#080808]",
    accentBg: "bg-[#FEED01]/15",
  },
  {
    id: "position",
    step: "02",
    title: "Brand Insights",
    description:
      "We turn insights into a focused strategy that connects your brand with clear business objectives.",
    image: "/Process/brand-insights.png",
    gradient: "from-[#262319] via-[#1A1710] to-[#080808]",
    accentBg: "bg-[#FEED01]/12",
  },
  {
    id: "story",
    step: "03",
    title: "SMART POSITION",
    description:
      "We develop distinctive concepts, designs and experiences that give your brand a stronger voice.",
    image: "/Process/smart-position.png",
    gradient: "from-[#1E242B] via-[#12171D] to-[#080808]",
    accentBg: "bg-[#FEED01]/12",
  },
  {
    id: "craft",
    step: "04",
    title: "PERFORMANCE",
    description:
      "We turn creative direction into reliable digital experiences through thoughtful technology and development.",
    image: "/Process/performance.png",
    gradient: "from-[#2A1F23] via-[#191215] to-[#080808]",
    accentBg: "bg-[#FEED01]/12",
  },
  {
    id: "performance",
    step: "05",
    title: "VISUAL STORY",
    description:
      "Continuous optimization, telemetry analysis, and performance campaigns ensuring non-stop market trajectory.",
    image: "/Process/visual-story.png",
    gradient: "from-[#1E2620] via-[#121814] to-[#080808]",
    accentBg: "bg-[#FEED01]/12",
  },
];

/* ---------- Section 7: Testimonials ---------- */
export const TESTIMONIALS = [
  {
    id: 1,
    keywords: ["Impactful", "Strategic"],
    quote:
      "This platform has revolutionized how we manage our projects. The intuitive interface and powerful tools allow our teams to stay organized and on track.",
    author: "Aditya Malhotra",
    role: "Business Owner",
    initials: "AM",
  },
  {
    id: 2,
    keywords: ["Creative", "Reliable"],
    quote:
      "Mind Carve reshaped how our customers perceive our brand. Every touchpoint from identity to digital campaigns felt cohesive, sharp, and built to convert.",
    author: "Karthik Sundaram",
    role: "Marketing Director",
    initials: "KS",
  },
  {
    id: 3,
    keywords: ["Thoughtful", "Driven"],
    quote:
      "From brand strategy to full-scale execution, their team brought clarity and momentum to every campaign. Truly an integrated creative partner.",
    author: "Priya Narayanan",
    role: "Founder & CEO",
    initials: "PN",
  },
];

/* ---------- Section 9: FAQ ---------- */
export const FAQ_ITEMS = [
  {
    id: "digital-marketing",
    question: "What digital marketing services does Mind Carve offer?",
    answer:
      "We offer end-to-end digital marketing including SEO, paid search and social campaigns, content marketing, conversion optimization, and analytics tailored to measurable business growth.",
  },
  {
    id: "strong-brand",
    question: "How can Mind Carve help businesses build a strong brand?",
    answer:
      "We begin with deep discovery and positioning research, then craft distinctive visual identities, brand guidelines, messaging frameworks, and collateral that ensure consistency across every touchpoint.",
  },
  {
    id: "advertising",
    question: "What types of advertising solutions does Mind Carve provide?",
    answer:
      "Mind Carve develops advertising solutions that combine creative concepts, strategic planning, visual communication, and digital execution across print, outdoor, social, and performance channels.",
    featured: true,
  },
  {
    id: "creative-services",
    question: "What creative services does Mind Carve provide?",
    answer:
      "Our creative studio delivers brand identity systems, print and packaging design, campaign key visuals, UI/UX design, motion graphics, and corporate video production.",
  },
  {
    id: "one-team",
    question:
      "Can Mind Carve handle multiple digital and creative requirements under one team?",
    answer:
      "Yes — our integrated Chennai studio brings strategists, designers, developers, and performance marketers together under one roof so your brand stays unified from concept to launch.",
  },
];

/* ---------- Section 10: Footer ---------- */
/* Each service has a label (shown) and an href (where it goes).
   The href must match your route:  /<slug>/  */
export const FOOTER_SERVICES = [
  { label: "Branding", href: "Services/branding-agency-chennai/" },
  { label: "Marketing", href: "Services/marketing-agency-chennai/" },
  { label: "Development", href: "Services/web-development-chennai/" },
  { label: "SEO", href: "Services/seo-agency-chennai/" },
  { label: "Creative Works", href: "Services/creative-agency-chennai/" },
  { label: "Advertising", href: "Services/advertising-agency-chennai/" },
];

export const FOOTER_BUSINESSES = [
  { label: "Blogs", href: "/blogs" },
  { label: "Career", href: "/Careers" },
];

export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/Aboutus/" },
  { label: "Our Works", href: "/Portfolio" },
  { label: "Contact Us", href: "/Contactus" },
];