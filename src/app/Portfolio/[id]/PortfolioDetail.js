"use client";

import { useState } from "react";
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

/* ---------- Athma gallery: /public/Athma-Mental/Athma1.png ... Athma14.png, shown in this order ---------- */
const ATHMA_GALLERY = Array.from({ length: 14 }, (_, i) => `/Athma-Mental/Athma${i + 1}.png`);

/* ---------- Chettinad gallery: /public/Chettinad/Chettinad-1.png ... Chettinad-16.png, shown in this order ---------- */
const CHETTINAD_GALLERY = Array.from({ length: 16 }, (_, i) => `/Chettinad/Chettinad-${i + 1}.png`);

/* ---------- ICP gallery: /public/Icp/Icp-1.png ... Icp-10.png, shown in this order ---------- */
const ICP_GALLERY = Array.from({ length: 10 }, (_, i) => `/Icp/Icp-${i + 1}.png`);

/* ---------- Staar Homes gallery: /public/Staar-Homes/staar-Homes-1.png ... staar-Homes-9.png (lowercase "s" in the file names), shown in this order ---------- */
const STAAR_GALLERY = Array.from({ length: 9 }, (_, i) => `/Staar-Homes/staar-Homes-${i + 1}.png`);

/* ---------- Madura Inners gallery: /public/Madura-Inners/MaduraInners-1.png ... MaduraInners-13.png, shown in this order ---------- */
const MADURA_GALLERY = Array.from({ length: 13 }, (_, i) => `/Madura-Inners/MaduraInners-${i + 1}.png`);

/* project id/title match -> local gallery. Add more projects here the same way. */
const LOCAL_GALLERIES = [
  [/athma/i, ATHMA_GALLERY],
  [/chettinad/i, CHETTINAD_GALLERY],
  [/\bicp\b/i, ICP_GALLERY],
  [/staar/i, STAAR_GALLERY],
  [/madhura|madura/i, MADURA_GALLERY],
];
const getLocalGallery = (p) => {
  const key = `${p.id} ${p.title}`;
  const hit = LOCAL_GALLERIES.find(([re]) => re.test(key));
  return hit ? hit[1] : null;
};

const NEXT_BG = [
  "bg-[linear-gradient(45deg,#F76503,#FC7205)]",
  "bg-[linear-gradient(45deg,#042461,#0C48C4)]",
  "bg-[linear-gradient(45deg,#F76503,#FC7205)]",
];

/* ---------- shared Tailwind class strings ---------- */
const WRAP = "mx-auto max-w-[1728px] px-20 max-[1100px]:px-8 max-[640px]:px-4";
const Y = "text-[#FEED01]";
const CIRCLE = "flex shrink-0 items-center justify-center rounded-full bg-[#FEED01]";
const BTN = "inline-flex items-center justify-center gap-[10px] whitespace-nowrap rounded-full border font-medium no-underline";
const PANEL = "rounded-[30px] bg-[#111216] outline outline-[1.27px] -outline-offset-[1.27px] outline-white/[.08]";
const LABEL = "text-[16px] uppercase leading-5 text-[#71717A]";
const VALUE = "mt-3 text-[18px] leading-[1.4] text-[#E4E4E7]";
const INPUT =
  "w-full rounded-2xl border border-[#E4E4E7] bg-white px-5 py-4 text-[17px] text-black outline-none placeholder:text-[#6B7280] focus:border-black";
const FLABEL = "mb-2 block text-[16px] font-medium text-black";

function Arrow({ size = 24, color = "#000", sw = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />
    </svg>
  );
}

