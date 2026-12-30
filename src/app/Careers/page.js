"use client";

import { useRef, useState } from "react";
import { MdOutlineTipsAndUpdates } from "react-icons/md";
import { FaUsersGear } from "react-icons/fa6";
import { TbTargetArrow } from "react-icons/tb";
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

/* icons come from react-icons: npm install react-icons */
const FEATURES = [
  { title: "Creative Growth & Learning", text: "Explore opportunities to develop your skills,", icon: MdOutlineTipsAndUpdates },
  { title: "Collaborative Work Culture", text: "Work alongside passionate designers", icon: FaUsersGear },
  { title: "Opportunities to Make an Impact", text: "Contribute to exciting projects", icon: TbTargetArrow },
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
  upload: <path d="M12 16V4m0 0L7 9m5-5l5 5M4 20h16" />,
  plus: <path d="M12 5v14M5 12h14" />,
  bolt: <path d="M17.8 1.8L12.2 10.1L18.9 12.1L6.2 22.2L11.6 14L5 12z" />,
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

/* ---------- Banner grid lines ----------
   Cell size 65 x 67px, 2px faint white lines on black. */
const GRID_LINE = "rgba(255,255,255,0.07)";
const GRID_BG = {
  backgroundImage: `linear-gradient(to right, ${GRID_LINE} 2px, transparent 2px), linear-gradient(to bottom, ${GRID_LINE} 2px, transparent 2px)`,
  backgroundSize: "65px 67px",
};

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
      {/* BANNER (grid lines background) */}
      <section className="relative pb-[clamp(56px,7vw,134px)] pt-[clamp(128px,11vw,163px)] max-sm:pb-8 max-sm:pt-[104px]">
        <div
          aria-hidden="true"
          style={GRID_BG}
          className="pointer-events-none absolute bottom-0 left-1/2 top-[72px] w-[calc(100%-32px)] -translate-x-1/2 sm:w-[90.6%] lg:top-24"
        />

        <div className={`${WRAP} relative`}>
          <span className="inline-flex items-center gap-[10px] rounded-full bg-white/[.04] px-4 py-[5px] text-[clamp(12px,11px_+_.3vw,16px)] font-semibold uppercase leading-[1.5] tracking-[.08em] outline outline-1 -outline-offset-1 outline-white/10 backdrop-blur">
            <i className="h-2 w-2 rounded-full bg-[#FFE600]" />Careers
          </span>
          <h1 className={`${RT} mt-5 max-w-[900px] text-[clamp(2.1rem,1.2rem_+_3.4vw,4.4rem)] font-normal leading-[1.12] tracking-[-0.02em] [text-wrap:balance] sm:mt-6 max-sm:mt-4`}>
            Build Your Career Create <b className={`font-bold ${Y}`}>Something Amazing!</b>
          </h1>
          <p className="mb-8 mt-5 max-w-[830px] text-[clamp(16px,14px_+_.6vw,22px)] leading-[1.65] text-[#B3B3B3] [text-wrap:pretty] sm:mt-6 max-sm:mb-5 max-sm:mt-3">
            Bring your ideas to life at Mind Carve, where creative minds think beyond the obvious. Explore possibilities and create impactful brands, campaigns and experiences.
          </p>
          {/* MOBILE ONLY (< 640px): compact side-by-side buttons, wraps on very narrow screens */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:hidden">
            <a
              href="#apply"
              className={`inline-flex h-[46px] items-center justify-center whitespace-nowrap rounded-full bg-[#FEED01] px-4 text-[13px] font-semibold leading-none text-black no-underline shadow-[0_8px_26px_rgba(254,237,1,0.28)] transition-transform duration-200 active:scale-95 ${FOCUS}`}
            >
              Join Our Team
            </a>
            <a
              href="#roles"
              className={`inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/[.06] pl-4 pr-[6px] text-[13px] font-semibold leading-none text-white no-underline backdrop-blur-md transition-transform duration-200 active:scale-95 ${FOCUS}`}
            >
              Explore Culture &amp; Roles
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10">
                <Chevron className="h-4 w-4 text-[#FEED01]" />
              </span>
            </a>
          </div>

          {/* TABLET + DESKTOP: original buttons */}
          <div className="hidden flex-wrap items-center gap-x-6 gap-y-4 sm:flex">
            <PlusButton href="#apply">Join Our Team</PlusButton>
            {/* Explore button with yellow down arrow */}
            <a href="#roles" className={`${BTN} h-[52px] w-full border-[#242634] bg-[#111217] px-[34px] font-semibold text-[#D1D5DB] hover:border-[#FEED01] hover:text-white sm:h-[56px] sm:w-auto`}>
              Explore Culture &amp; Roles
              <Chevron className="h-5 w-5 shrink-0 text-[#FEED01]" />
            </a>
          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="relative">
        <div className={`${WRAP} relative`}>
          {/* Browser-style showcase.
              From 1024px every size is in cqw (% of the window width), so it keeps the
              design proportions on any screen. Below 1024px the cards stack under the photo. */}
          <div className="relative mt-12 sm:mt-14 lg:mt-[60px] max-sm:mt-2 before:absolute before:-inset-2 before:rounded-[37px] before:bg-[#FEED01]/10 before:blur-[37px] before:content-['']">
            <div className="relative overflow-hidden rounded-[clamp(20px,2.1vw,35px)] bg-[#121218] shadow-[0_38px_77px_-18px_rgba(0,0,0,.25)] outline outline-1 -outline-offset-1 outline-[#1F1F27] [container-type:inline-size]">
              {/* title bar */}
              <div className="flex flex-col items-start gap-2 bg-[#121218] px-4 py-3 text-[13px] text-white sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4 lg:h-[4.97cqw] lg:py-0 lg:pl-[2.36cqw] lg:pr-[2.4cqw] lg:text-[1.11cqw]">
                <div className="flex min-w-0 max-w-full items-center gap-2 lg:gap-[.81cqw]">
                  {["#C73C3C", "#C3940C", "#1FA24E"].map((c) => (
                    <i key={c} style={{ backgroundColor: c }} className="h-3 w-3 shrink-0 rounded-full lg:h-[1.16cqw] lg:w-[1.16cqw]" />
                  ))}
                  <span className="truncate pl-2 lg:pl-[1.19cqw]">mindcarve://careers/creative-studio-culture</span>
                </div>
                <div className="flex items-center gap-2 font-medium lg:gap-[.77cqw]">
                  <i className="h-[10px] w-[10px] shrink-0 rounded-full bg-[#34A853] lg:h-[.81cqw] lg:w-[.81cqw]" />
                  Mindcarve Creative Agency • Open for Talent
                </div>
              </div>

              {/* photo + floating cards */}
              <div className="relative lg:aspect-[2334/1004]">
                <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="absolute inset-0 block h-full w-full object-cover" src="/Career2.png" alt="Mindcarve studio team at work" />
                </div>

                <div className="relative grid grid-cols-1 gap-3 p-3 md:grid-cols-3 lg:absolute lg:bottom-[2.4cqw] lg:left-[3.81cqw] lg:right-[3.95cqw] lg:gap-[1.63cqw] lg:p-0">
                  {FEATURES.map((f) => (
                    <div
                      key={f.title}
                      className="flex min-w-0 items-center gap-4 overflow-hidden rounded-[18px] bg-[rgba(10,10,14,.86)] p-4 backdrop-blur-[18px] outline outline-1 -outline-offset-1 outline-[#1F1F27] md:flex-col md:items-start lg:h-[8.53cqw] lg:flex-row lg:items-center lg:gap-[1.24cqw] lg:rounded-[1.29cqw] lg:py-0 lg:pl-[1.63cqw] lg:pr-[1cqw]"
                    >
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[18%] bg-[#FFE600] lg:h-[3.86cqw] lg:w-[3.86cqw]">
                        <f.icon aria-hidden="true" className="h-7 w-7 text-black lg:h-[2.1cqw] lg:w-[2.1cqw]" />
                      </span>
                      <div className="min-w-0">
                        <h3 className={`${JK} text-[16px] font-semibold leading-[1.3] text-white lg:whitespace-nowrap lg:text-[1.41cqw]`}>{f.title}</h3>
                        <p className="mt-1 text-[14px] leading-[1.3] text-[#9CA3AF] lg:mt-[.64cqw] lg:whitespace-nowrap lg:text-[1.11cqw]">{f.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={`${WRAP} mt-12 sm:mt-14 max-sm:mt-7`}><hr className={DIVIDER} /></div>

      {/* CULTURE + STATS */}
      <section className="py-12 max-sm:py-7 sm:py-14" id="roles">
        <div className={WRAP}>
          <h2
            className={`${RT} mx-auto mb-10 mt-8 max-w-[946px] max-sm:mb-6 max-sm:mt-0 text-center text-[clamp(1.75rem,1.1rem_+_2.4vw,3.75rem)] font-bold leading-[1.2] tracking-[-0.01em] [text-wrap:balance] sm:mb-12 sm:mt-10 lg:mb-14 lg:max-w-[70%]`}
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

            {/* stats: 2 x 2 on all screens (centred cards on phones) */}
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:gap-[clamp(14px,1.8vw,31px)]">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-[clamp(16px,1.4vw,21px)] bg-[#0E0F14] p-5 outline outline-1 -outline-offset-1 outline-[#1F1F27] transition-colors duration-300 hover:outline-[#FEED01]/40 sm:p-6 lg:p-[clamp(20px,2.2vw,41px)] max-sm:min-w-0 max-sm:rounded-[14px] max-sm:px-2 max-sm:py-5 max-sm:text-center"
                >
                  <div className={`${GR} text-[clamp(44px,3.2vw_+_20px,77px)] font-bold leading-none`}>
                    {s.value}<span className={Y}>+</span>
                  </div>
                  <h4 className="mb-[5px] mt-[10px] text-[clamp(15px,13px_+_.5vw,20px)] font-medium leading-[1.5] text-[#D1D5DB] max-sm:mb-0 max-sm:text-[clamp(13px,3.9vw,15px)]">{s.label}</h4>
                  {s.text && <p className="text-[clamp(13px,12px_+_.15vw,14.5px)] leading-[1.55] text-[#9CA3AF]">{s.text}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className={WRAP}><hr className={DIVIDER} /></div>

      {/* IMPACT BANNER */}
      <section className="py-12 max-sm:py-7 sm:py-14">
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
                  <span className={`${CIRCLE} h-[41px] w-[41px] bg-white`}><Icon name="bolt" size={20} sw={1.8} /></span>
                  <span className="text-[clamp(14px,12px_+_.55vw,19px)] font-bold uppercase leading-[1.4] tracking-[.03em]">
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
          <div className="grid grid-cols-1 items-start gap-12 pb-14 pt-12 sm:pb-16 sm:pt-14 max-sm:gap-9 max-sm:pb-9 max-sm:pt-8 xl:grid-cols-[minmax(0,605px)_minmax(0,1fr)] xl:gap-[clamp(48px,5vw,81px)]">
            <div className="min-w-0">
              <div className="text-[14px] font-semibold uppercase leading-[1.4] tracking-[.1em] text-[#FFE600] sm:text-[18px]">Careers At Our Company</div>
              <h2 className={`${RT} mt-3 text-[clamp(2rem,1.2rem_+_2.8vw,3.8rem)] font-medium leading-[1.1] tracking-[-0.02em] [text-wrap:balance]`}>
                Let’s Shape The <b className={`font-medium ${Y}`}>Future Together.</b>
              </h2>
              <p className="mt-4 text-[clamp(16px,14px_+_.6vw,22px)] leading-[1.6] text-[#D1D5DB] [text-wrap:pretty]">
                Have a question or want to explore career opportunities with us? Drop us a message, we’d love to hear from you!
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:gap-5 max-sm:mt-6">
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
                <div className={`mt-[310px] max-sm:mt-0 flex gap-4 rounded-[18px] bg-[#FFFDDD] p-5 text-black sm:gap-[21px] sm:rounded-[21px] sm:p-[31px] ${OUT13} outline-[#FFE600]/30`}>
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