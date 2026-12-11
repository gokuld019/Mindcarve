"use client";

import { useRef, useState } from "react";
import { Outfit, Rethink_Sans, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-outfit" });
const rethink = Rethink_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-rethink" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-jakarta" });
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["700"], variable: "--f-grotesk" });

const ROLES = [
  "UI/UX Designer",
  "Graphic Designer",
  "Frontend Developer",
  "Full Stack Developer",
  "SEO Specialist",
  "Digital Marketer",
  "Video Editor",
  "Other",
];

const EXPERIENCE = ["Fresher", "1-2 Years", "3-5 Years", "5+ Years"];

const FEATURES = [
  { title: "Creative Growth & Learning", text: "Explore new skills and creative possibilities.", icon: "spark" },
  { title: "Collaborative Work Culture", text: "Work alongside talented creative minds.", icon: "users" },
  { title: "Opportunities to Make an Impact", text: "Contribute ideas to exciting projects.", icon: "target" },
];

const STATS = [
  { value: "15", label: "Years Experience" },
  { value: "800", label: "Completed Projects" },
  { value: "500", label: "Brands Served" },
  { value: "12", label: "Industries Served" },
];

const PERKS = [
  { title: "Great People", text: "Work with a team of talented, passionate and supportive individuals.", icon: "users" },
  { title: "Grow With Us", text: "We believe in continuous learning, innovation and personal growth.", icon: "trend" },
  { title: "Make an Impact", text: "Be part of meaningful projects that create real impact.", icon: "target" },
];

const ICONS = {
  spark: <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" />
      <path d="M16 4.5a3.5 3.5 0 010 7M18 14c2.5.6 4 2.5 4 6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" />
    </>
  ),
  trend: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  arrow: <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />,
  upload: <path d="M12 16V4m0 0L7 9m5-5l5 5M4 20h16" />,
  plus: <path d="M12 5v14M5 12h14" />,
  rocket: <path d="M5 19c0-3 2-5 4-6m-1 3l-3 1m8-10c2-3 5-4 8-4 0 3-1 6-4 8l-4-4zm-3 7l-2-2" />,
};

