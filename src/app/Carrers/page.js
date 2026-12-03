"use client";

import { useState } from "react";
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
  { value: "800", label: "Projects Delivered", text: "Taking ideas beyond the drawing board and bringing them to life." },
  { value: "15", label: "Years of Excellence", text: "Combining creative instinct, experience and fresh thinking in every project." },
  { value: "500", label: "Esteemed Clients", text: "Building strong creative relationships through ideas that make a difference." },
  { value: "10", label: "Industries Served", text: "Bringing diverse businesses to life with distinct creative perspectives." },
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
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" />
    </>
  ),
  upload: <path d="M12 16V4m0 0L7 9m5-5l5 5M4 20h16" />,
  send: <path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" />,
  arrow: <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />,
  message: <path d="M4 5h16v11H9l-5 4z" />,
  chevron: <path d="M6 9l6 6 6-6" />,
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

/* ============================================================
   Responsive system (mobile-first Tailwind, fluid clamp() sizes)
   ------------------------------------------------------------
   Phones     < 640     : 1 column, 4:3 images, stacked full-width buttons
   Tablets    640-1023  : 2-col stats, 16:9 images, 3 feature cards in a row
   Laptops    1024-1279 : photo + stats side by side, 16:9 hero image
   Desktops   1280+     : 16:7 hero image, 2-col apply section, max 1760px
   (clamp() uses `_` for spaces so Tailwind v3 and v4 both parse it)
   ============================================================ */
const RT = "font-[family-name:var(--f-rethink)]";
const JK = "font-[family-name:var(--f-jakarta)]";
const GR = "font-[family-name:var(--f-grotesk)]";

const WRAP = "mx-auto w-full max-w-[1760px] px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-16 min-[1700px]:px-20";
const Y = "text-[#FEED01]";
const DIVIDER = "m-0 border-0 border-t border-[#272726]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#FEED01]";

// thin inner outline (works on top of images, unlike an inset ring)
const OUT13 = "outline outline-1 -outline-offset-1";
const CIRCLE = "flex shrink-0 items-center justify-center rounded-full transition-transform duration-300";
const BTN = `inline-flex cursor-pointer items-center justify-center gap-[10px] whitespace-nowrap rounded-full border text-[17px] font-medium leading-[26px] no-underline transition-colors duration-200 sm:text-[18px] ${FOCUS}`;
const ICO_YELLOW = "flex shrink-0 items-center justify-center bg-[#FFE600]";

const INPUT_COMMON =
  "w-full appearance-none rounded-[15px] border-0 bg-[#14151C] text-[16px] leading-[26px] text-white outline outline-1 -outline-offset-1 outline-[#1F1F27] transition-shadow placeholder:text-[#6B7280] focus:outline-2 focus:-outline-offset-2 focus:outline-[#FEED01] sm:text-[17px] lg:text-[18px]";
const INPUT = `${INPUT_COMMON} py-[15px] pl-[50px] pr-4 sm:py-[17px] sm:pr-[21px]`;
const SELECT = `${INPUT_COMMON} cursor-pointer py-[15px] pl-[50px] pr-12 sm:py-[17px] invalid:text-[#6B7280] [&>option]:bg-[#14151C] [&>option]:text-white`;
const TEXTAREA = `${INPUT_COMMON} min-h-[140px] resize-y p-4 sm:p-[18px]`;
const ICON_L = "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 sm:left-[18px]";
const ICON_R = "pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 sm:right-[18px]";
const LABEL = "flex items-baseline justify-between gap-3 text-[13px] font-semibold uppercase leading-[1.4] tracking-[.06em] text-[#D1D5DB] sm:text-[15px] lg:text-[16px]";

