/* ---------- Helpers (keep the data below short and readable) ---------- */

// "Brand Strategy" -> "Brand-Strategy.png"
const file = (title) => title.replace(/[^a-zA-Z0-9 ]/g, "").trim().replace(/\s+/g, "-") + ".png";

// [title, description] or [title, description, customFileName]  ->  [title, description, file]
const items = (list) => list.map(([t, d, img]) => [t, d, img || file(t)]);

// 4 process steps -> adds the image path from the folder
// [title, text] or [title, text, customFileName]
const steps = (folder, list) =>
  list.map(([title, text, img]) => ({
    title,
    text,
    img: `${folder}/${img || file(title)}`,
  }));

// Builds the "Why choose us" bento grid
// cards = 3 to 5 × [title, text]   |   center = [title, text, pill]
//   cards[0..3] fill the standard 4 card slots
//   cards[4] (optional) is added as an extra 5th card
const values = (intro, cards, center) => {
  const [c0, c1, c2, c3, c4] = cards;
  return {
    intro,
    items: [
      { title: c0[0], text: c0[1], tag: "01 / Foundation", highlight: true },
      { title: c1[0], text: c1[1], tag: "02 / Expression" },
      { center: true, title: center[0], text: center[1], pill: center[2] },
      ...(c2 ? [{ title: c2[0], text: c2[1], tag: "03 / Connection" }] : []),
      ...(c3
        ? [
            {
              wide: true,
              highlight: true,
              title: c3[0],
              text: c3[1],
              tag: "04 / Scale & Evolution",
              right: "Long-term value",
            },
          ]
        : []),
      ...(c4 ? [{ title: c4[0], text: c4[1], tag: "05 / Integration" }] : []),
    ],
  };
};

// Shared by all pages (change per page if you like)
const STATS = [
  ["15+", "Years Experience"],
  ["800+", "Completed Projects"],
  ["500+", "Brands Served"],
  ["12+", "Industries Served"],
];
const PARTNERS = "Collaborating with brands to create lasting impressions";
const FAQ_IMAGE = "https://placehold.co/340x196"; // set to null to hide the FAQ image

/* ---------- Service pages ----------
   The key is the URL slug  →  /<key>/
   Every object must keep the same shape.
*/

