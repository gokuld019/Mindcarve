"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Outfit, Rethink_Sans } from "next/font/google";
import { PROJECTS, DEFAULT_DETAIL, getProject } from "@/data/portfolioData";

const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--f-outfit" });
const rethink = Rethink_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-rethink" });

const FORM_ENDPOINT = "";
const CONTACT_EMAIL = "info@mindcarve.in";
const PHONE = "+91 7305 940 914";
const ADDRESS = "3rd Floor, KAVERI COMPLEX, 308, Nungambakkam High Rd, Subba Road Avenue, Nungambakkam, Chennai, Tamil Nadu 600034";
const SERVICES = ["Branding", "Print & Digital Collateral", "Development", "SEO", "Digital Marketing", "Corporate & professional video"];
const HEARD_FROM = ["LinkedIn", "Google", "Instagram", "Referral", "Other"];

/* ---------- Athma gallery: /public/Athma-Mental/Athma2.png ... Athma14.png, shown in this order ----------
   Athma1.png is intentionally skipped (removed from the page, the file itself is untouched). */
const ATHMA_GALLERY = Array.from({ length: 13 }, (_, i) => `/Athma-Mental/Athma${i + 2}.png`);

/* ---------- Chettinad gallery: /public/Chettinad/Chettinad-1.png ... Chettinad-16.png, shown in this order ---------- */
const CHETTINAD_GALLERY = Array.from({ length: 16 }, (_, i) => `/Chettinad/Chettinad-${i + 1}.png`);

/* ---------- ICP gallery: /public/Icp/Icp-1.png ... Icp-10.png, shown in this order ---------- */
const ICP_GALLERY = Array.from({ length: 10 }, (_, i) => `/Icp/Icp-${i + 1}.png`);

/* ---------- Staar Homes gallery: /public/Staar-Homes/StaarHomes-1.png ... StaarHomes-9.png (no hyphen between "Staar" and "Homes", capital S), shown in this order ---------- */
const STAAR_GALLERY = Array.from({ length: 9 }, (_, i) => `/Staar-Homes/StaarHomes-${i + 1}.png`);

/* ---------- Madura Inners gallery: /public/Madura-Inners/MaduraInners-1.png ... MaduraInners-13.png, shown in this order ---------- */
const MADURA_GALLERY = Array.from({ length: 13 }, (_, i) => `/Madura-Inners/MaduraInners-${i + 1}.png`);

/* ---------- Kundapuram gallery: /public/Kundapuram/kundapuram-1.png ... kundapuram-7.png, then kundapuram-8.jpg ----------
   File names are lowercase and the 8th file is .jpg, exactly as they appear in the public folder.
   (Linux / Vercel servers are case-sensitive, so these must match the real file names.) */
const KUNDAPURAM_GALLERY = [
  ...Array.from({ length: 7 }, (_, i) => `/Kundapuram/kundapuram-${i + 1}.png`),
  "/Kundapuram/kundapuram-8.jpg",
];

/* project id/title match -> local gallery. Add more projects here the same way. */
const LOCAL_GALLERIES = [
  [/athma/i, ATHMA_GALLERY],
  [/chettinad/i, CHETTINAD_GALLERY],
  [/\bicp\b/i, ICP_GALLERY],
  [/staar/i, STAAR_GALLERY],
  [/madhura|madura/i, MADURA_GALLERY],
  [/kundapuram/i, KUNDAPURAM_GALLERY],
];
const getLocalGallery = (p) => {
  const key = `${p.id} ${p.title}`;
  const hit = LOCAL_GALLERIES.find(([re]) => re.test(key));
  return hit ? hit[1] : null;
};

/* ============================================================
   Responsive system (mobile-first Tailwind, fluid clamp() sizes)
   ------------------------------------------------------------
   Phones     < 640     : 1 column, stacked full-width buttons, 16px inputs
   Tablets    640-1023  : 2 columns for cards / form fields
   Laptops    1024-1279 : 3 next-project cards, single-column contact
   Desktops   1280+     : 4-col meta row, 2-col contact, max 1760px
   (clamp() uses `_` for spaces so Tailwind v3 and v4 both parse it)
   ============================================================ */