export default function CareersPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", role: "", experience: "", about: "" });
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState("idle");

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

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
      setForm({ name: "", email: "", phone: "", role: "", experience: "", about: "" });
      setFileName("");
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
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a href="#apply" className="group flex w-full items-center gap-2 no-underline sm:w-auto">
              <span className={`${CIRCLE} h-[52px] w-[52px] bg-[#FEED01] group-hover:rotate-[-45deg]`}><Icon name="arrow" size={24} /></span>
              <span className={`${BTN} h-[52px] flex-1 border-white/80 bg-transparent px-[26px] text-white group-hover:bg-white group-hover:text-black sm:flex-none`}>Join Our Team</span>
            </a>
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
                  <i className="h-[10px] w-[10px] shrink-0 rounded-full bg-[#34A853] lg:h-3 lg:w-3" />Mindcarve Creative Agency • Open for Talent
                </div>
              </div>

              {/* image + feature cards
                  phone/tablet: image on top (4:3 -> 16:9), cards below
                  laptop 16:9, desktop 16:7: cards float over the image */}
              <div className="relative bg-[#171717] lg:aspect-[16/9] xl:aspect-[16/7]">
                <div className="relative aspect-[4/3] overflow-hidden after:absolute after:inset-0 after:bg-[linear-gradient(0deg,rgba(0,0,0,.55),rgba(0,0,0,0)_55%)] after:content-[''] sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto lg:after:bg-[linear-gradient(0deg,rgba(0,0,0,.85),rgba(0,0,0,0)_55%)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="absolute inset-0 block h-full w-full object-cover" src="/Career1.png" alt="" />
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
              <img className="absolute inset-0 block h-full w-full object-cover" src="/Career2.png" alt="" />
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
                  <p className="text-[clamp(13px,12px_+_.15vw,14.5px)] leading-[1.55] text-[#9CA3AF]">{s.text}</p>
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
                <a href="#apply" className="group flex w-full items-center gap-2 no-underline md:w-auto">
                  <span className={`${CIRCLE} h-[52px] w-[52px] bg-white group-hover:rotate-[-45deg]`}><Icon name="arrow" size={24} /></span>
                  <span className={`${BTN} h-[52px] flex-1 border-black bg-black px-[26px] text-white group-hover:bg-white group-hover:text-black md:flex-none`}>Let’s Connect</span>
                </a>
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

            <form
              onSubmit={onSubmit}
              className={`relative flex min-w-0 flex-col gap-8 overflow-hidden rounded-[clamp(22px,2.4vw,31px)] bg-[#0C0D12] px-4 py-6 shadow-[0_32px_64px_-15px_rgba(0,0,0,.25)] sm:gap-10 sm:p-8 lg:gap-[50px] lg:p-[clamp(32px,3.6vw,52px)] ${OUT13} outline-[#1F1F27] before:pointer-events-none before:absolute before:right-0 before:top-px before:h-[248px] before:w-[248px] before:rounded-full before:bg-[rgba(255,230,0,.05)] before:blur-[83px] before:content-[''] [&>*]:relative`}
            >
              <div className="flex items-center gap-4 border-b border-[rgba(31,31,39,.6)] pb-6 sm:gap-[18px] sm:pb-8 lg:pb-[50px]">
                <span className={`${ICO_YELLOW} h-12 w-12 shrink-0 rounded-[14px] sm:h-[52px] sm:w-[52px] sm:rounded-[15px] ${OUT13} outline-[#FFE600]/20`}>
                  <Icon name="message" size={22} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[clamp(22px,18px_+_1vw,30px)] font-semibold leading-[1.3]">Send Us a Message</h3>
                  <p className="text-[15px] leading-[1.5] text-[#9496A1] sm:text-[18px]">Fill in the details below and our team will get in touch.</p>
                </div>
              </div>

              <div className="flex flex-col gap-5 sm:gap-[26px]">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-[26px]">
                  <div className="flex min-w-0 flex-col gap-[10px]">
                    <label htmlFor="name" className={LABEL}>Full Name</label>
                    <div className="relative">
                      <Icon name="user" size={18} color="#6B7280" className={ICON_L} />
                      <input id="name" autoComplete="name" className={INPUT} required placeholder="e.g. Aditya" value={form.name} onChange={set("name")} />
                    </div>
                  </div>
                  <div className="flex min-w-0 flex-col gap-[10px]">
                    <label htmlFor="email" className={LABEL}>Email Address</label>
                    <div className="relative">
                      <Icon name="mail" size={20} color="#6B7280" className={ICON_L} />
                      <input id="email" type="email" autoComplete="email" className={INPUT} required placeholder="aditya@example.com" value={form.email} onChange={set("email")} />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-[26px]">
                  <div className="flex min-w-0 flex-col gap-[10px]">
                    <label htmlFor="phone" className={LABEL}>Phone Number</label>
                    <div className="relative">
                      <Icon name="phone" size={20} color="#6B7280" className={ICON_L} />
                      <input id="phone" type="tel" autoComplete="tel" className={INPUT} required placeholder="+91 98765 43210" value={form.phone} onChange={set("phone")} />
                    </div>
                  </div>
                  <div className="flex min-w-0 flex-col gap-[10px]">
                    <label htmlFor="role" className={LABEL}>Role You&apos;re Interested In</label>
                    <div className="relative">
                      <Icon name="briefcase" size={20} color="#6B7280" className={ICON_L} />
                      <select id="role" className={SELECT} required value={form.role} onChange={set("role")}>
                        <option value="" disabled>Select a role</option>
                        {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                      <Icon name="chevron" size={24} color="#FEED01" className={ICON_R} />
                    </div>
                  </div>
                </div>

                <div className="flex min-w-0 flex-col gap-[10px]">
                  <label htmlFor="exp" className={LABEL}>Experience Level</label>
                  <div className="relative">
                    <Icon name="briefcase" size={22} color="#6B7280" className={ICON_L} />
                    <select id="exp" className={SELECT} required value={form.experience} onChange={set("experience")}>
                      <option value="" disabled>Select your experience level</option>
                      {EXPERIENCE.map((x) => <option key={x} value={x}>{x}</option>)}
                    </select>
                    <Icon name="chevron" size={24} color="#FEED01" className={ICON_R} />
                  </div>
                </div>

                <div className="flex min-w-0 flex-col gap-[10px]">
                  <label htmlFor="about" className={LABEL}>
                    <span>Tell us about yourself / Portfolio link</span>
                    <small className="shrink-0 text-[13px] font-normal normal-case leading-[21px] tracking-normal text-white sm:text-[14px]">{form.about.length}/500</small>
                  </label>
                  <textarea
                    id="about"
                    className={TEXTAREA}
                    maxLength={500}
                    placeholder="Provide a quick intro, links to Behance, GitHub, Dribbble or live projects..."
                    value={form.about}
                    onChange={set("about")}
                  />
                </div>

                <div className="flex flex-col items-stretch gap-4 rounded-[15px] bg-[#12131A] p-4 outline outline-1 -outline-offset-1 outline-[#FFFDDD]/70 sm:flex-row sm:items-center sm:justify-between sm:p-[21px]">
                  <div className="flex min-w-0 items-center gap-[15px]">
                    <span className={`${ICO_YELLOW} h-12 w-12 rounded-[10px] sm:h-[52px] sm:w-[52px] ${OUT13} outline-[#FFE600]/30`}>
                      <Icon name="upload" size={24} />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-[17px] font-medium leading-[26px] sm:text-[18px]">Upload Your Resume</h4>
                      <p className="truncate text-[13px] leading-[21px] text-[#9CA3AF] sm:text-[14px]">{fileName || "PDF, DOC, DOCX (Max 5MB)"}</p>
                    </div>
                  </div>
                  <label className={`cursor-pointer whitespace-nowrap rounded-[10px] bg-[#1E202B] px-[21px] py-[11px] text-center text-[16px] font-medium leading-[21px] text-[#E5E7EB] transition-colors hover:bg-[#2a2d3b] ${OUT13} outline-[#374151]`}>
                    Choose File
                    <input type="file" accept=".pdf,.doc,.docx" onChange={onFile} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="flex items-center gap-[9px]">
                <span className={`${CIRCLE} h-14 w-14 border border-[#FEED01] sm:h-[63px] sm:w-[63px]`}>
                  <Icon name="send" size={22} color="#FEED01" />
                </span>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`${BTN} h-14 min-w-0 flex-1 border-[#FEED01] bg-[#FEED01] px-5 text-[18px] text-black hover:bg-[#f5e300] disabled:cursor-not-allowed disabled:opacity-60 sm:h-[63px] sm:px-[26px] sm:text-[21px]`}
                >
                  {status === "sending" ? "Sending..." : "Send Application"}
                </button>
              </div>
              {status === "sent" && <p className={`m-0 text-[16px] ${Y}`}>Application sent. We&apos;ll be in touch soon.</p>}
              {status === "error" && <p className="m-0 text-[16px] text-[#F87171]">Something went wrong. Please try again.</p>}
            </form>
          </div>
        </div>
      </section>

      <div className={WRAP}><hr className={DIVIDER} /></div>
    </main>
  );
}