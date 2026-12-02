// Shared by /Portfolio (list) and /Portfolio/[id] (detail).
// To add a project: add one object to PROJECTS. Both pages pick it up.
// Any field inside `detail` overrides DEFAULT_DETAIL for that project only.

const ph = (w, h) => `https://placehold.co/${w}x${h}`;

// Athma images: public/Athma/Athma1.png ... Athma32.png
const a = (n) => `/Athma/Athma${n}.png`;

export const DEFAULT_DETAIL = {
  overview: {
    eyebrow: "Overview",
    title: "About This Project",
    description:
      "Our branding process combines business understanding, strategic direction and creative development to build an identity with purpose.",
    image: ph(1568, 882), // big image
  },
  // small images below the overview
  gallery: [ph(784, 588), ph(784, 588), ph(784, 588), ph(784, 588)],
};

export const PROJECTS = [
  {
    id: "athma-hospital",
    title: "Athma Mind Care Hospital",
    badge: "Healthcare Identity & Web",
    text: "Connecting Branding With Digital Visibility",
    description:
      "We delivered professional branding and printing solutions for Athma, creating a consistent and impactful brand presence.",
    industry: "Health Care",
    duration: "3 weeks",
    deliverables: "Branding, Website Design, Mobile Design, SEO, Printing",
    tools: ["Vs Code", "Semrush", "Photoshop", "Illustrator", "CorelDraw", "Premiere pro", "After effects"],
    tags: ["Website Design", "SEO", "Printing", "Branding"],
    image: "/Clients/Athma.png",
    featured: true,

    detail: {
      overview: {
        eyebrow: "Brand & Digital Presence", // small yellow text
        title: "Shaping a Brand That Connects with Care", // big heading
        description:
          "We transformed Athma’s 33-year legacy in mental healthcare into a distinctive brand and digital presence through branding, website design, SEO and print communication.", // paragraph
        image: "/Athma-big.png", // big image (public/Athma-big.png)
      },
      gallery: [
        // small images below big image
        a(1), 
       
      ],
    },
  },
   {
    id: "chettinad-cement",
    title: "Chettinad Cement",
    badge: "Brand System & Collateral",
    text: "Strengthening Identity Through Creative Design",
    description: "A complete brand system and print collateral that strengthens Chettinad Cement's identity.",
    industry: "Construction",
    duration: "4 weeks",
    deliverables: "Branding, Printing",
    tools: ["Photoshop", "Illustrator", "CorelDraw"],
    tags: ["Branding", "Printing"],
    image: "/Clients/chettinad-cement.png",

    // ---- UPDATED CHETTINAD CEMENT TEMPLATE ----
    detail: {
      overview: {
        eyebrow: "Brand System",
        title: "Strengthening a Legacy Through Design",
        description:
          "We strengthened Chettinad Cement’s brand presence through distinctive branding and print communication, reflecting its strength and reliability across every touchpoint.",
        image: "/chettinad1.png", // Big image path (update this)
      },
      gallery: [
        "/Chettinad/chettinad1.png", // Added your specific image here
      ],
    },
  },
  {
    id: "staar-homes",
    title: "Staar Homes",
    badge: "Real Estate Experience",
    text: "Crafting Distinctive Digital Identities",
    description: "A distinctive brand and website for Staar Homes that reflects the quality of their projects.",
    industry: "Real Estate",
    duration: "5 weeks",
    deliverables: "Branding, Website Design, Printing",
    tools: ["Vs Code", "Photoshop", "Illustrator"],
    tags: ["Branding", "Website Design", "Printing"],
    image: "/Clients/Staar-Homes.png",
    
    // ---- UPDATED STAAR HOMES TEMPLATE ----
    detail: {
      overview: {
        eyebrow: "Real Estate Identity",
        title: "Building an Identity That Feels Like Home",
        description:
          "We shaped Staar Homes’ brand presence through distinctive branding, website design and print communication, bringing its vision and projects together with a consistent identity.",
        image: "/Staar-homes.png", // Big image path (update this)
      },
      gallery: [
         "/Staar-Homes/Staar-Homes1.png", // Added your specific image here
      ],
    },
  },
  {
    id: "madhura-inners",
    title: "Madhura Inners",
    badge: "Apparel & Packaging",
    text: "Bringing Brand Stories Alive",
    description: "Packaging and brand collateral that bring the Madhura Inners story to life.",
    industry: "Apparel",
    duration: "3 weeks",
    deliverables: "Branding, Printing",
    tools: ["Photoshop", "Illustrator", "CorelDraw"],
    tags: ["Branding", "Printing"],
    image: "/Clients/Madura-inners.png",
    
    // ---- UPDATED MADHURA INNERS TEMPLATE ----
    detail: {
      overview: {
        eyebrow: "Packaging & Collateral",
        title: "Designed to Leave a Lasting Impression",
        description:
          "We crafted Madhura Inners’ brand identity through creative branding and print design, bringing its personality to life across every brand touchpoint.",
        image: "/Madura-Inners1.png", // Big image path (update this)
      },
      gallery: [
        "/Madura-Inners/Madura1.png", // Added your specific image here
      ],
    },
  },
   {
    id: "icp-mascrete",
    title: "ICP Mascrete",
    badge: "Industrial Brand Identity",
    text: "Strengthening Brands Through Design",
    description: "An industrial brand identity, website and print set for ICP Mascrete.",
    industry: "Industrial",
    duration: "4 weeks",
    deliverables: "Branding, Website Design, Printing",
    tools: ["Vs Code", "Photoshop", "Illustrator"],
    tags: ["Branding", "Website Design", "Printing"],
    image: "/Clients/Icp.png",

    // ---- UPDATED ICP MASCRETE TEMPLATE ----
    detail: {
      overview: {
        eyebrow: "Industrial Identity",
        title: "Giving Strength a Distinct Identity",
        description:
          "We shaped ICP Mascrete’s brand presence through strategic branding, website design and print communication, creating a strong and consistent identity across every touchpoint.",
        image: "/icp.png", // Big image path (update this)
      },
      gallery: [
        "/Icp/Icp1.png", // Added your specific image here
      ],
    },
  },
];

export const getProject = (id) => PROJECTS.find((p) => p.id === id);