const WRAP = "mx-auto w-full max-w-[1660px] px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-16 min-[1700px]:px-20";
/* Everything below the meta row uses this: on large screens it runs exactly from the logo's left edge
   to the Get Started button's right edge (1576px, centred, no side padding). Change 1576 if it's a few px off. */
const WRAP_LOGO = "mx-auto w-full max-w-[1676px] px-4 sm:px-6 md:px-10 lg:px-12 min-[1640px]:px-0";
const Y = "text-[#FEED01]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#FEED01]";
const PANEL = "rounded-[clamp(22px,2.2vw,30px)] bg-[#111216] outline outline-1 -outline-offset-1 outline-white/[.08]";
const LABEL = "text-[13px] font-medium uppercase leading-5 tracking-[.08em] text-[#71717A] sm:text-[14px] lg:text-[15px]";
const VALUE = "mt-2 text-[clamp(16px,15px_+_.3vw,18px)] leading-[1.4] text-[#E4E4E7] sm:mt-3";
/* Divider lines: exactly the same style as the About Us stats (thin line that fades out at both ends).
   LINE_V = vertical on the left of a cell, LINE_H = horizontal on top of a cell (used on phones when cells are stacked). */
const LINE_V = "pointer-events-none absolute bottom-[8%] left-0 top-[8%] w-px bg-gradient-to-b from-transparent via-[#D9D8CB]/45 to-transparent";
const LINE_H = "pointer-events-none absolute left-[8%] right-[8%] top-0 h-px bg-gradient-to-r from-transparent via-[#D9D8CB]/45 to-transparent";
const INPUT =
  "w-full rounded-2xl border border-[#E4E4E7] bg-white px-4 py-[14px] text-[16px] text-black outline-none transition-colors placeholder:text-[#6B7280] focus:border-black focus:ring-4 focus:ring-[#FEED01]/40 sm:px-5 sm:py-4 sm:text-[17px]";
const FLABEL = "mb-2 block text-[15px] font-medium text-black sm:text-[16px]";

/* ---------- Icons ---------- */
function Arrow({ size = 24, color = "#000", sw = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />
    </svg>
  );
}

function Whatsapp({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#34A853" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 005.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92a11.86 11.86 0 00-3.47-8.42zm-8.46 18.33h-.01a9.89 9.89 0 01-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.85 9.85 0 01-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 012.89 7c0 5.45-4.44 9.88-9.89 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

function InfoIcon({ type }) {
  const paths = {
    phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
    mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>),
    pin: (<><path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>),
  };
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FEED01" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[type]}
    </svg>
  );
}

