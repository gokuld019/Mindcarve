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

/* ---------- shared Tailwind class strings ---------- */
const RT = "font-[family-name:var(--f-rethink)]";
const JK = "font-[family-name:var(--f-jakarta)]";
const GR = "font-[family-name:var(--f-grotesk)]";

const WRAP = "mx-auto max-w-[1728px] px-20 max-[1100px]:px-8 max-[640px]:px-4";
const Y = "text-[#FEED01]";
const DIVIDER = "m-0 border-0 border-t-[1.3px] border-[#272726]";

// 1.3px inner outline (works on top of images, unlike an inset ring)
const OUT13 = "outline outline-[1.3px] -outline-offset-[1.3px]";
const CIRCLE = "flex shrink-0 items-center justify-center rounded-full";
const BTN = "inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-full border text-[18px] font-medium leading-[26px] no-underline";
const ICO_YELLOW = "flex shrink-0 items-center justify-center bg-[#FFE600]";

const INPUT_COMMON =
  "w-full appearance-none rounded-[15px] border-0 bg-[#14151C] text-[18px] leading-[26px] text-white outline outline-[1.3px] -outline-offset-[1.3px] outline-[#1F1F27] placeholder:text-[#6B7280] focus:outline-[2px] focus:-outline-offset-2 focus:outline-[#FEED01]";