export const SERVICES_DATA = {
  /* ===================== 1. BRANDING ===================== */
  "branding-agency-chennai": {
    label: "Branding",
    meta: {
      title: "Branding Company in Chennai | Mind Carve",
      description:
        "We shape meaningful brand identities through thoughtful strategy, distinctive design and creative storytelling.",
    },
    hero: {
      pill: "Branding",
      highlight: "Best Branding Agency",
      rest: "in Chennai",
      text: "We shape meaningful brand identities through thoughtful strategy, distinctive design and creative storytelling that help businesses stand out and build lasting connections.",
    },
    services: {
      heading: "A Brand Identity Built Around Your Business",
      text: "As a branding company in Chennai, we bring your vision, values and audience together to create a brand identity with character, clarity and direction.",
      folder: "/Branding",
      items: items([
        ["Brand Strategy", "Define direction for lasting growth."],
        ["Brand Identity", "Create distinctive and memorable brand identities."],
        ["Logo Design", "Design logos that represent your brand."],
        ["Brand Naming", "Develop memorable names for business."],
        ["Brand Positioning", "Establish a unique market position.", "Brand-Positning.png"],
        ["Brand Voice", "Find the right way for your brand to speak."],
        ["Visual Identity", "Create consistent visual brand elements."],
        ["Tagline Creation", "Write lines that stay with people."],
        ["Brand Guidelines", "Keep your identity consistent as you grow."],
        ["Rebranding", "Refresh brands for new opportunities."],
        ["Brand Experience", "Shape how people experience your brand."],
        ["Brand Collateral", "Design consistent branded marketing materials.", "Brand-collatral.png"],
      ]),
    },
    partners: PARTNERS,
    stats: STATS,
    process: {
      eyebrow: "Process & Execution",
      before: "A Better Way to Build",
      highlight: "Brands",
      text: "Every memorable brand starts with a clear idea. We understand your business, discover what makes it different and turn that understanding into a consistent brand identity.",
      steps: steps("/Branding", [
        ["Discover & Analyse", "We explore your business, audience and market to understand what makes your brand unique.", "Discover.png"],
        ["Define & Strategise", "We establish your brand positioning, personality and creative direction to build a meaningful foundation.", "Strategize.png"],
        ["Design & Develop", "We bring your identity to life through distinctive visuals, thoughtful design and consistent brand communication.", "Design.png"],
        ["Refine & Deliver", "We bring every element together, fine-tune the details and prepare your brand for consistent use across platforms.", "Launch-grow.png"],
      ]),
    },
    values: values(
      {
        before: "As a leading ",
        bold: "branding agency",
        after: ", we create distinctive brand identities that reflect your vision and set your business apart.",
      },
      [
        ["Brand Strategy", "We define your positioning, audience and personality to give your brand a clear direction and a consistent voice."],
        ["Visual Identity", "We create distinctive logos, colour palettes, typography and design elements that make your business visually recognisable."],
        ["Brand Communication", "We shape meaningful messages and creative language that express your brand values and connect with the right audience."],
        ["Brand Collateral", "We extend your identity across brochures, stationery, promotional materials and other touchpoints for a consistent brand experience."],
      ],
      [
        "Strategic Creative Integration",
        "Where strategy, creativity, design and technology come together to give every brand a distinctive identity.",
        "Chennai Creative Agency • Global Presence",
      ]
    ),
    cta: {
      before: "Give Your Business an ",
      highlight: "Identity",
      after: " Worth Remembering.",
      text: "From the way your brand speaks to the way people experience it, let's create work that gives people something worth noticing.",
    },
    faqImage: FAQ_IMAGE,
    faqs: [
      {
        q: "What branding services does Mind Carve offer?",
        a: "We offer brand strategy, visual identity, brand communication and creative collateral to help businesses build a consistent brand presence.",
      },
      {
        q: "Why is branding important for a business?",
        a: "Branding helps businesses communicate their identity, build customer recognition and create a lasting impression in the market.",
      },
      {
        q: "How do you develop a unique brand identity?",
        a: "We understand your business, audience and values before developing a creative direction that reflects your brand's personality.",
      },
      {
        q: "Can you redesign an existing brand?",
        a: "Yes. We refine existing brand identities through updated visuals, communication and creative direction while preserving important brand elements.",
      },
      {
        q: "How long does the branding process take?",
        a: "The timeline depends on the project scope, creative requirements and feedback process. We establish a clear schedule before starting the work.",
      },
    ],
  },

  /* ===================== 5. DEVELOPMENT ===================== */
  "web-development-chennai": {
    label: "Development",
    meta: {
      title: "Software Development Company in Chennai | Mind Carve",
      description:
        "We turn ideas into purposeful digital solutions through thoughtful design and reliable technology.",
    },
    hero: {
      pill: "Development",
      highlight: "Software Development Company",
      rest: "in Chennai",
      text: "We turn ideas into purposeful digital solutions through thoughtful design and reliable technology, helping businesses create better experiences and build stronger online connections.",
    },
    services: {
      heading: "Websites Built Around Your Business",
      text: "As a software development company in Chennai, we combine creative thinking and technical expertise to build digital solutions that reflect your business goals.",
      folder: "/Software-Development",
      items: items([
        ["Website Design", "Clean layouts built around your brand.", "Frontend-Development.png"],
        ["Website Development", "Reliable code for fast, secure websites.", "Backend-Development.png"],
        ["E-commerce Websites", "Online stores that make buying easy.", "Ecommerce-Development.png"],
        ["WordPress Development", "Flexible sites you can manage yourself.", "Webapp-Development.png"],
        ["Custom Web Apps", "Tailor-made tools for your business.", "Custom-software.png"],
        ["UI/UX Design", "Interfaces people enjoy using.", "Api-Integration.png"],
        ["Landing Pages", "Focused pages built to convert.", "Performance-Optimization.png"],
        ["Website Maintenance", "Updates, backups and support.", "Maintanance-Support.png"],
      ]),
    },
    partners: PARTNERS,
    stats: STATS,
    process: {
      eyebrow: "Process & Execution",
      before: "A Better Way to Build",
      highlight: "Digital",
      text: "Every successful digital solution begins with understanding. We explore your ideas, define your requirements and follow a clear process to bring your vision to life.",
      steps: steps("/Services/Development", [
        ["Plan & Analyse", "We understand your objectives, study your requirements and establish a clear direction for development.", "Development-1.png"],
        ["Design & Develop", "We combine purposeful design, clean development and suitable technologies to create functional digital experiences.", "Development-2.png"],
        ["Test & Deliver", "We review every feature, refine the details and test performance across devices for a smooth user experience.", "Development-3.png"],
        ["Deploy & Support", "We launch your solution and provide continued support as your business and digital requirements evolve.", "Development-4.png"],
      ]),
    },
    values: values(
      {
        before: "We bring the expertise of a ",
        bold: "web development company in Chennai",
        after: " together with creative design and smart technology to build purposeful websites that reflect your brand and support business growth.",
      },
      [
        ["Custom Development", "We create websites and applications around your requirements, combining useful functionality with distinctive digital experiences."],
        ["Secure & Scalable", "We build dependable digital foundations that support your current needs and adapt as your business expands."],
        ["E-Commerce Solutions", "We develop engaging online stores that showcase your products and make browsing, selection and purchasing easier."],
        ["Mobile Application Development", "As an app development company, we create intuitive mobile experiences that help your brand stay connected with its audience."],
      ],
      [
        "Strategic Creative Integration",
        "We bring creative thinking, design, technology and strategy together to build digital experiences that serve a clear business purpose.",
        "Chennai Web Agency • Global Clients",
      ]
    ),
    cta: {
      before: "Ready to Bring Your ",
      highlight: "Digital Idea",
      after: " to Life?",
      text: "Whether you need a business website, an online store or a custom application, let's create a digital solution that moves your business forward.",
    },
    faqImage: FAQ_IMAGE,
    faqs: [
      { q: "What software development services does Mind Carve offer?", a: "We develop business websites, custom software, e-commerce platforms and mobile applications based on individual business requirements." },
      { q: "Can you build a website based on my business needs?", a: "Yes. We understand your goals, audience and required features before planning and developing a website around your business." },
      { q: "Do you develop custom software solutions?", a: "Yes. We develop customised software solutions around your business requirements, helping simplify complex workflows, address operational challenges, improve efficiency and support your day-to-day business processes." },
      { q: "Can you develop an e-commerce website for my business?", a: "Yes. We build online stores with organised product displays, intuitive navigation and essential shopping features for a smooth buying experience." },
      { q: "Do you provide support after development and launch?", a: "Yes. We provide ongoing support to address technical issues, maintain functionality and accommodate changing business requirements." },
    ],
  },

  /* ===================== 3. SEO ===================== */
  "seo-agency-chennai": {
    label: "SEO",
    meta: {
      title: "SEO Services in Chennai | Mind Carve",
      description:
        "Strategic SEO campaigns that improve search visibility, attract relevant audiences and drive sustainable business growth.",
    },
    hero: {
      pill: "SEO",
      highlight: "SEO Services",
      rest: "in Chennai",
      text: "We build strategic SEO campaigns that improve search visibility, attract relevant audiences, strengthen online presence and drive sustainable business growth.",
    },
    services: {
      heading: "SEO Services Built Around Your Business",
      text: "Our SEO services in Chennai are shaped around your business goals, audience behaviour and online competition.",
      folder: "/Seo",
      items: items([
        ["SEO Strategy", "A clear roadmap built around your goals.", "Seo-Strategy.png"],
        ["Keyword Research", "Find the searches your customers make."],
        ["On-Page SEO", "Optimise every page to rank and convert.", "Onpage-Seo.png"],
        ["Off-Page SEO", "Build authority beyond your website.", "Offpage-Seo.png"],
        ["Technical SEO", "Fix the issues that hold rankings back.", "Technical-Seo.png"],
        ["Local SEO", "Get found by customers near you.", "Local-Seo.png"],
        ["Content Optimization", "Improve content to answer real questions."],
        ["Link Building", "Earn trusted links to your website."],
        ["Competitor Analysis", "See where competitors win and where you can."],
        ["SEO Audits", "A clear view of what to fix first.", "Seo-Audits.png"],
        ["AEO", "Be the answer in voice and AI search.", "Aeo.png"],
        ["GEO", "Get found in generative AI search results.", "Geo.png"],
      ]),
    },
    strategy: {
      heading: "SEO Strategy & Execution",
      text: "From keyword research and on-page optimisation to technical SEO, content strategy and performance analysis, we build focused SEO strategies that help businesses improve organic visibility, attract relevant traffic and generate quality enquiries.",
    },
    partners: PARTNERS,
    stats: STATS,
    process: {
      eyebrow: "Process & Execution",
      before: "How We Build Stronger",
      highlight: "Search Performance",
      text: "Our SEO approach brings research, planning, optimisation and regular improvements together to strengthen your search presence.",
      steps: steps("/Services/Seo", [
        ["Analyse & Discover", "We study your website, understand your audience, analyse competitors and identify opportunities to improve search visibility.", "Seo-1.png"],
        ["Build the Strategy", "We create a focused SEO roadmap, setting keyword priorities, planning content and identifying the right ways to reach your audience.", "Seo-2.png"],
        ["Optimise & Improve", "We improve your website content, structure and technical elements to strengthen search relevance and user experience.", "Seo-3.png"],
        ["Measure & Grow", "We track performance, monitor progress and identify new opportunities to improve visibility and support business growth.", "Seo-4.png"],
      ]),
    },
    spotlight: {
      lead: "Strong SEO goes beyond search rankings. It connects your business with people actively looking for what you offer.",
      title: "Turning Searches Into Opportunities",
      text: "We combine relevant keywords, engaging content and technical SEO to make your website easier to discover, reach the right audience and encourage valuable enquiries.",
    },
    values: values(
      {
        before: "As the ",
        bold: "best SEO agency in Chennai",
        after: ", we bring technical knowledge, creative thinking and search insights together to develop practical strategies around your business priorities.",
      },
      [
        ["Search Strategy", "As an SEO agency in Chennai, we align business objectives with search demand and audience intent across traditional and AI-powered search."],
        ["SEO Expertise", "As an experienced SEO company in Chennai, we combine strategy, content and technical expertise to improve search performance."],
        ["Content That Performs", "We create relevant, useful content that answers audience questions and strengthens visibility across search engines and AI platforms."],
      ],
      [
        "Strategic Creative Integration",
        "We bring SEO, AEO, GEO, research and content together to strengthen online visibility and drive meaningful growth.",
        "Chennai SEO Agency • Global Reach",
      ]
    ),
    cta: {
      before: "Turn Search ",
      highlight: "Visibility",
      after: " Into Business Growth.",
      text: "Your next customers are searching online. Let's build a stronger search presence with the right strategy, relevant content and continuous optimisation.",
    },
    faqImage: FAQ_IMAGE,
    faqs: [
      { q: "How can SEO help my business grow?", a: "SEO helps your website reach relevant audiences, improve organic visibility and attract potential customers actively searching for your services." },
      { q: "How long does SEO take to show results?", a: "SEO is a long-term process. Results depend on your website's current condition, competition, industry and the consistency of optimisation efforts." },
      { q: "What does an SEO strategy include?", a: "A comprehensive strategy may include keyword research, technical SEO, on-page optimisation, content development and performance monitoring." },
      { q: "Why is technical SEO important for a website?", a: "Technical SEO helps search engines crawl, understand and index your website while improving its overall accessibility and performance." },
      { q: "How do you measure SEO performance?", a: "We evaluate organic traffic, keyword visibility, search impressions, clicks, user engagement and conversions to understand progress and identify improvements." },
    ],
  },
  /* ===================== 2. MARKETING ===================== */
  "marketing-agency-chennai": {
    label: "Marketing",
    meta: {
      title: "Marketing Agency in Chennai | Mind Carve",
      description:
        "We bring ideas, creativity and marketing together to give businesses a voice that stands out and a presence that stays.",
    },
    hero: {
      pill: "Marketing",
      highlight: "Best Marketing Agency",
      rest: "in Chennai",
      text: "Some brands get noticed. Others give people something to remember. At Mind Carve, we bring ideas, creativity and marketing together to give businesses a voice that stands out and a presence that stays.",
    },
    services: {
      folder: "/Marketing-agency",
      items: items([
        ["Social Media Marketing", "Grow and engage your audience."],
        ["Social Media Management", "Plan, post and manage every channel."],
        ["Content Marketing", "Content that answers real questions."],
        ["Email Marketing", "Stay in touch with people who care."],
        ["Influencer Marketing", "Work with voices your audience trusts."],
        ["Paid Advertising", "Ads that reach the right people.", "Paid-advertising.png"],
        ["Performance Marketing", "Campaigns focused on measurable results."],
        ["Search Marketing", "Be visible when customers search."],
        ["SEO Services", "Rank higher and get found organically.", "Seo-Services.png"],
        ["Campaign Management", "Plan, run and refine every campaign."],
        ["Online Reputation", "Build and protect how people see you."],
        ["Analytics Reporting", "Track what works and do more of it.", "Analytics-reporting.png"],
      ]),
    },
    partners: PARTNERS,
    stats: STATS,
    process: {
      eyebrow: "Process & Execution",
      before: "From a Thought to Something That",
      highlight: "Works",
      text: "Every good campaign has a story behind it. We listen, question, explore and challenge ideas until we find an approach that feels right for your brand.",
      steps: steps("/Services/Marketing", [
        ["Discover", "We get under the skin of your business, understand your audience and uncover the little things that make your brand different.", "Marketing-1.png"],
        ["Strategise", "We give those discoveries a direction, shaping the message, choosing the right platforms and finding the best way to put your brand out there.", "Marketing-2.png"],
        ["Create", "Ideas take shape through words, visuals, campaigns and experiences that give people something interesting to look at and connect with.", "Marketing-3.png"],
        ["Launch & Grow", "We take the work out into the world, bring the ideas to life and keep looking for new ways to move your brand forward.", "Marketing-4.png"],
      ]),
    },
    values: values(
      {
        before: "We don't believe in marketing that simply fills space. As a ",
        bold: "creative marketing agency in Chennai",
        after: ", we find the interesting side of every business and turn it into ideas worth sharing.",
      },
      [
        ["Marketing Strategy", "We look beyond what your business sells. We uncover what sets you apart and turn that difference into a marketing direction your audience can connect with."],
        ["Creative Advertising", "Every great campaign starts with an idea. We combine fresh thinking, striking visuals and compelling words with social media marketing in Chennai to create advertising that stays remembered."],
        ["Digital Marketing", "The online world is crowded. We help your brand stand out through meaningful content, search visibility, social media marketing and digital campaigns that connect with the right audience. Our approach to digital marketing Chennai brings strategy and creativity together."],
        ["Brand Communication", "Every word shapes how people see your brand. From a headline to a campaign, we create communication that reflects your personality and builds recognition wherever people find you."],
        ["Integrated Marketing", "Print, digital, advertising, social media or creative campaigns, we bring every channel together to give your brand a consistent voice and a connected presence wherever it meets its audience."],
      ],
      [
        "Strategic Creative Integration",
        "Different minds, fresh ideas and the right strategy coming together to turn everyday marketing into something people remember.",
        "Chennai Marketing Agency • Global Presence",
      ]
    ),
    cta: {
      before: "Give Your Ideas the ",
      highlight: "Attention",
      after: " They Deserve.",
      text: "Every great idea deserves to reach the right people. Let's create campaigns, spark conversations and turn your business goals into work that makes a lasting impression.",
    },
    faqImage: FAQ_IMAGE,
    faqs: [
      { q: "What digital marketing services do you offer?", a: "We offer social media marketing, content marketing, email and WhatsApp campaigns, influencer marketing and analytics, planned around your goals." },
      { q: "Which platforms should my business be on?", a: "It depends on where your customers spend time. We recommend the platforms that fit your audience and goals instead of posting everywhere." },
      { q: "How often should we post?", a: "Consistency matters more than volume. Most brands do well with three to five quality posts a week, and we set a schedule that fits your resources." },
      { q: "Do you create the content too?", a: "Yes. Our team handles design, copywriting, video and editing, and you approve everything before it goes live." },
      { q: "How do you measure results?", a: "We track reach, engagement, follower growth and enquiries, and share them in a clear monthly report." },
    ],
  },

  /* ===================== 4. CREATIVE WORKS ===================== */
  "creative-agency-chennai": {
    label: "Creative Works",
    meta: {
      title: "Creative Works & Design Agency in Chennai | Mind Carve",
      description:
        "We turn ideas into visual experiences through original concepts, thoughtful design and creative communication.",
    },
    hero: {
      pill: "Creative Works",
      highlight: "Creative Works & Design Agency",
      rest: "in Chennai",
      text: "We turn ideas into visual experiences through original concepts, thoughtful design and creative communication that give businesses a distinctive way to connect with people.",
    },
    services: {
      folder: "/Creative-works",
      items: items([
        ["Graphic Design", "Visuals that carry your brand.", "Posters-Banners.png"],
        ["Print Design", "Brochures, packaging and stationery.", "Brochures-Design.png"],
        ["Corporate Videos", "Introduce your business with confidence.", "Corporate-Stationary.png"],
        ["Product Videos", "Show what your product can do.", "Packaging-Labels.png"],
        ["Ad Films", "Short films made to stand out.", "Print-Production.png"],
        ["Social Media Reels", "Quick videos made for the feed.", "Flyer-Pamplets.png"],
        ["Explainer Videos", "Make complex ideas easy to follow.", "Catalogs-Magazines.png"],
        ["Animation", "Motion graphics and 2D animation.", "Standees-Rollups.png"],
      ]),
    },
    partners: PARTNERS,
    stats: STATS,
    process: {
      eyebrow: "Process & Execution",
      before: "How We Turn Ideas Into",
      highlight: "Creations",
      text: "Every creative piece starts with a thought. We explore possibilities, exchange ideas and find the right expression to bring your brand's message to life.",
      steps: steps("/Services/Creative-Works", [
        ["Discover", "We understand your business, explore your audience and uncover the message that deserves a creative expression of its own.", "Creative-works1.png"],
        ["Strategise", "We give every idea a direction, choosing the right concepts, creative approach and formats to bring your message closer to people.", "Creative-works2.png"],
        ["Design", "We bring together visuals, typography, colours and layouts to create designs that capture attention and communicate your story.", "Creative-works3.png"],
        ["Create & Deliver", "We take every concept from the drawing board to its final form, making sure every detail feels true to your brand.", "Creative-works4.png"],
      ]),
    },
    values: values(
      {
        before: "As a ",
        bold: "creative agency and traditional marketing agency",
        after: ", we bring imagination and design together to make your brand stand out on and beyond the screen.",
      },
      [
        ["Creative Concepts", "We look at ideas from different angles, explore unexpected possibilities and turn everyday messages into creative expressions people want to notice."],
        ["Brochure Designing", "We bring your business story to life through engaging layouts, thoughtful content placement and visuals that make every page worth exploring."],
        ["Print Design", "From business stationery to promotional materials, we create distinctive print designs that carry your brand's personality into the hands of your audience."],
        ["Offline Marketing", "We take your brand beyond digital platforms through creative print campaigns, promotional materials and physical experiences that make meaningful connections."],
      ],
      [
        "Strategic Creative Integration",
        "Where imagination, design and flyers printing in Chennai come together to create distinctive brand experiences.",
        "Chennai Creative Studio • Global Presence",
      ]
    ),
    cta: {
      before: "Let Your Ideas Make a ",
      highlight: "Lasting Impression",
      after: ".",
      text: "From the first creative concept to the final printed piece, let's create something people notice, experience and remember.",
    },
    faqImage: FAQ_IMAGE,
    faqs: [
      { q: "What creative services does Mind Carve offer?", a: "At Mind Carve, we offer creative concepts, graphic design, brochure designing, print materials, flyer designs and promotional creatives that help businesses communicate their ideas effectively." },
      { q: "Why should businesses work with a traditional marketing agency?", a: "A traditional marketing agency helps businesses connect with audiences through print advertisements, brochures, flyers and other physical promotional materials that create visibility beyond digital platforms." },
      { q: "How does brochure designing help promote a business?", a: "A well-designed brochure presents your business, services and offerings in an engaging format, making it easier for potential customers to understand what you bring to the table." },
      { q: "Does Mind Carve provide flyers printing in Chennai?", a: "Yes. We handle creative flyer design and printing, bringing together engaging layouts, clear messaging and professional print execution for business promotions." },
      { q: "How can offline marketing help a brand reach its audience?", a: "Offline marketing creates direct opportunities to connect with people through printed materials, promotional campaigns and physical brand experiences, helping businesses build recognition beyond online channels." },
    ],
  },

  /* ===================== 6. ADVERTISING ===================== */
  "advertising-agency-chennai": {
    label: "Advertising",
    meta: {
      title: "Advertising Agency in Chennai | Mind Carve",
      description:
        "Impactful advertising through creative ideas, thoughtful media planning and communication that connects brands with the right audiences.",
    },
    hero: {
      pill: "Advertising",
      highlight: "Best Advertising Agency",
      rest: "in Chennai",
      text: "We create impactful advertising through creative ideas, thoughtful media planning and communication that connects brands with the right audiences.",
    },
    services: {
      folder: "/Advertising-Agency",
      items: items([
        ["Google Ads", "Reach people when they are searching.", "Google-Ads.png"],
        ["Meta Ads", "Run ads across Facebook and Instagram.", "Meta-Ads.png"],
        ["YouTube Ads", "Tell your story through video ads.", "Display-Advertising.png"],
        ["Lead Generation", "Bring in enquiries from the right people.", "Lead-Generation.png"],
        ["Remarketing", "Bring interested visitors back.", "Remarketing.png"],
        ["Print Advertising", "Newspaper and magazine campaigns.", "Search-advertising.png"],
        ["Outdoor Advertising", "Hoardings and signage that get seen.", "Campaign-Strategy.png"],
        ["Media Planning", "Put your budget in the right places.", "Ppc-Advertising.png"],
      ]),
    },
    partners: PARTNERS,
    stats: STATS,
    process: {
      eyebrow: "Process & Execution",
      before: "How We Make Brands",
      highlight: "Stand Out",
      text: "We explore your business, understand your audience and find the right ways to make your message reach people.",
      steps: steps("/Services/Advertising", [
        ["Discover", "We understand your business, audience and advertising goals to identify the right opportunities and direction for your campaigns.", "Advertising-1.png"],
        ["Strategize", "We turn insights into a focused advertising plan covering your message, media selection and the right channels to reach your audience.", "Advertising-2.png"],
        ["Create", "We bring the strategy to life through engaging advertisements designed for digital platforms, print media, outdoor displays and traditional channels.", "Advertising-3.png"],
        ["Launch & Grow", "We bring campaigns to market, track audience responses and refine our approach to improve reach, engagement and overall impact.", "Advertising-4.png"],
      ]),
    },
    values: values(
      {
        before: "As an ",
        bold: "advertising company",
        after: ", we combine creative thinking and media strategy to make your brand visible across online and offline platforms.",
      },
      [
        ["Digital Advertising", "We create online campaigns across search engines, social media and digital platforms to reach relevant audiences and encourage action."],
        ["ATL Advertising", "We take your message to wider audiences through television, radio, newspapers, magazines and other mass media channels."],
        ["BTL Advertising", "We create direct brand experiences through events, exhibitions, promotional activities, flyers and targeted audience engagement."],
        ["Integrated Advertising", "We connect ATL, BTL and digital campaigns to create consistent brand communication across multiple touchpoints."],
      ],
      [
        "Strategic Advertising Solutions",
        "Where strategy, creativity and communication come together to craft impactful campaigns that connect brands with the right audiences.",
        "Chennai Ads Agency • Global Reach",
      ]
    ),
    cta: {
      before: "Ready to Make Your ",
      highlight: "Brand",
      after: " Stand Out?",
      text: "Let's create advertising that captures attention, connects with the right audience and turns your brand message into meaningful impact. Get in touch and let's make it happen.",
    },
    faqImage: FAQ_IMAGE,
    faqs: [
      { q: "What services does an advertising agency offer?", a: "An advertising agency creates campaigns across digital advertising, print media, outdoor promotions, ATL, BTL and integrated marketing, helping businesses reach audiences and build stronger brand recognition." },
      { q: "What is the difference between online and offline advertising?", a: "Online advertising uses digital platforms like Google and social media to reach targeted audiences, while offline advertising uses television, radio, newspapers and print promotions to build brand awareness." },
      { q: "What are ATL, BTL and TTL advertising?", a: "ATL advertising reaches wider audiences through mass media, BTL focuses on targeted promotions and direct engagement, while TTL combines both approaches for a more integrated campaign." },
      { q: "Can online and traditional advertising work together?", a: "Combining online and traditional advertising helps brands connect with audiences across multiple channels, strengthen brand visibility and maintain consistent communication through digital and offline campaigns." },
      { q: "How do I choose the right advertising strategy?", a: "The right advertising strategy depends on your business goals, target audience and campaign objectives, helping you choose suitable channels to maximise reach, engagement and brand impact." },
    ],
  },
};

/* Order used by the header dropdown, the /services page and the footer */
export const SERVICE_SLUGS = [
  "branding-agency-chennai",
  "marketing-agency-chennai",
  "seo-agency-chennai",
  "creative-agency-chennai",
  "web-development-chennai",
  "advertising-agency-chennai",
];