function Icon({ name, size = 22, color = "#000", sw = 2, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

/* Contact-page icons (used by the form) */
const Chevron = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

/* ============================================================
   Layout
   ------------------------------------------------------------
   WRAP is the SAME container used by AboutSection / ContactPage:
   max-w-[1728px] + px-[clamp(16px,4.6vw,80px)]
   so the left edge lines up exactly with the navbar logo.
   ============================================================ */
const RT = "font-[family-name:var(--f-rethink)]";
const JK = "font-[family-name:var(--f-jakarta)]";
const GR = "font-[family-name:var(--f-grotesk)]";
const OF = "font-[family-name:var(--f-outfit)]";

const WRAP = "mx-auto w-full max-w-[1728px] px-[clamp(16px,4.6vw,80px)]";
const Y = "text-[#FEED01]";
const DIVIDER = "m-0 border-0 border-t border-[#272726]";

const OUT13 = "outline outline-1 -outline-offset-1";
const CIRCLE = "flex shrink-0 items-center justify-center rounded-full transition-transform duration-300";
const ICO_YELLOW = "flex shrink-0 items-center justify-center bg-[#FFE600]";

/* Original "Explore Culture & Roles" button style (kept unchanged) */
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#FEED01]";
const BTN = `inline-flex cursor-pointer items-center justify-center gap-[10px] whitespace-nowrap rounded-full border text-[17px] font-medium leading-[26px] no-underline transition-colors duration-200 sm:text-[18px] ${FOCUS}`;

/* ============================================================
   Button: exact copy of the AboutSection "Discover Our Story" button
   - yellow circle with "+" (rotates 90deg + fades to white on hover)
   - white pill that fades to yellow on hover
   - gap-2 between the circle and the pill
   `onYellow` is only used on the yellow CTA strip, where a yellow
   circle would be invisible, so the circle is black there.
   ============================================================ */
function PlusButton({ href, children, onYellow = false, className = "" }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEED01] ${className}`}
    >
      <span
        className={`grid h-[44px] w-[44px] shrink-0 place-items-center rounded-full transition-[transform,translate,scale,rotate,background-color] duration-300 will-change-transform group-hover:rotate-90 group-hover:bg-white xl:h-[46px] xl:w-[46px] ${
          onYellow ? "bg-black" : "bg-[#FEED01]"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke={onYellow ? "#fff" : "#000"}
          strokeWidth="2"
          aria-hidden="true"
          className={`h-[18px] w-[18px] ${onYellow ? "group-hover:[stroke:#000]" : ""}`}
        >
          <path d="M12 4v16M4 12h16" />
        </svg>
      </span>
      <span className="inline-flex h-[44px] items-center whitespace-nowrap rounded-full bg-white px-5 text-[14px] font-medium text-black transition-colors duration-300 group-hover:bg-[#FEED01] sm:text-[15px] xl:h-[46px] xl:px-6 xl:text-[16px]">
        {children}
      </span>
    </a>
  );
}

/* ============================================================
   Form: exact copy of the ContactPage form styles
   ============================================================ */
// 16px text on phones stops iOS Safari from zooming into the field.
const inputBase = `w-full rounded-[16.5px] border-[1.4px] border-[#E4E4E7] bg-white px-4 py-[14px] ${OF} text-[16px] placeholder:text-[#6B7280] outline-none transition-colors focus:border-black sm:px-[22px] sm:py-[18px] sm:text-[17px]`;
const INPUT = `${inputBase} text-black`;

const EMPTY_FORM = { name: "", email: "", phone: "", role: "", experience: "", about: "" };

function Field({ label, required, hint, children }) {
  return (
    <label className="flex min-w-0 flex-col gap-[11px]">
      <span className={`flex items-baseline justify-between gap-3 ${OF} text-[15px] font-medium text-black sm:text-[16px]`}>
        <span>
          {label}
          {required && <span className="text-[#ED2224]"> *</span>}
        </span>
        {hint}
      </span>
      {children}
    </label>
  );
}

export default function CareersPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const fileRef = useRef(null);

  const update = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return setFileName("");
    if (file.size > 5 * 1024 * 1024) {
      alert("File must be 5MB or smaller.");
      e.target.value = "";
      return setFileName("");
    }
    setFileName(file.name);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // TODO: connect your API here (use FormData if you want to send the resume file)
      await new Promise((r) => setTimeout(r, 800));
      setStatus("sent");
      setForm(EMPTY_FORM);
      setFileName("");
      if (fileRef.current) fileRef.current.value = "";
    } catch {
      setStatus("error");
    }
  };

  return (
    <main
      className={`${outfit.variable} ${rethink.variable} ${jakarta.variable} ${grotesk.variable} overflow-x-hidden bg-black font-[family-name:var(--f-outfit)] text-white antialiased [-webkit-text-size-adjust:100%]`}
    >
      {/* HERO */}
      <section className="relative pt-[clamp(104px,10vw,170px)]">
        <div aria-hidden="true" className="pointer-events-none absolute -top-10 left-1/2 h-[clamp(220px,30vw,420px)] w-[min(1100px,100%)] -translate-x-1/2 rounded-full bg-[#FEED01]/[.07] blur-[100px]" />

        <div className={`${WRAP} relative`}>
          <span className="inline-flex items-center gap-[10px] rounded-full bg-white/[.04] px-4 py-[5px] text-[clamp(12px,11px_+_.3vw,16px)] font-semibold uppercase leading-[1.5] tracking-[.08em] outline outline-1 -outline-offset-1 outline-white/10 backdrop-blur">
            <i className="h-2 w-2 rounded-full bg-[#FFE600]" />Careers
          </span>
          <h1 className={`${RT} mt-5 max-w-[900px] text-[clamp(2.1rem,1.2rem_+_3.4vw,4.4rem)] font-normal leading-[1.12] tracking-[-0.02em] [text-wrap:balance] sm:mt-6`}>
            Build Your Career Create <b className={`font-bold ${Y}`}>Something Amazing!</b>
          </h1>
          <p className="mb-8 mt-5 max-w-[830px] text-[clamp(16px,14px_+_.6vw,22px)] leading-[1.65] text-[#B3B3B3] [text-wrap:pretty] sm:mt-6">
            Bring your ideas to life at Mind Carve, where creative minds think beyond the obvious. Explore possibilities and create impactful brands, campaigns and experiences.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <PlusButton href="#apply">Join Our Team</PlusButton>
            {/* UNCHANGED original button */}
            <a href="#roles" className={`${BTN} h-[52px] w-full border-[#242634] bg-[#111217] px-[34px] font-semibold text-[#D1D5DB] hover:border-[#FEED01] hover:text-white sm:h-[56px] sm:w-auto`}>
              Explore Culture &amp; Roles
              <Icon name="arrow" size={17} color="#FEED01" sw={1.6} />
            </a>
          </div>

          {/* Browser-style showcase */}
          <div className="relative mt-12 pt-5 sm:mt-14 sm:pt-[30px] lg:mt-[60px] before:absolute before:-bottom-2 before:-inset-x-1.5 before:top-6 before:rounded-[37px] before:bg-[linear-gradient(90deg,rgba(255,230,0,.2),rgba(234,179,8,.1)_50%,rgba(234,179,8,0))] before:opacity-60 before:blur-[37px] before:content-['']">
            <div className="relative overflow-hidden rounded-[clamp(20px,2.4vw,37px)] bg-[#0C0D12] shadow-[0_38px_77px_-18px_rgba(0,0,0,.25)] outline outline-1 -outline-offset-1 outline-[#1F1F27]">
              {/* title bar */}
              <div className="flex flex-col items-start gap-2 border-b border-[rgba(31,31,39,.7)] bg-[rgba(17,18,24,.9)] px-4 py-3 text-[13px] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-4 sm:text-[15px] lg:px-[37px] lg:py-6 lg:text-[18px]">
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <i className="h-3 w-3 shrink-0 rounded-full bg-[rgba(239,68,68,.8)] lg:h-[18px] lg:w-[18px]" />
                  <i className="h-3 w-3 shrink-0 rounded-full bg-[rgba(234,179,8,.8)] lg:h-[18px] lg:w-[18px]" />
                  <i className="h-3 w-3 shrink-0 rounded-full bg-[rgba(34,197,94,.8)] lg:h-[18px] lg:w-[18px]" />
                  <span className="truncate pl-2 text-[#D1D5DB] lg:pl-[18px]">mindcarve://careers/creative-studio-culture</span>
                </div>
                <div className="flex items-center gap-2 font-medium sm:gap-3">
                  <i className="h-[10px] w-[10px] shrink-0 rounded-full bg-[#34A853] lg:h-3 lg:w-3" />Mind Carve Creative Agency • Open for Talent
                </div>
              </div>

              {/* image + feature cards
                  phone/tablet: image on top (4:3 -> 16:9), cards below
                  laptop 16:9, desktop 16:7: cards float over the image */}
              <div className="relative bg-[#171717] lg:aspect-[16/9] xl:aspect-[16/7]">
                <div className="relative aspect-[4/3] overflow-hidden after:absolute after:inset-0 after:bg-[linear-gradient(0deg,rgba(0,0,0,.55),rgba(0,0,0,0)_55%)] after:content-[''] sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto lg:after:bg-[linear-gradient(0deg,rgba(0,0,0,.85),rgba(0,0,0,0)_55%)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="absolute inset-0 block h-full w-full object-cover" src="/Career2.png" alt="" />
                </div>
                <div className="relative z-[2] grid grid-cols-1 gap-3 p-3 sm:p-4 md:grid-cols-3 lg:absolute lg:inset-x-[clamp(20px,3.4vw,60px)] lg:bottom-[clamp(18px,2.2vw,38px)] lg:gap-[clamp(14px,1.4vw,24px)] lg:p-0">
                  {FEATURES.map((f) => (
                    <div
                      key={f.title}
                      className="flex items-center gap-4 rounded-[18px] bg-[rgba(5,5,7,.8)] px-4 py-4 backdrop-blur-[18px] outline outline-1 -outline-offset-1 outline-[rgba(31,31,39,.8)] md:flex-col md:items-start md:gap-3 md:p-5 xl:flex-row xl:items-center xl:gap-[18px] xl:px-6 xl:py-[clamp(20px,2vw,34px)]"
                    >
                      <span className={`${ICO_YELLOW} h-12 w-12 rounded-xl outline outline-1 -outline-offset-1 outline-[#FFE600]/30 sm:h-[54px] sm:w-[54px] xl:h-[61px] xl:w-[61px]`}>
                        <Icon name={f.icon} size={26} />
                      </span>
                      <div className="min-w-0">
                        <h3 className={`${JK} mb-1 text-[clamp(16px,15px_+_.35vw,21px)] font-semibold leading-[1.35]`}>{f.title}</h3>
                        <p className="text-[clamp(14px,13px_+_.3vw,18px)] leading-[1.45] text-[#9CA3AF]">{f.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={`${WRAP} mt-12 sm:mt-14`}><hr className={DIVIDER} /></div>

      {/* CULTURE + STATS */}
      <section className="py-12 sm:py-14" id="roles">
        <div className={WRAP}>
          <h2
            className={`${RT} mx-auto mb-10 mt-8 max-w-[946px] text-center text-[clamp(1.75rem,1.1rem_+_2.4vw,3.75rem)] font-bold leading-[1.2] tracking-[-0.01em] [text-wrap:balance] sm:mb-12 sm:mt-10 lg:mb-14 lg:max-w-[70%]`}
          >
            <span className={Y}>Great ideas</span> <span className="font-normal text-white">begin with minds that think</span>{" "}
            <span className={Y}>differently and create</span> <span className="font-normal text-white">what matters.</span>
          </h2>

          <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-[40%_minmax(0,1fr)] lg:items-center lg:gap-[clamp(16px,1.8vw,31px)]">
            {/* photo card: 4:3 phone, 16:10 tablet, 1:1 laptop/desktop */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-[clamp(16px,1.4vw,21px)] bg-[#0D0E14] outline outline-1 -outline-offset-1 outline-[#1F1F27] after:absolute after:inset-0 after:bg-[linear-gradient(0deg,rgba(0,0,0,.8),rgba(0,0,0,.2)_50%,rgba(0,0,0,0))] after:content-[''] sm:aspect-[16/10] lg:aspect-square">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="absolute inset-0 block h-full w-full object-cover" src="/Career1.png" alt="" />
              <div className="absolute inset-x-4 bottom-4 z-[1] flex flex-col items-start gap-[10px] sm:inset-x-6 sm:bottom-6 lg:inset-x-[clamp(16px,1.6vw,26px)] lg:bottom-[clamp(16px,1.6vw,26px)]">
                <span className="rounded-full bg-[#FFE600] px-3 py-[4px] text-[12px] font-semibold uppercase leading-[1.2] text-black sm:px-[14px] sm:text-[14px] lg:text-[clamp(12px,1.05vw,18px)]">
                  Culture First
                </span>
                <p className="max-w-[28ch] text-[clamp(15px,13px_+_.6vw,20px)] font-semibold leading-[1.4]">
                  Where curious minds design experiences that endure.
                </p>
              </div>
            </div>

            {/* stats: 1 col phone, 2 col tablet+ */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-[clamp(14px,1.8vw,31px)]">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-[clamp(16px,1.4vw,21px)] bg-[#0E0F14] p-5 outline outline-1 -outline-offset-1 outline-[#1F1F27] transition-colors duration-300 hover:outline-[#FEED01]/40 sm:p-6 lg:p-[clamp(20px,2.2vw,41px)]"
                >
                  <div className={`${GR} text-[clamp(44px,3.2vw_+_20px,77px)] font-bold leading-none`}>
                    {s.value}<span className={Y}>+</span>
                  </div>
                  <h4 className="mb-[5px] mt-[10px] text-[clamp(15px,13px_+_.5vw,20px)] font-medium leading-[1.5] text-[#D1D5DB]">{s.label}</h4>
                  {s.text && <p className="text-[clamp(13px,12px_+_.15vw,14.5px)] leading-[1.55] text-[#9CA3AF]">{s.text}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className={WRAP}><hr className={DIVIDER} /></div>

      {/* IMPACT BANNER */}
      <section className="py-12 sm:py-14">
        <div className={WRAP}>
          {/* background = same dark-to-grey gradient as before, image removed */}
          <div className="relative overflow-hidden rounded-[clamp(22px,2.4vw,31px)] shadow-[0_32px_64px_-15px_rgba(0,0,0,.25)] outline outline-1 -outline-offset-1 outline-[#1F1F27] [background:linear-gradient(90deg,#07070A,rgba(7,7,10,.9)_50%,rgba(7,7,10,0)),#4B4C53]">
            <div className="relative flex flex-col gap-8 p-5 sm:gap-10 sm:p-9 lg:gap-[52px] lg:p-[clamp(44px,5vw,82px)]">
              <div className="max-w-[866px]">
                <div className="text-[13px] font-bold uppercase leading-[1.4] tracking-[.1em] text-[#FFE600] sm:text-[16px]">Transformative Impact</div>
                <h2 className={`${RT} my-3 text-[clamp(2rem,1.2rem_+_2.8vw,3.9rem)] font-normal leading-[1.08] tracking-[-0.02em] [text-wrap:balance] sm:my-[15px]`}>
                  Make <b className={`font-bold ${Y}`}>Ideas</b> Impossible to Ignore.
                </h2>
                <p className={`${JK} text-[clamp(16px,14px_+_.7vw,23px)] font-normal leading-[1.6] text-[#D1D5DB] [text-wrap:pretty]`}>
                  From brand identities to campaigns and digital experiences, we create work that captures attention and gives businesses a character of their own.
                </p>
              </div>
              <div className="flex flex-col items-start gap-5 rounded-[18px] bg-[#FFE600] p-4 text-black sm:rounded-[21px] sm:p-[26px] md:flex-row md:items-center md:justify-between md:gap-6">
                <div className="flex items-center gap-[15px]">
                  <span className={`${CIRCLE} h-[41px] w-[41px] bg-white`}><Icon name="rocket" size={20} /></span>
                  <span className="text-[clamp(15px,13px_+_.8vw,22px)] font-bold uppercase leading-[1.4] tracking-[.03em]">
                    Ready to elevate your career &amp; build the extraordinary?
                  </span>
                </div>
                <PlusButton href="#apply" onYellow>Let’s Connect</PlusButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={WRAP}><hr className={DIVIDER} /></div>

      {/* CAREERS + FORM */}
      <section id="apply" className="scroll-mt-20">
        <div className={WRAP}>
          <div className="grid grid-cols-1 items-start gap-12 pb-14 pt-12 sm:pb-16 sm:pt-14 xl:grid-cols-[minmax(0,605px)_minmax(0,1fr)] xl:gap-[clamp(48px,5vw,81px)]">
            <div className="min-w-0">
              <div className="text-[14px] font-semibold uppercase leading-[1.4] tracking-[.1em] text-[#FFE600] sm:text-[18px]">Careers At Our Company</div>
              <h2 className={`${RT} mt-3 text-[clamp(2rem,1.2rem_+_2.8vw,3.8rem)] font-medium leading-[1.1] tracking-[-0.02em] [text-wrap:balance]`}>
                Let’s Shape The <b className={`font-medium ${Y}`}>Future Together.</b>
              </h2>
              <p className="mt-4 text-[clamp(16px,14px_+_.6vw,22px)] leading-[1.6] text-[#D1D5DB] [text-wrap:pretty]">
                Have a question or want to explore career opportunities with us? Drop us a message, we’d love to hear from you!
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:gap-5">
                {PERKS.map((p) => (
                  <div key={p.title} className={`flex gap-4 rounded-[18px] bg-[#101117] p-4 transition-colors duration-300 hover:outline-[#FEED01]/40 sm:gap-[21px] sm:rounded-[21px] sm:p-[26px] ${OUT13} outline-[rgba(31,31,39,.8)]`}>
                    <span className={`${ICO_YELLOW} h-14 w-14 rounded-[14px] sm:h-[62px] sm:w-[62px] sm:rounded-[15px] ${OUT13} outline-[#FFE600]/30`}>
                      <Icon name={p.icon} size={24} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="mb-1 text-[clamp(18px,16px_+_.6vw,22px)] font-semibold leading-[1.4]">{p.title}</h3>
                      <p className="text-[clamp(15px,14px_+_.25vw,18px)] leading-[1.6] text-[#9496A1]">{p.text}</p>
                    </div>
                  </div>
                ))}
                <div className={`flex gap-4 rounded-[18px] bg-[#FFFDDD] p-5 text-black sm:gap-[21px] sm:rounded-[21px] sm:p-[31px] ${OUT13} outline-[#FFE600]/30`}>
                  <span className={`${CIRCLE} h-[30px] w-[30px] bg-[#FFE600]`}><Icon name="plus" size={16} /></span>
                  <div className="min-w-0">
                    <h3 className="mb-[5px] text-[clamp(17px,16px_+_.4vw,20.6px)] font-semibold leading-[1.4]">Don&apos;t see the right role?</h3>
                    <p className="text-[clamp(15px,14px_+_.25vw,18px)] leading-[1.5] text-[#6D6B44]">Send your resume anyway! We&apos;re always excited to meet great talent.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ===== FORM: same design as the Contact page form ===== */}
            <div className="relative min-w-0">
              <span className={`absolute -top-[18px] right-4 z-10 inline-flex h-[35px] items-center rounded-full bg-[#FFE600] px-3 ${OF} text-[13px] font-medium text-black shadow-sm sm:text-[14px] xl:right-0`}>
                CAREER APPLICATION
              </span>

              <div className="relative w-full rounded-[24px] border border-[#272736] bg-white p-[clamp(20px,3.1vw,54px)]">
                <h2 className={`${RT} text-[clamp(32px,3.7vw,64px)] font-bold leading-[1.08] text-black`}>
                  Ready to Join?
                  <br />
                  Let&rsquo;s talk.
                </h2>
                <p className={`mt-4 max-w-[620px] ${OF} text-[16px] leading-[1.43] text-[#9CA3AF] sm:mt-6 sm:text-[18px]`}>
                  Fill out the form below and our team will get in touch about the right opportunity for you.
                </p>

                <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-5 sm:mt-10 sm:gap-6">
                  <div className="grid grid-cols-2 gap-x-7 gap-y-5 max-[640px]:grid-cols-1 sm:gap-y-6">
                    <Field label="Full Name" required>
                      <input
                        name="name"
                        value={form.name}
                        onChange={update}
                        required
                        autoComplete="name"
                        placeholder="e.g. Aditya"
                        className={INPUT}
                      />
                    </Field>
                    <Field label="E-Mail Id" required>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={update}
                        required
                        autoComplete="email"
                        inputMode="email"
                        placeholder="aditya@example.com"
                        className={INPUT}
                      />
                    </Field>
                    <Field label="Phone Number" required>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={update}
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder="+91 XXXXX XXXXX"
                        className={INPUT}
                      />
                    </Field>
                    <Field label="Role You're Interested In" required>
                      <div className="relative">
                        <select
                          name="role"
                          value={form.role}
                          onChange={update}
                          required
                          className={`${inputBase} appearance-none pr-12 sm:pr-14 ${form.role ? "text-black" : "text-[#6B7280]"}`}
                        >
                          <option value="" disabled>Select a role...</option>
                          {ROLES.map((r) => (
                            <option key={r} value={r} className="text-black">{r}</option>
                          ))}
                        </select>
                        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-black sm:right-5">
                          <Chevron className="h-5 w-5 sm:h-6 sm:w-6" />
                        </span>
                      </div>
                    </Field>
                  </div>

                  <Field label="Experience Level" required>
                    <div className="relative">
                      <select
                        name="experience"
                        value={form.experience}
                        onChange={update}
                        required
                        className={`${inputBase} appearance-none pr-12 sm:pr-14 ${form.experience ? "text-black" : "text-[#6B7280]"}`}
                      >
                        <option value="" disabled>Select your experience level...</option>
                        {EXPERIENCE.map((x) => (
                          <option key={x} value={x} className="text-black">{x}</option>
                        ))}
                      </select>
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-black sm:right-5">
                        <Chevron className="h-5 w-5 sm:h-6 sm:w-6" />
                      </span>
                    </div>
                  </Field>

                  <Field
                    label="Tell us about yourself / Portfolio link"
                    hint={<small className={`shrink-0 ${OF} text-[13px] font-normal text-[#6B7280] sm:text-[14px]`}>{form.about.length}/500</small>}
                  >
                    <textarea
                      name="about"
                      value={form.about}
                      onChange={update}
                      rows={4}
                      maxLength={500}
                      placeholder="Provide a quick intro, links to Behance, GitHub, Dribbble or live projects..."
                      className={`${INPUT} min-h-[130px] resize-y sm:min-h-[150px]`}
                    />
                  </Field>

                  {/* Resume upload (styled to match the form inputs) */}
                  <div className="flex flex-col items-stretch gap-4 rounded-[16.5px] border-[1.4px] border-[#E4E4E7] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:px-[22px] sm:py-[18px]">
                    <div className="flex min-w-0 items-center gap-[15px]">
                      <span className={`${ICO_YELLOW} h-12 w-12 rounded-[12px] sm:h-[52px] sm:w-[52px]`}>
                        <Icon name="upload" size={22} />
                      </span>
                      <div className="min-w-0">
                        <h4 className={`${OF} text-[15px] font-medium text-black sm:text-[16px]`}>Upload Your Resume</h4>
                        <p className={`truncate ${OF} text-[13px] leading-[21px] text-[#6B7280] sm:text-[14px]`}>{fileName || "PDF, DOC, DOCX (Max 5MB)"}</p>
                      </div>
                    </div>
                    <label className={`cursor-pointer whitespace-nowrap rounded-full bg-black px-6 py-[11px] text-center ${OF} text-[15px] font-medium text-white transition-colors hover:bg-[#222] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-black`}>
                      Choose File
                      <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" onChange={onFile} className="sr-only" />
                    </label>
                  </div>

                  {/* reCAPTCHA placeholder: swap with your real reCAPTCHA component */}
                  <div className="inline-flex w-full items-center overflow-hidden rounded-[3px] border border-[#D1D5DB] bg-[#F9F9F9] shadow-sm">
                    <span className="bg-black px-[14px] py-3 font-sans text-[11px] font-medium tracking-[0.28px] text-white">
                      protected by reCAPTCHA
                    </span>
                    <span className="ml-auto border-l border-[#E5E7EB] bg-white px-3 py-2">
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#303030" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 12a8 8 0 01-14 5.3M4 12a8 8 0 0114-5.3" />
                        <path d="M18 3v4h-4M6 21v-4h4" />
                      </svg>
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-2">
                    <span className="grid h-[56px] w-[56px] shrink-0 place-items-center rounded-full border border-white bg-black shadow-sm sm:h-[69px] sm:w-[69px]">
                      <Icon name="plus" size={26} color="#FEED01" />
                    </span>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className={`h-[60px] min-w-0 flex-1 cursor-pointer rounded-full bg-[#FEED01] px-4 ${OF} text-[16px] font-medium text-black shadow-sm transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:h-[75px] sm:text-[19px]`}
                    >
                      {status === "sending" ? "Sending..." : "Send Application"}
                    </button>
                  </div>

                  <div aria-live="polite" role="status">
                    {status === "sent" && (
                      <p className={`${OF} text-[16px] text-green-600`}>
                        Application sent. We&rsquo;ll be in touch soon.
                      </p>
                    )}
                    {status === "error" && (
                      <p className={`${OF} text-[16px] text-[#ED2224]`}>
                        Something went wrong. Please try again.
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={WRAP}><hr className={DIVIDER} /></div>
    </main>
  );
}