/* Dropdown with our own arrow, so every select lines up the same way in every browser */
function Select({ children, ...props }) {
  return (
    <div className="relative">
      <select {...props} className={`${INPUT} h-[56px] cursor-pointer appearance-none truncate !py-0 !pr-12 sm:h-[60px] sm:!pr-14`}>
        {children}
      </select>
      <svg viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 sm:right-5">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}

function Img({ src, alt = "", className = "" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      // If the file is missing, hide the whole image so no alt text / broken icon shows
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
      className={`block h-auto w-full object-cover ${className}`}
    />
  );
}

/* ============================================================
   "View Project" button (What next? cards)
   - yellow circle with "+" on the left
   - outlined white pill with the label on the right (almost touching the circle)
   - hover: the + rotates 90deg and the circle fades to white, the pill fills yellow
   Uses a NAMED group (group/btn) because the whole card is already a `group`
   (for the image hover), so the button reacts only when the button itself is hovered.
   ============================================================ */
function ViewProjectButton({ href, children }) {
  return (
    <Link
      href={href}
      className="group/btn mt-5 inline-flex items-center gap-2 self-end no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEED01] sm:mt-6"
    >
      <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#FEED01] transition-[transform,translate,scale,rotate,background-color] duration-300 will-change-transform group-hover/btn:rotate-90 group-hover/btn:bg-white sm:h-[38px] sm:w-[38px]">
        <svg viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" aria-hidden="true" className="h-[16px] w-[16px] sm:h-[18px] sm:w-[18px]">
          <path d="M12 4v16M4 12h16" />
        </svg>
      </span>
      <span className="inline-flex h-[34px] items-center whitespace-nowrap rounded-full border border-white/80 px-4 text-[13px] font-medium text-white transition-colors duration-300 group-hover/btn:border-[#FEED01] group-hover/btn:bg-[#FEED01] group-hover/btn:text-black sm:h-[38px] sm:px-5 sm:text-[14px]">
        {children}
      </span>
    </Link>
  );
}

export default function PortfolioDetail({ id }) {
  const project = getProject(id);

  /* ---------- contact form (hooks must run before any early return) ---------- */
  const [form, setForm] = useState({ first: "", last: "", email: "", phone: "", company: "", heard: "LinkedIn", service: "", message: "" });
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // page.js already returns a 404 for unknown ids; this is just a safety net
  if (!project) return null;

  const detail = {
    ...DEFAULT_DETAIL,
    ...(project.detail || {}),
    overview: { ...DEFAULT_DETAIL.overview, ...(project.detail?.overview || {}) },
  };
  const { overview } = detail;
  // Athma / Chettinad / ICP / Staar Homes / Madura Inners / Kundapuram use the images from /public; every other project keeps its own gallery from portfolioData
  const gallery = getLocalGallery(project) || (Array.isArray(detail.gallery) ? detail.gallery : []);
  const [first, ...rest] = project.title.split(" ");

  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProjects = PROJECTS.length > 1
    ? Array.from({ length: Math.min(3, PROJECTS.length - 1) }, (_, i) => PROJECTS[(idx + 1 + i) % PROJECTS.length])
    : [];

  const submit = async (e) => {
    e.preventDefault();
    if (!FORM_ENDPOINT) {
      const body = Object.entries(form).map(([k, v]) => `${k}: ${v}`).join("\n");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Project inquiry from " + form.first)}&body=${encodeURIComponent(body)}`;
      return;
    }
    try {
      setStatus("sending");
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className={`${outfit.variable} ${rethink.variable} overflow-x-hidden bg-black font-[family-name:var(--f-outfit)] text-white antialiased [-webkit-text-size-adjust:100%]`}>
      {/* HERO */}
      <section className="relative pt-[clamp(112px,11vw,200px)]">
        <div aria-hidden="true" className="pointer-events-none absolute -top-10 left-1/2 h-[clamp(220px,30vw,420px)] w-[min(1100px,100%)] -translate-x-1/2 rounded-full bg-[#FEED01]/[.07] blur-[100px]" />

        <div className={`${WRAP} relative`}>
          <span className="inline-flex items-center gap-[10px] rounded-full bg-white/[.04] px-4 py-[5px] text-[clamp(12px,11px_+_.3vw,16px)] font-semibold uppercase leading-[1.5] tracking-[.075em] outline outline-1 -outline-offset-1 outline-white/10 backdrop-blur">
            <i className="h-2 w-2 rounded-full bg-[#FFE600]" />
            Portfolio
          </span>
          <h1 className="mt-4 max-w-[900px] font-[family-name:var(--f-rethink)] text-[clamp(2.1rem,1.2rem_+_3.4vw,4.4rem)] font-bold leading-[1.12] tracking-[-0.02em] [text-wrap:balance]">
            <span className={Y}>{first}</span> {rest.join(" ")}
          </h1>
          <p className="mt-4 max-w-[709px] text-[clamp(16px,14px_+_.6vw,22px)] leading-[1.65] text-[#A0A0A0] [text-wrap:pretty]">
            {project.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            {/* Let's Connect: same design + hover as the About Us button.
                The + circle rotates 90deg and fades yellow -> white; the pill fades white -> yellow. */}
            <Link
              href="/Contactus"
              className={`gap-2 group inline-flex w-full items-center no-underline sm:w-auto ${FOCUS}`}
            >
              <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-[#FEED01] transition-[transform,translate,scale,rotate,background-color] duration-300 will-change-transform group-hover:rotate-90 group-hover:bg-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#000"
                  strokeWidth="2"
                  aria-hidden="true"
                  className="h-[20px] w-[20px]"
                >
                  <path d="M12 4v16M4 12h16" />
                </svg>
              </span>
              <span className="inline-flex h-[52px] flex-1 items-center justify-center whitespace-nowrap rounded-full bg-white px-6 text-[17px] font-medium text-black transition-colors duration-300 group-hover:bg-[#FEED01] sm:flex-none sm:text-[18px]">
                Let’s Connect
              </span>
            </Link>
            {/* Explore Our Works: fills yellow on hover, text + arrow turn black */}
            <Link
              href="/Portfolio"
              className="group/works inline-flex h-[52px] w-full items-center justify-center gap-[10px] rounded-full border border-[#242634] bg-[#111217] px-[33px] text-[17px] font-semibold text-[#D1D5DB] no-underline transition-colors duration-300 hover:border-[#FEED01] hover:bg-[#FEED01] hover:text-black sm:h-[56px] sm:w-auto sm:text-[18px]"
            >
              Explore Our Works
              <span className="text-[#FEED01] transition-colors duration-300 group-hover/works:text-black">
                <Arrow size={16} color="currentColor" sw={2} />
              </span>
            </Link>
          </div>

          {/* META: centred text. 2 col phone, 3 col tablet/laptop, 4 col desktop.
              Divider lines are the same fading lines as the About Us stats:
              vertical between columns on one row, horizontal on top of full-width rows on phones. */}
          <div className="mt-12 grid grid-cols-2 border-t border-white/10 pt-6 text-center sm:mt-14 sm:grid-cols-3 sm:pt-8 lg:mt-[60px] xl:grid-cols-[1fr_1fr_1fr_1.8fr]">
            <div className="relative min-w-0 px-4 py-4">
              <div className={LABEL}>Client</div>
              <div className={VALUE}>{project.title}</div>
            </div>
            <div className="relative min-w-0 px-4 py-4">
              <span aria-hidden="true" className={LINE_V} />
              <div className={LABEL}>Industry</div>
              <div className={VALUE}>{project.industry}</div>
            </div>
            <div className="relative col-span-2 min-w-0 px-4 py-4 sm:col-span-1">
              {/* phone: full row -> horizontal line | 640px+: vertical line */}
              <span aria-hidden="true" className={`${LINE_H} sm:hidden`} />
              <span aria-hidden="true" className={`${LINE_V} max-sm:hidden`} />
              <div className={LABEL}>Duration</div>
              <div className={VALUE}>{project.duration}</div>
            </div>
            <div className="relative col-span-2 min-w-0 px-4 py-4 sm:col-span-3 xl:col-span-1">
              {/* phone: horizontal line | tablet: own row, no line | desktop (xl): vertical line */}
              <span aria-hidden="true" className={`${LINE_H} sm:hidden`} />
              <span aria-hidden="true" className={`${LINE_V} hidden xl:block`} />
              <div className={LABEL}>Deliverables</div>
              <div className={VALUE}>{project.deliverables}</div>
            </div>
          </div>
        </div>
      </section>

      {/* BIG IMAGE & DESCRIPTION SECTION (no background box; image runs from the logo's left edge to the Get Started button's right edge) */}
      <section className="pt-[clamp(56px,6vw,100px)]">
        <div className={WRAP_LOGO}>
          <div className="flex flex-col items-center">
            <div className="flex w-full justify-center">
              <Img
                src={overview.image}
                alt={`${project.title} overview`}
                className="w-full rounded-2xl object-contain sm:rounded-3xl"
              />
            </div>

            <div className="mt-10 max-w-[800px] text-center sm:mt-14 lg:mt-16">
              <div className="text-[12px] font-bold uppercase tracking-[.1em] text-[#FEED01] sm:text-[14px]">
                {overview.eyebrow}
              </div>
              <h2 className="mt-3 font-[family-name:var(--f-rethink)] text-[clamp(1.75rem,1.1rem_+_2vw,2.875rem)] font-bold leading-[1.18] tracking-[-0.01em] [text-wrap:balance] sm:mt-4">
                {overview.title}
              </h2>
              <p className="mt-4 text-[clamp(16px,14px_+_.6vw,20px)] leading-[1.65] text-[#A0A0A0] [text-wrap:pretty] sm:mt-6">
                {overview.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY: single column (1 per row), in array order. Missing images hide themselves. */}
      {gallery.length > 0 && (
        <section className="pt-[clamp(56px,6vw,100px)]">
          <div className={`${WRAP_LOGO} flex flex-col gap-4 sm:gap-6 lg:gap-[30px]`}>
            {gallery.map((src, i) => (
              <Img
                key={src}
                src={src}
                alt={`${project.title} design ${i + 1}`}
                className={`rounded-2xl sm:rounded-3xl ${src === "/Athma-Mental/Athma3.png" ? "mx-auto max-w-[1100px]" : ""}`}
              />
            ))}
          </div>
        </section>
      )}

      {/* WHAT NEXT */}
      {nextProjects.length > 0 && (
        <section className="pt-[clamp(32px,3vw,48px)]">
          <div className={WRAP_LOGO}>
            <div className="border-t border-[#272726] pt-10 sm:pt-12">
              <div className="flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[.06em] text-[#A1A1AA] sm:text-[18px]">
                <i className="h-[6px] w-[6px] rounded-full bg-[#FEED01]" />Next Project
              </div>
              <h2 className="mt-3 text-[clamp(1.75rem,1.1rem_+_2vw,2.875rem)] font-medium leading-[1.1] tracking-[-0.01em]">What next?</h2>
            </div>

            {/* phone 1 col | tablet 2 col (last card centred) | laptop+ 3 col */}
            <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-8 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-[clamp(20px,2vw,30px)]">
              {nextProjects.map((p) => (
                <div
                  key={p.id}
                  className={`${PANEL} group flex flex-col justify-between p-4 transition-all duration-300 hover:-translate-y-1 hover:outline-[#FEED01]/40 sm:p-6 lg:min-h-[clamp(520px,40vw,608px)] lg:p-[clamp(20px,1.8vw,30px)] md:max-lg:last:col-span-2 md:max-lg:last:mx-auto md:max-lg:last:w-[calc(50%-12px)]`}
                >
                  {/* image box: black by default, the yellow gradient fades in only when the card is hovered */}
                  <div className="relative isolate flex items-center justify-center overflow-hidden rounded-[16px] bg-[linear-gradient(151deg,#1B1C20,#0A0A0C)] p-5 sm:rounded-[20px] sm:p-[30px]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(179deg,#FEED01,#000)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <Img src={p.image} alt={p.title} className="aspect-[348/260] rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-5 sm:mt-6">
                    <h3 className="text-[clamp(1.2rem,1.1rem_+_.4vw,1.5rem)] leading-[1.4]">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.75] text-[#A3A3A3] sm:text-[16px]">{p.description}</p>
                  </div>
                  <ViewProjectButton href={`/Portfolio/${p.id}`}>View Project</ViewProjectButton>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-24 pt-[clamp(40px,4vw,70px)]">
        <div className={WRAP_LOGO}>
          <div className="border-t border-[#272726] pt-12 sm:pt-16 lg:pt-20" />
          <div className="grid grid-cols-1 items-start gap-10 sm:gap-12 xl:grid-cols-[minmax(0,548px)_minmax(0,1fr)] xl:gap-[clamp(32px,5vw,84px)]">
            {/* left */}
            <div className="min-w-0">
              <h2 className="font-[family-name:var(--f-rethink)] text-[clamp(2.2rem,1.4rem_+_2.6vw,3.75rem)] font-bold capitalize leading-[1.05] tracking-[-0.02em]">
                Let&apos;s Get In Touch
              </h2>
              <p className="mt-5 max-w-[548px] text-[clamp(16px,14px_+_.6vw,20px)] leading-[1.55] text-[#9CA3AF] [text-wrap:pretty] sm:mt-6">
                Have something exciting in mind? We&apos;re all ears! Share your ideas, challenges or ambitions, and let&apos;s discover what we can create together.
              </p>

              <div className="mt-7 flex max-w-[469px] flex-col gap-3 sm:mt-8 sm:gap-5 md:max-w-[560px] xl:max-w-[469px]">
                <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={`flex items-center gap-4 rounded-2xl border border-[#272736] bg-[#111118] p-4 no-underline transition-colors hover:border-[#FEED01]/50 sm:p-5 ${FOCUS}`}>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#272736] bg-[#1A1A24]"><InfoIcon type="phone" /></span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-semibold uppercase tracking-[.05em] text-[#9CA3AF]">Phone Number</span>
                    <span className="block text-[clamp(16px,15px_+_.3vw,18px)] font-semibold leading-7 text-white">{PHONE}</span>
                  </span>
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} className={`flex items-center gap-4 rounded-2xl border border-[#272736] bg-[#111118] p-4 no-underline transition-colors hover:border-[#FEED01]/50 sm:p-5 ${FOCUS}`}>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#272736] bg-[#1A1A24]"><InfoIcon type="mail" /></span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-semibold uppercase tracking-[.05em] text-[#9CA3AF]">Direct Inquiries</span>
                    <span className="block break-words text-[clamp(16px,15px_+_.3vw,18px)] font-semibold leading-7 text-white">{CONTACT_EMAIL}</span>
                  </span>
                </a>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-[#272736] bg-[#111118]/60 p-4 text-[14px] font-medium sm:p-5">
                  <i className="h-[10px] w-[10px] shrink-0 rounded-full bg-[#34A853]" />
                  <span className="text-[#D1D5DB]">Office Hours:</span>
                  <span className="text-[#9CA3AF]">Mon - Sat: 10:00 AM - 7:00 PM IST</span>
                </div>
              </div>

              <div className="mt-9 max-w-[521px] sm:mt-10">
                <div className="text-[clamp(16px,14px_+_.6vw,22px)] font-semibold uppercase tracking-[.043em] text-[#FFE600]">Head Office</div>
                <div className="mt-3 text-[clamp(20px,18px_+_.6vw,25px)] font-bold">Mind Carve</div>
                <div className="mt-3"><InfoIcon type="pin" /></div>
                <p className="mt-3 text-[clamp(16px,14px_+_.6vw,20px)] leading-[1.6] text-[#D1D5DB]">{ADDRESS}</p>
              </div>

              <div className="mt-9 max-w-[548px] border-t border-[#272736] pt-9 sm:mt-10 sm:pt-10">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Mind Carve " + ADDRESS)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-between gap-4 rounded-[20px] border border-[#272736] bg-[#171722] p-5 text-[clamp(16px,14px_+_.6vw,20px)] font-bold text-white no-underline transition-colors hover:border-[#FEED01]/50 sm:p-6 ${FOCUS}`}
                >
                  Open in Google Maps <Arrow size={28} color="#FEED01" sw={2} />
                </a>
              </div>
            </div>

            {/* right: form */}
            <div className="relative min-w-0">
              <span className="absolute -top-[14px] right-4 z-[1] rounded-full bg-[#FFE600] px-3 py-1 text-[12px] font-medium text-black shadow-sm sm:-top-[18px] sm:right-6 sm:text-[14px]">
                PROJECT INQUIRY
              </span>
              <form onSubmit={submit} className="rounded-[clamp(20px,2vw,24px)] border border-[#272736] bg-white p-5 pt-8 text-black sm:p-8 sm:pt-10 lg:p-[clamp(32px,4vw,54px)]">
                <h3 className="font-[family-name:var(--f-rethink)] text-[clamp(2rem,1.2rem_+_3vw,4rem)] font-bold leading-[1.08] tracking-[-0.02em]">
                  Got Ideas?<br />Let’s team up.
                </h3>
                <p className="mt-4 text-[16px] leading-[1.5] text-[#6B7280] sm:mt-5 sm:text-[18px]">
                  Fill out the form below and we will tailor our response with case studies and timelines.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-x-[27px] gap-y-5 sm:mt-8 sm:grid-cols-2 sm:gap-y-6">
                  <div>
                    <label className={FLABEL} htmlFor="first">First Name <span className="text-[#ED2224]">*</span></label>
                    <input id="first" required autoComplete="given-name" value={form.first} onChange={set("first")} className={INPUT} placeholder="e.g. Alex" />
                  </div>
                  <div>
                    <label className={FLABEL} htmlFor="last">Last Name</label>
                    <input id="last" autoComplete="family-name" value={form.last} onChange={set("last")} className={INPUT} placeholder="e.g. Smith" />
                  </div>
                  <div>
                    <label className={FLABEL} htmlFor="email">E-Mail Id <span className="text-[#ED2224]">*</span></label>
                    <input id="email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={INPUT} placeholder="e.g. alex@company.com" />
                  </div>
                  <div>
                    <label className={FLABEL} htmlFor="phone">Phone Number <span className="text-[#ED2224]">*</span></label>
                    <input id="phone" type="tel" required autoComplete="tel" value={form.phone} onChange={set("phone")} className={INPUT} placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div>
                    <label className={FLABEL} htmlFor="company">Company Name <span className="text-[#ED2224]">*</span></label>
                    <input id="company" required autoComplete="organization" value={form.company} onChange={set("company")} className={INPUT} placeholder="e.g. Acme Inc." />
                  </div>
                  <div>
                    <label className={FLABEL} htmlFor="heard">How Did you hear About Us</label>
                    <Select id="heard" value={form.heard} onChange={set("heard")}>
                      {HEARD_FROM.map((h) => <option key={h}>{h}</option>)}
                    </Select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className={FLABEL} htmlFor="service">Select Services <span className="text-[#ED2224]">*</span></label>
                    <Select id="service" required value={form.service} onChange={set("service")}>
                      <option value="" disabled>Select a service you need...</option>
                      {SERVICES.map((s) => <option key={s}>{s}</option>)}
                    </Select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className={FLABEL} htmlFor="message">Your Query / Project Scope</label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={set("message")}
                      className={`${INPUT} resize-y`}
                      placeholder="Tell us about your project goals, deliverables, timeline, or inquiry..."
                    />
                  </div>
                </div>

                <div className="mt-7 flex items-center gap-2 sm:mt-8">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-black sm:h-[69px] sm:w-[69px]">
                    <Arrow size={26} color="#FEED01" sw={2} />
                  </span>
                  <button
                    type="submit"
                    disabled={status === "sending" || status === "sent"}
                    className={`h-14 min-w-0 flex-1 cursor-pointer rounded-full border-0 bg-[#FEED01] px-4 text-[17px] font-medium text-black transition-colors hover:bg-[#f5e300] disabled:cursor-not-allowed disabled:opacity-60 sm:h-[75px] sm:text-[19px] ${FOCUS} focus-visible:outline-black`}
                  >
                    {status === "sending" ? "Sending..." : status === "sent" ? "Message sent" : "Send Us A Message"}
                  </button>
                </div>
                {status === "sent" && <p className="mt-4 text-[16px] text-[#34A853]">Thanks! We&apos;ll get back to you within 24 - 48 hours.</p>}
                {status === "error" && <p className="mt-4 text-[16px] text-[#ED2224]">Something went wrong. Please try again or email {CONTACT_EMAIL}.</p>}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA: panel with the dotted background image (same as CtaBannerSection, /public/cta-bg.png) */}
      <section className="pt-[clamp(56px,6vw,100px)] text-center">
        <div className={WRAP_LOGO}>
          <div className="border-t border-[#272726] pb-[clamp(24px,3.2vw,60px)] pt-[clamp(24px,3.2vw,60px)]">
            <div className="relative isolate flex min-h-[clamp(420px,110vw,520px)] items-center justify-center overflow-hidden rounded-[clamp(20px,2.4vw,40px)] bg-black px-3 py-[clamp(48px,6vw,100px)] outline outline-1 -outline-offset-1 outline-white/[.08] sm:min-h-[clamp(440px,56vw,540px)] sm:px-8 lg:min-h-[clamp(460px,42vw,640px)] 2xl:min-h-[clamp(560px,38vw,720px)]">
              <Image
                src="/cta-bg.png"
                alt=""
                fill
                sizes="(max-width: 1760px) 100vw, 1568px"
                className="object-cover object-center"
                aria-hidden="true"
                priority={false}
              />

              {/* Dark overlay keeps text readable on any image and any screen */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/60" />

              {/* Soft brand glow */}
              <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[clamp(240px,45vw,520px)] w-[clamp(240px,45vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FEED01]/[.07] blur-[100px]" />

              <div className="relative z-10 flex w-full flex-col items-center">
                <span className="inline-block rounded-full bg-[#FEED01] px-[17px] py-[7px] text-[14px] font-medium leading-5 text-black sm:text-[16px]">
                  Change starts here!
                </span>
                <h2 className="mx-auto mt-5 max-w-[748px] font-[family-name:var(--f-rethink)] text-[clamp(2rem,1.3rem_+_2.4vw,3.8rem)] font-bold leading-[1.1] tracking-[-0.02em] [text-wrap:balance]">
                  Build a <span className={Y}>Brand</span> Beyond the Logo.
                </h2>
                <p className="mx-auto mb-8 mt-5 max-w-[658px] text-[clamp(16px,14px_+_.4vw,20px)] leading-[1.7] text-[#989898] [text-wrap:pretty] sm:mb-10 sm:mt-7">
                  From the way your brand speaks to the way people experience it, let&apos;s create work that gives people something worth noticing.
                </p>
                {/* MOBILE ONLY (< 640px): yellow pill + dark WhatsApp pill, side by side */}
                <div className="flex w-full flex-wrap items-center justify-center gap-2 sm:hidden">
                  <Link
                    href="/Contactus"
                    className={`inline-flex h-[52px] items-center justify-center whitespace-nowrap rounded-full border border-[#FEED01] bg-[#FEED01] px-[clamp(18px,5.3vw,30px)] text-[13px] font-semibold leading-none text-black no-underline shadow-[0_8px_30px_rgba(254,237,1,0.28)] ${FOCUS}`}
                  >
                    Start your Project
                  </Link>

                  <a
                    href="https://wa.me/917305940914"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#3A3A3A] bg-[#141414] px-[clamp(18px,5.3vw,30px)] text-[13px] font-bold leading-none text-white no-underline ${FOCUS}`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="#34A853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
                      <path d="M3 21l1.65-3.8a9 9 0 113.4 2.9L3 21" />
                      <path d="M9 10a.5.5 0 001 0V9a.5.5 0 00-1 0v1a5 5 0 005 5h1a.5.5 0 000-1h-1a.5.5 0 000 1" />
                    </svg>
                    <span>WhatsApp Us</span>
                  </a>
                </div>

                {/* TABLET + DESKTOP: same design + transitions as the About page */}
                <div className="hidden sm:flex sm:w-auto sm:flex-row sm:items-center sm:justify-center sm:gap-4">
                  <Link
                    href="/Contactus"
                    className={`group inline-flex w-full max-w-[340px] items-center justify-center gap-2 no-underline sm:w-auto sm:max-w-none ${FOCUS}`}
                  >
                    <span className="grid h-[48px] w-[48px] shrink-0 place-items-center rounded-full bg-[#FEED01] transition-[transform,rotate] duration-300 will-change-transform group-hover:rotate-90 xl:h-[50px] xl:w-[50px]">
                      <svg viewBox="0 0 22 22" fill="none" stroke="#000" strokeWidth="1.8" aria-hidden="true" className="h-5 w-5">
                        <path d="M11 3v16M3 11h16" />
                      </svg>
                    </span>
                    <span className="inline-flex h-[48px] flex-1 items-center justify-center whitespace-nowrap rounded-full border border-white bg-black px-6 text-[15px] font-medium text-white transition-colors duration-200 group-hover:bg-white group-hover:text-black sm:flex-none xl:h-[50px] xl:text-[16px]">
                      Start your Free Project
                    </span>
                  </Link>

                  {/* WhatsApp: lifts up with a soft green shadow on hover */}
                  <a
                    href="https://wa.me/917305940914"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex h-[52px] w-full max-w-[340px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-[30px] text-[15px] font-semibold text-[#34A853] no-underline transition-[transform,translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(52,168,83,0.22)] sm:w-auto sm:max-w-none xl:h-[54px] xl:text-[15.5px] ${FOCUS}`}
                  >
                    <Whatsapp size={20} />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}