function Whatsapp({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#34A853" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21l1.6-4.6A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1z" />
      <path d="M9 9c0 3 3 6 6 6l1.2-1.4-2-1-1 .6c-.8-.4-1.6-1.2-2-2l.6-1-1-2z" />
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

const toolCode = (name) =>
  name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

function ToolTile({ name }) {
  return (
    <div className="flex h-[76px] w-[58px] flex-col items-center gap-[7px] rounded-[5px] border border-[#3F3F46] bg-[#27272A] px-[9px] pt-[6px]">
      <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[4px] bg-white text-[11px] font-bold text-black">
        {toolCode(name)}
      </span>
      <span className="text-center text-[9px] leading-[11px] text-[#D4D4D8]">{name}</span>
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
  // Athma / Chettinad / ICP / Staar Homes / Madura Inners use the images from /public; every other project keeps its own gallery from portfolioData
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
    <main className={`${outfit.variable} ${rethink.variable} overflow-x-hidden bg-black font-[family-name:var(--f-outfit)] text-white`}>
      {/* HERO */}
      <section className="pt-[clamp(150px,11vw,200px)] max-[640px]:pt-32">
        <div className={WRAP}>
          <span className="inline-flex items-center gap-[10px] rounded-full bg-white/[.04] px-4 py-[5px] text-[16px] font-semibold uppercase leading-4 tracking-[.075em] outline outline-[1.35px] -outline-offset-[1.35px] outline-white/10">
            <i className="h-2 w-2 rounded-full bg-[#FFE600]" />Portfolio
          </span>
          <h1 className="mt-4 max-w-[900px] font-[family-name:var(--f-rethink)] text-[70px] font-bold leading-[1.15] max-[1100px]:text-[54px] max-[640px]:text-[36px]">
            <span className={Y}>{first}</span> {rest.join(" ")}
          </h1>
          <p className="mt-4 max-w-[709px] text-[22px] leading-[36px] text-[#A0A0A0] max-[640px]:text-[17px] max-[640px]:leading-7">
            {project.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/Contactus" className="flex items-center gap-2 no-underline">
              <span className={`${CIRCLE} h-[52px] w-[52px]`}><Arrow size={22} /></span>
              <span className="rounded-full border border-white px-[26px] py-[13px] text-[18px] font-medium">Let’s Connect</span>
            </Link>
            <Link
              href="/Portfolio"
              className="inline-flex h-[60px] items-center gap-[10px] rounded-full border border-[#242634] bg-[#111217] px-[33px] text-[18px] font-semibold text-[#D1D5DB] no-underline"
            >
              Explore Our Works <Arrow size={16} color="#FEED01" sw={2} />
            </Link>
          </div>

          {/* META */}
          <div className="mt-[60px] grid grid-cols-[1fr_1fr_1fr_1.6fr_2fr] gap-8 border-t-[1.27px] border-white/10 pt-10 max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">
            <div>
              <div className={LABEL}>Client</div>
              <div className={VALUE}>{project.title}</div>
            </div>
            <div>
              <div className={LABEL}>Industry</div>
              <div className={VALUE}>{project.industry}</div>
            </div>
            <div>
              <div className={LABEL}>Duration</div>
              <div className={VALUE}>{project.duration}</div>
            </div>
            <div>
              <div className={LABEL}>Deliverables</div>
              <div className={VALUE}>{project.deliverables}</div>
            </div>
            <div>
              <div className={LABEL}>Tools</div>
              <div className="mt-4 flex flex-wrap gap-[9px]">
                {project.tools.map((t) => <ToolTile key={t} name={t} />)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BIG IMAGE & DESCRIPTION SECTION */}
      <section className="pt-[clamp(60px,6vw,100px)]">
        <div className={WRAP}>
          <div className="flex flex-col items-center">
            <div className="relative flex w-full justify-center overflow-hidden rounded-[32px] bg-[#111216] p-4 shadow-2xl outline outline-[1.27px] -outline-offset-[1.27px] outline-white/[.08] md:p-12 lg:p-20">
              <Img
                src={overview.image}
                alt={`${project.title} overview`}
                className="w-full max-w-[1200px] rounded-xl object-contain"
              />
            </div>

            <div className="mt-16 max-w-[800px] text-center">
              <div className="text-[14px] font-bold uppercase tracking-[.1em] text-[#FEED01]">
                {overview.eyebrow}
              </div>
              <h2 className="mt-4 font-[family-name:var(--f-rethink)] text-[46px] font-bold leading-[1.2] max-[640px]:text-[34px]">
                {overview.title}
              </h2>
              <p className="mt-6 text-[20px] leading-[1.6] text-[#A0A0A0] max-[640px]:text-[17px]">
                {overview.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY: single column (1 per row), in array order. Missing images hide themselves. */}
      {gallery.length > 0 && (
        <section className="pt-[clamp(60px,6vw,100px)]">
          <div className={`${WRAP} flex flex-col gap-[30px] max-[640px]:gap-6`}>
            {gallery.map((src, i) => (
              <Img key={src} src={src} alt={`${project.title} design ${i + 1}`} className="rounded-3xl" />
            ))}
          </div>
        </section>
      )}

      {/* WHAT NEXT */}
      {nextProjects.length > 0 && (
        <section className="pt-[clamp(80px,9vw,150px)]">
          <div className={WRAP}>
            <div className="border-t-[1.32px] border-[#272726] pt-12">
              <div className="flex items-center gap-2 text-[18px] font-semibold uppercase text-[#A1A1AA]">
                <i className="h-[6px] w-[6px] rounded-full bg-[#FEED01]" />Next Project
              </div>
              <h2 className="mt-3 text-[46px] font-medium leading-[1.1] max-[640px]:text-[34px]">What next?</h2>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-[30px] max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">
              {nextProjects.map((p, i) => (
                <div key={p.id} className={`${PANEL} flex min-h-[608px] flex-col justify-between p-[30px]`}>
                  <div className={`${NEXT_BG[i % NEXT_BG.length]} flex items-center justify-center overflow-hidden rounded-[20px] p-[30px]`}>
                    <Img src={p.image} alt={p.title} className="aspect-[348/260] rounded-lg object-contain" />
                  </div>
                  <div className="mt-6">
                    <h3 className="text-[24px] leading-[1.5]">{p.title}</h3>
                    <p className="mt-2 text-[16px] leading-[1.8] text-[#A3A3A3]">{p.description}</p>
                  </div>
                  <Link
                    href={`/Portfolio/${p.id}`}
                    className="mt-6 inline-flex items-center gap-[10px] self-end rounded-full border border-[#FEED01] px-[26px] py-[10px] text-[16px] font-medium text-white no-underline"
                  >
                    View Project <Arrow size={14} color="#fff" sw={2} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CONTACT */}
      <section id="contact" className="pt-[clamp(80px,9vw,150px)]">
        <div className={WRAP}>
          <div className="border-t-[1.32px] border-[#272726] pt-[80px]" />
          <div className="grid grid-cols-[548px_1fr] items-start gap-[clamp(32px,5vw,84px)] max-[1100px]:grid-cols-1">
            {/* left */}
            <div>
              <h2 className="font-[family-name:var(--f-rethink)] text-[60px] font-bold capitalize leading-[1.03] max-[640px]:text-[38px]">
                Let&apos;s Get In Touch
              </h2>
              <p className="mt-6 max-w-[548px] text-[20px] leading-[1.425] text-[#9CA3AF]">
                Have something exciting in mind? We&apos;re all ears! Share your ideas, challenges or ambitions, and let&apos;s discover what we can create together.
              </p>

              <div className="mt-8 flex max-w-[469px] flex-col gap-5">
                <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-4 rounded-2xl border border-[#272736] bg-[#111118] p-5 no-underline">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#272736] bg-[#1A1A24]"><InfoIcon type="phone" /></span>
                  <span>
                    <span className="block text-[12px] font-semibold uppercase tracking-[.05em] text-[#9CA3AF]">Phone Number</span>
                    <span className="block text-[18px] font-semibold leading-7 text-white">{PHONE}</span>
                  </span>
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-4 rounded-2xl border border-[#272736] bg-[#111118] p-5 no-underline">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#272736] bg-[#1A1A24]"><InfoIcon type="mail" /></span>
                  <span>
                    <span className="block text-[12px] font-semibold uppercase tracking-[.05em] text-[#9CA3AF]">Direct Inquiries</span>
                    <span className="block text-[18px] font-semibold leading-7 text-white">{CONTACT_EMAIL}</span>
                  </span>
                </a>
                <div className="flex items-center gap-3 rounded-2xl border border-[#272736] bg-[#111118]/60 p-5 text-[14px] font-medium">
                  <i className="h-[10px] w-[10px] shrink-0 rounded-full bg-[#34A853]" />
                  <span className="text-[#D1D5DB]">Office Hours:</span>
                  <span className="text-[#9CA3AF]">Mon - Sat: 10:00 AM - 7:00 PM IST</span>
                </div>
              </div>

              <div className="mt-10 max-w-[521px]">
                <div className="text-[22px] font-semibold uppercase tracking-[.043em] text-[#FFE600]">Head Office</div>
                <div className="mt-3 text-[25px] font-bold">MindCarve</div>
                <div className="mt-3"><InfoIcon type="pin" /></div>
                <p className="mt-3 text-[20px] leading-[1.6] text-[#D1D5DB]">{ADDRESS}</p>
              </div>

              <div className="mt-10 max-w-[548px] border-t-[1.69px] border-[#272736] pt-10">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Mindcarve " + ADDRESS)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-[20px] border border-[#272736] bg-[#171722] p-6 text-[20px] font-bold text-white no-underline"
                >
                  Open in Google Maps <Arrow size={28} color="#FEED01" sw={2} />
                </a>
              </div>
            </div>

            {/* right: form */}
            <div className="relative">
              <span className="absolute -top-[18px] right-6 z-[1] rounded-full bg-[#FFE600] px-3 py-1 text-[14px] font-medium text-black shadow-sm">
                PROJECT INQUIRY
              </span>
              <form onSubmit={submit} className="rounded-3xl border border-[#272736] bg-white p-[54px] text-black max-[640px]:p-6">
                <h3 className="font-[family-name:var(--f-rethink)] text-[64px] font-bold leading-[1.08] max-[640px]:text-[38px]">
                  Got Ideas?<br />Let’s team up.
                </h3>
                <p className="mt-5 text-[18px] leading-[1.45] text-[#9CA3AF]">
                  Fill out the form below and we will tailor our response with case studies and timelines.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-x-[27px] gap-y-6 max-[640px]:grid-cols-1">
                  <div>
                    <label className={FLABEL} htmlFor="first">First Name <span className="text-[#ED2224]">*</span></label>
                    <input id="first" required value={form.first} onChange={set("first")} className={INPUT} placeholder="e.g. Alex" />
                  </div>
                  <div>
                    <label className={FLABEL} htmlFor="last">Last Name</label>
                    <input id="last" value={form.last} onChange={set("last")} className={INPUT} placeholder="e.g. Smith" />
                  </div>
                  <div>
                    <label className={FLABEL} htmlFor="email">E-Mail Id <span className="text-[#ED2224]">*</span></label>
                    <input id="email" type="email" required value={form.email} onChange={set("email")} className={INPUT} placeholder="e.g. alex@company.com" />
                  </div>
                  <div>
                    <label className={FLABEL} htmlFor="phone">Phone Number <span className="text-[#ED2224]">*</span></label>
                    <input id="phone" type="tel" required value={form.phone} onChange={set("phone")} className={INPUT} placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div>
                    <label className={FLABEL} htmlFor="company">Company Name <span className="text-[#ED2224]">*</span></label>
                    <input id="company" required value={form.company} onChange={set("company")} className={INPUT} placeholder="e.g. Acme Inc." />
                  </div>
                  <div>
                    <label className={FLABEL} htmlFor="heard">How Did you hear About Us</label>
                    <select id="heard" value={form.heard} onChange={set("heard")} className={INPUT}>
                      {HEARD_FROM.map((h) => <option key={h}>{h}</option>)}
                    </select>
                  </div>
                  <div className="col-span-2 max-[640px]:col-span-1">
                    <label className={FLABEL} htmlFor="service">Select Services <span className="text-[#ED2224]">*</span></label>
                    <select id="service" required value={form.service} onChange={set("service")} className={INPUT}>
                      <option value="" disabled>Select a service you need...</option>
                      {SERVICES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="col-span-2 max-[640px]:col-span-1">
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

                <div className="mt-8 flex items-center gap-2">
                  <span className="flex h-[69px] w-[69px] shrink-0 items-center justify-center rounded-full bg-black max-[640px]:h-14 max-[640px]:w-14">
                    <Arrow size={26} color="#FEED01" sw={2} />
                  </span>
                  <button
                    type="submit"
                    disabled={status === "sending" || status === "sent"}
                    className="h-[75px] flex-1 cursor-pointer rounded-full border-0 bg-[#FEED01] text-[19px] font-medium text-black disabled:cursor-not-allowed disabled:opacity-60 max-[640px]:h-14"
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

      {/* CTA */}
      <section className="pb-[120px] pt-[120px] text-center max-[640px]:pb-20 max-[640px]:pt-16">
        <div className={WRAP}>
          <span className="inline-block rounded-full bg-[#FEED01] px-[17px] py-[7px] text-[16px] font-medium leading-5 text-black">
            Change starts here!
          </span>
          <h2 className="mx-auto mt-5 max-w-[748px] font-[family-name:var(--f-rethink)] text-[61px] font-bold leading-[65px] max-[1100px]:text-[48px] max-[1100px]:leading-[56px] max-[640px]:text-[36px] max-[640px]:leading-[44px]">
            Build a <span className={Y}>Brand</span> Beyond the Logo.
          </h2>
          <p className="mx-auto mb-10 mt-7 max-w-[658px] text-[20px] leading-[33.8px] text-[#989898] max-[640px]:text-[17px] max-[640px]:leading-7">
            From the way your brand speaks to the way people experience it, let&apos;s create work that gives people something worth noticing.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/Contactus" className="flex items-center gap-2 no-underline">
              <span className={`${CIRCLE} h-[46px] w-[46px]`}><Arrow size={21} /></span>
              <span className={`${BTN} h-[46px] border-white px-6 text-[16px] text-white`}>Contact Us</span>
            </Link>
            <a
              href="https://wa.me/917305940914"
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN} h-[54px] border-[#242634] bg-white px-[30px] text-[15px] font-semibold text-[#34A853]`}
            >
              WhatsApp Us
              <Whatsapp />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}