const INPUT = `${INPUT_COMMON} py-[17px] pl-[52px] pr-[21px]`;
const SELECT = `${INPUT_COMMON} cursor-pointer py-[17px] pl-[52px] pr-12 invalid:text-[#6B7280] [&>option]:bg-[#14151C] [&>option]:text-white`;
const TEXTAREA = `${INPUT_COMMON} min-h-[140px] resize-y p-[18px]`;
const ICON_L = "pointer-events-none absolute left-[18px] top-1/2 -translate-y-1/2";
const ICON_R = "pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2";
const LABEL = "flex justify-between text-[16px] font-semibold uppercase leading-[21px] tracking-[.77px] text-[#D1D5DB]";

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
      className={`${outfit.variable} ${rethink.variable} ${jakarta.variable} ${grotesk.variable} overflow-x-hidden bg-black font-[family-name:var(--f-outfit)] text-white`}
    >
      {/* HERO */}
      <section className="pt-[120px] max-[640px]:pt-16">
        <div className={WRAP}>
          <span className="inline-flex items-center gap-[10px] rounded-full bg-white/[.04] px-4 py-[5px] text-[18px] font-semibold uppercase leading-4 tracking-[1.2px] outline outline-[1.35px] -outline-offset-[1.35px] outline-white/10">
            <i className="h-2 w-2 rounded-full bg-[#FFE600]" />Careers
          </span>
          <h1 className={`${RT} mt-6 max-w-[900px] text-[70px] font-normal leading-[1.15] max-[1100px]:text-[54px] max-[640px]:text-[38px]`}>
            Build Your Career Create <b className={`font-bold ${Y}`}>Something Amazing!</b>
          </h1>
          <p className="mb-8 mt-6 max-w-[830px] text-[22px] leading-[37.8px] text-[#B3B3B3] max-[640px]:text-[18px] max-[640px]:leading-[30px]">
            Bring your ideas to life at Mind Carve, where creative minds think beyond the obvious. Explore possibilities and create impactful brands, campaigns and experiences.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className={`${CIRCLE} h-[52px] w-[52px] bg-[#FEED01]`}><Icon name="arrow" size={24} /></span>
              <a href="#apply" className={`${BTN} border-white bg-transparent px-[26px] py-[13px] text-white`}>Join Our Team</a>
            </div>
            <a href="#roles" className={`${BTN} border-[#242634] bg-[#111217] px-[34px] py-4 font-semibold text-[#D1D5DB]`}>
              Explore Culture &amp; Roles
              <Icon name="arrow" size={17} color="#FEED01" sw={1.6} />
            </a>
          </div>

          <div className="relative mt-[60px] pt-[30px] before:absolute before:-bottom-2 before:-inset-x-1.5 before:top-6 before:rounded-[37px] before:bg-[linear-gradient(90deg,rgba(255,230,0,.2),rgba(234,179,8,.1)_50%,rgba(234,179,8,0))] before:opacity-60 before:blur-[37px] before:content-['']">
            <div className="relative overflow-hidden rounded-[37px] bg-[#0C0D12] shadow-[0_38px_77px_-18px_rgba(0,0,0,.25)] outline outline-[1.5px] -outline-offset-[1.5px] outline-[#1F1F27]">
              <div className="flex items-center justify-between gap-4 border-b-[1.5px] border-[rgba(31,31,39,.7)] bg-[rgba(17,18,24,.9)] px-[37px] py-6 text-[18px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:px-5 max-[640px]:py-4 max-[640px]:text-[14px]">
                <div className="flex items-center gap-3">
                  <i className="h-[18px] w-[18px] rounded-full bg-[rgba(239,68,68,.8)]" />
                  <i className="h-[18px] w-[18px] rounded-full bg-[rgba(234,179,8,.8)]" />
                  <i className="h-[18px] w-[18px] rounded-full bg-[rgba(34,197,94,.8)]" />
                  <span className="pl-[18px]">mindcarve://careers/creative-studio-culture</span>
                </div>
                <div className="flex items-center gap-3 font-medium">
                  <i className="h-3 w-3 rounded-full bg-[#34A853]" />Mindcarve Creative Agency • Open for Talent
                </div>
              </div>
              <div className="relative h-[674px] overflow-hidden bg-[#171717] after:absolute after:inset-0 after:bg-[linear-gradient(0deg,rgba(0,0,0,.8),rgba(0,0,0,0)_50%)] after:content-[''] max-[1100px]:h-auto max-[1100px]:px-5 max-[1100px]:pb-5 max-[1100px]:pt-[200px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="absolute inset-0 block h-full w-full object-cover" src="/Career1.png" alt="" />
                <div className="absolute inset-x-[60px] bottom-[38px] z-[2] flex gap-6 max-[1100px]:relative max-[1100px]:inset-x-auto max-[1100px]:bottom-auto max-[1100px]:flex-col">
                  {FEATURES.map((f) => (
                    <div
                      key={f.title}
                      className="flex flex-1 items-center gap-[18px] rounded-[18px] bg-[rgba(5,5,7,.8)] px-6 py-[34px] backdrop-blur-[18px] outline outline-[1.5px] -outline-offset-[1.5px] outline-[rgba(31,31,39,.8)]"
                    >
                      <span className={`${ICO_YELLOW} h-[61px] w-[61px] rounded-xl outline outline-[1.5px] -outline-offset-[1.5px] outline-[#FFE600]/30`}>
                        <Icon name={f.icon} size={28} />
                      </span>
                      <div>
                        <h3 className={`${JK} mb-2 text-[21px] font-semibold leading-[30px]`}>{f.title}</h3>
                        <p className="text-[18px] leading-[24.5px] text-[#9CA3AF]">{f.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={`${WRAP} mt-14`}><hr className={DIVIDER} /></div>

      {/* CULTURE + STATS */}
      <section className="py-14" id="roles">
        <div className={WRAP}>
          <h2
            className={`${RT} mx-auto mb-14 mt-12 max-w-[946px] text-center text-[clamp(30px,3.45vw,60px)] font-bold leading-[1.2] min-[901px]:max-w-[60%]`}
          >
            <span className={Y}>Great ideas</span> <span className="font-normal text-white">begin with minds that think</span>{" "}
            <span className={Y}>differently and create</span> <span className="font-normal text-white">what matters.</span>
          </h2>

          <div className="grid grid-cols-[40%_1fr] items-center gap-[clamp(16px,1.8vw,31px)] max-[900px]:grid-cols-1">
            {/* photo card */}
            <div className="relative aspect-square overflow-hidden rounded-[clamp(14px,1.2vw,21px)] bg-[#0D0E14] outline outline-[1.3px] -outline-offset-[1.3px] outline-[#1F1F27] after:absolute after:inset-0 after:bg-[linear-gradient(0deg,rgba(0,0,0,.8),rgba(0,0,0,.2)_50%,rgba(0,0,0,0))] after:content-[''] max-[900px]:aspect-auto max-[900px]:min-h-[380px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="absolute inset-0 block h-full w-full object-cover" src="/Career2.png" alt="" />
              <div className="absolute inset-x-[clamp(14px,1.5vw,26px)] bottom-[clamp(14px,1.5vw,26px)] z-[1] flex flex-col items-start gap-[10px]">
                <span className="rounded-full bg-[#FFE600] px-[clamp(10px,.9vw,15px)] py-[clamp(3px,.3vw,5px)] text-[clamp(11px,1.05vw,18px)] font-semibold uppercase leading-[1.2] text-black">
                  Culture First
                </span>
                <p className="text-[clamp(12px,1.15vw,20px)] font-semibold leading-[1.4]">
                  Where curious minds design experiences that endure.
                </p>
              </div>
            </div>

            {/* stats (vertically centred next to the photo) */}
            <div className="grid grid-cols-2 gap-[clamp(14px,1.8vw,31px)] max-[640px]:grid-cols-1">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-[clamp(14px,1.2vw,21px)] bg-[#0E0F14] p-[clamp(18px,2.4vw,41px)] outline outline-[1.3px] -outline-offset-[1.3px] outline-[#1F1F27]"
                >
                  <div className={`${GR} text-[clamp(44px,4.4vw,77px)] font-bold leading-none`}>
                    {s.value}<span className={Y}>+</span>
                  </div>
                  <h4 className="mb-[5px] mt-[10px] text-[clamp(13px,1.15vw,20px)] font-medium leading-[1.55] text-[#D1D5DB]">{s.label}</h4>
                  <p className="text-[clamp(10px,.8vw,14px)] leading-[1.47] text-[#9CA3AF]">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className={WRAP}><hr className={DIVIDER} /></div>

      {/* IMPACT BANNER */}
      <section className="py-14">
        <div className={WRAP}>
          {/* background = same dark-to-grey gradient as before, image removed */}
          <div className="relative overflow-hidden rounded-[31px] shadow-[0_32px_64px_-15px_rgba(0,0,0,.25)] outline outline-[1.3px] -outline-offset-[1.3px] outline-[#1F1F27] [background:linear-gradient(90deg,#07070A,rgba(7,7,10,.9)_50%,rgba(7,7,10,0)),#4B4C53]">
            <div className="relative flex flex-col gap-[52px] p-[82px] max-[1100px]:p-12 max-[640px]:gap-8 max-[640px]:px-5 max-[640px]:py-7">
              <div className="max-w-[866px]">
                <div className="text-[16px] font-bold uppercase leading-[21px] tracking-[1.55px] text-[#FFE600]">Transformative Impact</div>
                <h2 className={`${RT} my-[15px] text-[62px] font-normal leading-[62px] max-[1100px]:text-[48px] max-[1100px]:leading-[50px] max-[640px]:text-[36px] max-[640px]:leading-[40px]`}>
                  Make <b className={`font-bold ${Y}`}>Ideas</b> Impossible to Ignore.
                </h2>
                <p className={`${JK} text-[23px] font-normal leading-9 text-[#D1D5DB] max-[640px]:text-[18px] max-[640px]:leading-7`}>
                  From brand identities to campaigns and digital experiences, we create work that captures attention and gives businesses a character of their own.
                </p>
              </div>
              <div className="flex items-center justify-between gap-6 rounded-[21px] bg-[#FFE600] p-[26px] text-black max-[640px]:flex-col max-[640px]:items-start">
                <div className="flex items-center gap-[15px]">
                  <span className={`${CIRCLE} h-[41px] w-[41px] bg-white`}><Icon name="rocket" size={20} /></span>
                  <span className="text-[22px] font-bold uppercase leading-[31px] tracking-[.5px] max-[640px]:text-[16px] max-[640px]:leading-6">
                    Ready to elevate your career &amp; build the extraordinary?
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`${CIRCLE} h-[52px] w-[52px] bg-white`}><Icon name="arrow" size={24} /></span>
                  <a href="#apply" className={`${BTN} border-black bg-black px-[26px] py-[13px] text-white`}>Let’s Connect</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={WRAP}><hr className={DIVIDER} /></div>

      {/* CAREERS + FORM */}
      <section id="apply">
        <div className={WRAP}>
          <div className="grid grid-cols-[605px_1fr] items-start gap-[81px] pb-16 pt-14 max-[1100px]:grid-cols-1 max-[1100px]:gap-14">
            <div>
              <div className="text-[18px] font-semibold uppercase leading-[21px] tracking-[1.55px] text-[#FFE600]">Careers At Our Company</div>
              <h2 className={`${RT} mt-3 text-[61px] font-medium leading-[62px] max-[640px]:text-[38px] max-[640px]:leading-[42px]`}>
                Let’s Shape The <b className={`font-medium ${Y}`}>Future Together.</b>
              </h2>
              <p className="mt-[15px] text-[22px] leading-[33.5px] text-[#D1D5DB] max-[640px]:text-[18px] max-[640px]:leading-7">
                Have a question or want to explore career opportunities with us? Drop us a message, we’d love to hear from you!
              </p>

              <div className="mt-10 flex flex-col gap-5">
                {PERKS.map((p) => (
                  <div key={p.title} className={`flex gap-[21px] rounded-[21px] bg-[#101117] p-[26px] ${OUT13} outline-[rgba(31,31,39,.8)]`}>
                    <span className={`${ICO_YELLOW} h-[62px] w-[62px] rounded-[15px] ${OUT13} outline-[#FFE600]/30`}>
                      <Icon name={p.icon} size={24} />
                    </span>
                    <div>
                      <h3 className="mb-1 text-[22px] font-semibold leading-9">{p.title}</h3>
                      <p className="text-[18px] leading-[29px] text-[#9496A1]">{p.text}</p>
                    </div>
                  </div>
                ))}
                <div className={`flex gap-[21px] rounded-[21px] bg-[#FFFDDD] p-[31px] text-black ${OUT13} outline-[#FFE600]/30`}>
                  <span className={`${CIRCLE} h-[30px] w-[30px] bg-[#FFE600]`}><Icon name="plus" size={16} /></span>
                  <div>
                    <h3 className="mb-[5px] text-[20.6px] font-semibold leading-[31px]">Don&apos;t see the right role?</h3>
                    <p className="text-[18px] leading-[25.8px] text-[#6D6B44]">Send your resume anyway! We&apos;re always excited to meet great talent.</p>
                  </div>
                </div>
              </div>
            </div>

            <form
              onSubmit={onSubmit}
              className={`relative flex flex-col gap-[50px] overflow-hidden rounded-[31px] bg-[#0C0D12] p-[52px] shadow-[0_32px_64px_-15px_rgba(0,0,0,.25)] ${OUT13} outline-[#1F1F27] before:pointer-events-none before:absolute before:right-0 before:top-px before:h-[248px] before:w-[248px] before:rounded-full before:bg-[rgba(255,230,0,.05)] before:blur-[83px] before:content-[''] [&>*]:relative max-[640px]:gap-8 max-[640px]:px-[18px] max-[640px]:py-6`}
            >
              <div className="flex items-center gap-[18px] border-b-[1.3px] border-[rgba(31,31,39,.6)] pb-[50px] max-[640px]:pb-7">
                <span className={`${ICO_YELLOW} h-[52px] w-[52px] rounded-[15px] ${OUT13} outline-[#FFE600]/20`}>
                  <Icon name="message" size={22} />
                </span>
                <div>
                  <h3 className="text-[30px] font-semibold leading-[41px] max-[640px]:text-[24px] max-[640px]:leading-8">Send Us a Message</h3>
                  <p className="text-[18px] leading-[26px] text-[#9496A1]">Fill in the details below and our team will get in touch.</p>
                </div>
              </div>

              <div className="flex flex-col gap-[26px]">
                <div className="grid grid-cols-2 gap-[26px] max-[640px]:grid-cols-1">
                  <div className="flex min-w-0 flex-col gap-[10px]">
                    <label htmlFor="name" className={LABEL}>Full Name</label>
                    <div className="relative">
                      <Icon name="user" size={18} color="#6B7280" className={ICON_L} />
                      <input id="name" className={INPUT} required placeholder="e.g. Aditya" value={form.name} onChange={set("name")} />
                    </div>
                  </div>
                  <div className="flex min-w-0 flex-col gap-[10px]">
                    <label htmlFor="email" className={LABEL}>Email Address</label>
                    <div className="relative">
                      <Icon name="mail" size={20} color="#6B7280" className={ICON_L} />
                      <input id="email" type="email" className={INPUT} required placeholder="aditya@example.com" value={form.email} onChange={set("email")} />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-[26px] max-[640px]:grid-cols-1">
                  <div className="flex min-w-0 flex-col gap-[10px]">
                    <label htmlFor="phone" className={LABEL}>Phone Number</label>
                    <div className="relative">
                      <Icon name="phone" size={20} color="#6B7280" className={ICON_L} />
                      <input id="phone" type="tel" className={INPUT} required placeholder="+91 98765 43210" value={form.phone} onChange={set("phone")} />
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
                    Tell us about yourself / Portfolio link
                    <small className="text-[14px] font-normal normal-case leading-[21px] tracking-normal text-white">{form.about.length}/500</small>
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

                <div className="flex items-center justify-between gap-4 rounded-[15px] bg-[#12131A] p-[21px] outline outline-1 -outline-offset-1 outline-[#FFFDDD] max-[640px]:flex-col max-[640px]:items-start">
                  <div className="flex min-w-0 items-center gap-[15px]">
                    <span className={`${ICO_YELLOW} h-[52px] w-[52px] rounded-[10px] ${OUT13} outline-[#FFE600]/30`}>
                      <Icon name="upload" size={24} />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-[18px] font-medium leading-[26px]">Upload Your Resume</h4>
                      <p className="truncate text-[14px] leading-[21px] text-[#9CA3AF]">{fileName || "PDF, DOC, DOCX (Max 5MB)"}</p>
                    </div>
                  </div>
                  <label className={`cursor-pointer whitespace-nowrap rounded-[10px] bg-[#1E202B] px-[21px] py-[10px] text-[16px] font-medium leading-[21px] text-[#E5E7EB] ${OUT13} outline-[#374151]`}>
                    Choose File
                    <input type="file" accept=".pdf,.doc,.docx" onChange={onFile} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="flex items-center gap-[9px]">
                <span className={`${CIRCLE} h-[63px] w-[63px] border border-[#FEED01]`}>
                  <Icon name="send" size={22} color="#FEED01" />
                </span>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`${BTN} flex-1 border-[#FEED01] bg-[#FEED01] px-[26px] py-[13px] text-[21px] text-black disabled:cursor-not-allowed disabled:opacity-60`}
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