// Shared by /Portfolio (list) and /Portfolio/[id] (detail).
// To add a project: add one object to PROJECTS. Both pages pick it up.
// Any field inside `detail` overrides DEFAULT_DETAIL for that project only.

const ph = (w, h) => `https://placehold.co/${w}x${h}`;

// Athma images: public/Athma/Athma1.png ... Athma32.png
const a = (n) => `/Athma/Athma${n}.png`;

// Builds a gallery list: seq("Icp", "Icp", 13) -> /Icp/Icp-1.png ... /Icp/Icp-13.png
// When you add more images to a folder, just raise the count.
// File names are case-sensitive on hosts like Vercel, so they must match exactly.
const seq = (folder, prefix, count, ext = "png") =>
  Array.from({ length: count }, (_, i) => `/${folder}/${prefix}-${i + 1}.${ext}`);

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
    image: "/Athma.png",
    featured: true,

    detail: {
      overview: {
        eyebrow: "Brand & Digital Presence", // small yellow text
        title: "Trust and Hope, Designed", // big heading
        description:
          "For over 33 years Athma has offered compassionate mental healthcare. We built a brand and web presence that feels warm, credible and easy to approach.", // paragraph
        image: "/Athma-big.png", // big image (public/Athma-big.png)
      },
      gallery: [
        // The a(1) image was here and has been removed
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
    image: "/chettinad.png",

    detail: {
      overview: {
        eyebrow: "Brand System",
        title: "Built on a Strong Foundation",
        description:
          "A complete brand system and print collateral that carry the strength and reliability of Chettinad Cement across every touchpoint. We focused on a bold visual language, consistent typography, and collateral that keeps the brand recognisable on site and in print.",
        image: "/chettinad1.png", // Big image path
      },
      // public/Chettinad/Chettinad-1.png ... Chettinad-20.png
      gallery: seq("Chettinad", "Chettinad", 20),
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
    image: "/staar-homes-new.png",

    detail: {
      overview: {
        eyebrow: "Real Estate Identity",
        title: "Homes With a Distinct Identity",
        description:
          "A refined brand and website that presents Staar Homes projects with the quality and confidence buyers look for. We focused on architectural elegance, clean typography, and a seamless digital experience.",
        image: "/staar-homes.png", // Big image path
      },
      // public/Staar-Homes/StaarHomes-1.png ... StaarHomes-9.png
      gallery: seq("Staar-Homes", "StaarHomes", 9),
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
    image: "/Madura.png",

    detail: {
      overview: {
        eyebrow: "Packaging & Collateral",
        title: "A Brand Story You Can Hold",
        description:
          "Thoughtful packaging and printed collateral that carry the Madhura Inners personality from shelf to customer. The design combines tactile materials with a vibrant visual language to create an unforgettable unboxing experience.",
        image: "/Madura-Inners1.png", // Big image path
      },
      // public/Madura-Inners/MaduraInners-1.png ... MaduraInners-10.png
      gallery: seq("Madura-Inners", "MaduraInners", 10),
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
    image: "/Icp-new.png",

    detail: {
      overview: {
        eyebrow: "Industrial Identity",
        title: "Engineered to Stand Out",
        description:
          "A confident industrial identity, website and print set that positions ICP Mascrete as a trusted name in its field. We focused on a strong visual presence, clear communication of products and capabilities, and a consistent look across digital and print.",
        image: "/icp.png", // Big image path
      },
      // public/Icp/Icp-1.png ... Icp-13.png
      gallery: seq("Icp", "Icp", 13),
    },
  },

  // ---- KUNDAPURAM ----
  // Edit industry / duration / deliverables / texts below to match the real project.
  {
    id: "kundapuram",
    title: "Kundapuram",
    badge: "Brand Identity & Collateral",
    text: "Designing an Identity With Character",
    description: "A distinctive brand identity and creative collateral crafted for Kundapuram.",
    industry: "Branding",
    duration: "4 weeks",
    deliverables: "Branding, Printing",
    tools: ["Photoshop", "Illustrator", "CorelDraw"],
    tags: ["Branding", "Printing"],
    // Card thumbnail on /Portfolio. Uses the big image for now;
    // later you can drop a dedicated one in public/Clients/ and change this path.
    image: "/kundapuram-new.png",

    detail: {
      overview: {
        eyebrow: "Brand Identity",
        title: "A Brand Built to Be Remembered",
        description:
          "A cohesive brand identity and collateral set that gives Kundapuram a confident, recognisable presence. We focused on a strong visual language, consistent typography and thoughtfully designed touchpoints across print and digital.",
        image: "/kundapuram.png",
      },
      // public/Kundapuram/kundapuram-1.png ... kundapuram-7.png (file names are lowercase)
      gallery: seq("Kundapuram", "kundapuram", 7),
    },
  },

  // ---- ANCIPS ----
  // Edit industry / duration / deliverables / texts below to match the real project.
   {
    id: "ancips",
    title: "ANCIPS",
    badge: "Brand Identity & Collateral",
    text: "Annual National Conference of the Indian Psychiatric Society",
    description:
      "We brought the vision of ANCIPS to life through thoughtful creative direction, building a distinctive visual identity that reflects its academic legacy and progressive outlook.",
    industry: "Branding",
    duration: "4 weeks",
    deliverables: "Branding, Printing",
    tools: ["Photoshop", "Illustrator", "CorelDraw"],
    tags: ["Branding", "Printing"],
    // Card thumbnail on /Portfolio: put the file in public/Ancips.png
    image: "/Ancips.png",

    detail: {
      overview: {
        eyebrow: "ANCIPS",
        title: "Creative Concept & Design Systems",
        description:
          "Our creative process blends strategic thinking, visual storytelling and purposeful design to create an identity that captures the essence of the conference.",
        image: "/Ancips/Ancips.png", // Big image path: public/Ancips/Ancips.png
      },
      // public/Ancips/Ancips-1.png ... Ancips-10.png (raise the count to match your files)
      gallery: seq("Ancips", "Ancips", 10),
    },
  },

  {
    id: "carvespace",
    title: "CarveSpace",
    badge: "Brand Identity & Collateral",
    text: "Interior Design & Construction",
    description:
      "We gave CarveSpace a stronger voice in the digital space, bringing its design philosophy and construction expertise into the spotlight through thoughtful storytelling and a distinct online presence.",
    industry: "Branding",
    duration: "4 weeks",
    deliverables: "Branding, Printing",
    tools: ["Photoshop", "Illustrator", "CorelDraw"],
    tags: ["Branding", "Printing"],
    // Card thumbnail on /Portfolio: put the file in public/carvespace-thumb.png
    image: "/carvespace-thumb.png",

    detail: {
      overview: {
        eyebrow: "CarveSpace",
        title: "Creative Storytelling & Audience Connection",
        description:
          "Our work centred on uncovering what makes CarveSpace distinctive and translating its craftsmanship, design sensibility and vision into stories that resonate with the right audience.",
        image: "/carvespace.png", // Big image path: public/carvespace.png
      },
      // public/carvespace/carvespace-1.png ... carvespace-8.png (raise the count to match your files)
      gallery: seq("carvespace", "carvespace", 8),
    },
  },
];

export const getProject = (id) => PROJECTS.find((p) => p.id === id);