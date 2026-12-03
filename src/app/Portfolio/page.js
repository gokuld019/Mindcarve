"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Outfit, Rethink_Sans } from "next/font/google";
import { PROJECTS } from "@/data/portfolioData";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-outfit" });
const rethink = Rethink_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-rethink" });

const PER_PAGE = 9; // 3 columns x 3 rows, same as the design
const PORTFOLIO_PDF = "/Mindcarve-Portfolio.pdf"; // put the file in /public

// Filter tabs. "match" is the tag a project must have; null shows everything.
const TABS = [
  { label: "All work", match: null },
  { label: "Websites", match: "Website Design" },
  { label: "SEO", match: "SEO" },
  { label: "Printing", match: "Printing" },
  { label: "Branding", match: "Branding" },
];

function Arrow({ size = 24, color = "#000", sw = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />
    </svg>
  );
}

function Download({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" />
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

// 1 2 3 ... last, sliding around the current page
function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, 2, 3, total, current - 1, current, current + 1]);
  const pages = [...set].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  pages.forEach((p, i) => {
    if (i && p - pages[i - 1] > 1) out.push("gap" + p);
    out.push(p);
  });
  return out;
}

/* ---------- shared Tailwind class strings ---------- */
const WRAP = "mx-auto max-w-[1728px] px-20 max-[1100px]:px-8 max-[640px]:px-4";
const Y = "text-[#FEED01]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#FEED01]";
const CIRCLE = "flex shrink-0 items-center justify-center rounded-full bg-[#FEED01]";
const BTN = "inline-flex items-center justify-center gap-[10px] whitespace-nowrap rounded-full border font-medium no-underline";
const BTN_OUTLINE = `${BTN} border-white bg-transparent text-white`;

export default function PortfolioPage() {
  const [tab, setTab] = useState(0);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const match = TABS[tab].match;
    return match ? PROJECTS.filter((p) => p.tags.includes(match)) : PROJECTS;
  }, [tab]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const changeTab = (i) => {
    setTab(i);
    setPage(1);
  };

  const goTo = (p) => {
    setPage(p);
    document.getElementById("work-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className={`${outfit.variable} ${rethink.variable} overflow-x-hidden bg-black font-[family-name:var(--f-outfit)] text-white`}>
      {/* HERO + FILTERS */}
      <section className="pt-[clamp(150px,11vw,200px)] max-[640px]:pt-32">
        <div className={WRAP}>
          <span className="inline-flex items-center gap-[10px] rounded-full bg-white/[.04] px-4 py-[5px] text-[18px] font-semibold uppercase leading-[21.6px] tracking-[.07em] outline outline-[1.35px] -outline-offset-[1.35px] outline-white/10">
            <i className="h-2 w-2 rounded-full bg-[#FFE600]" />Our Works
          </span>
          <h1 className="mt-6 max-w-[960px] font-[family-name:var(--f-rethink)] text-[70px] font-normal leading-[1.15] max-[1100px]:text-[54px] max-[640px]:text-[36px]">
            Ideas Made Visible. Take a Look at <b className={`font-bold ${Y}`}>Our Projects.</b>
          </h1>

          <div className="mt-11 flex flex-wrap gap-12 max-[640px]:mt-8 max-[640px]:gap-6" role="tablist" aria-label="Filter projects">
            {TABS.map((t, i) => (
              <button
                key={t.label}
                type="button"
                role="tab"
                aria-selected={tab === i}
                onClick={() => changeTab(i)}
                className={`cursor-pointer border-0 border-b-[3.35px] bg-transparent pb-[7px] text-[23.5px] leading-[35px] transition-colors duration-200 hover:text-white max-[640px]:text-[18px] max-[640px]:leading-7 ${FOCUS} focus-visible:outline-offset-4 ${
                  tab === i ? "border-[#FEED01] font-semibold text-white" : "border-transparent font-medium text-[#A3A3A3]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* GRID */}
          <div
            id="work-grid"
            className="mt-14 grid scroll-mt-[120px] grid-cols-3 gap-x-[42px] gap-y-[60px] max-[1100px]:grid-cols-2 max-[640px]:mt-9 max-[640px]:grid-cols-1 max-[640px]:gap-11"
          >
            {visible.length === 0 && (
              <p className="col-span-full py-[60px] text-center text-[20px] text-[#A3A3A3]">No projects in this category yet.</p>
            )}
            {visible.map((p) => (
  <article key={p.id} className="group">
    <Link
      href={`/Portfolio/${p.id}`}
      aria-label={`View ${p.title}`}
      className={`block rounded-[21px] no-underline ${FOCUS}`}
    >
      <div
        className={`relative overflow-hidden rounded-[21px] px-[31.8px] py-[28.6px] outline outline-[1.33px] -outline-offset-[1.33px] outline-white/5 max-[640px]:p-5 ${
          p.featured
            ? "bg-[linear-gradient(179deg,#FEED01,#000)]"
            : "bg-[linear-gradient(151deg,#1B1C20,#0A0A0C)]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="block aspect-[411/307] w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          src={p.image}
          alt={p.title}
          loading="lazy"
        />
        <span className="absolute left-[22.5px] top-[22.5px] rounded-full bg-black/60 px-[15.9px] py-[5.3px] text-[13.25px] font-bold uppercase leading-[19.9px] tracking-[.05em] text-[#D4D4D4] outline outline-[1.33px] -outline-offset-[1.33px] outline-white/10 backdrop-blur-[16px]">
          {p.badge}
        </span>
      </div>
    </Link>

    <h2 className="mb-1 mt-[21px] text-[24px] font-bold leading-[37px]">
      <Link href={`/Portfolio/${p.id}`} className="text-white no-underline">
        {p.title}
      </Link>
    </h2>
    <p className="mb-6 text-[18px] leading-[30px] text-[#A3A3A3]">{p.text}</p>

    <div className="flex items-center gap-2">
      <Link href={`/Portfolio/${p.id}`} aria-hidden="true" tabIndex={-1} className={`${CIRCLE} h-[45px] w-[45px]`}>
        <Arrow size={20} />
      </Link>
      <Link href={`/Portfolio/${p.id}`} className={`${BTN_OUTLINE} h-[45px] px-[21.5px] text-[14.8px]`}>
        Explore Our Work
      </Link>
    </div>
  </article>
))}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <nav
              className="mt-16 flex items-center justify-between gap-4 border-t-[1.32px] border-white/[.12] pt-[42px] max-[640px]:mt-11 max-[640px]:pt-7"
              aria-label="Pagination"
            >
              <button
                type="button"
                disabled={page === 1}
                onClick={() => goTo(page - 1)}
                className={`flex cursor-pointer items-center gap-[10px] border-0 bg-transparent p-0 text-[18px] leading-[26px] text-[#E5E5E5] disabled:cursor-not-allowed disabled:opacity-30 ${FOCUS}`}
              >
                <i className="flex h-[37px] w-[37px] items-center justify-center rounded-full bg-[#171717] outline outline-[1.32px] -outline-offset-[1.32px] outline-[#404040]">
                  <Arrow size={18} color="#fff" sw={1.8} />
                </i>
                <span className="max-[640px]:hidden">Previous</span>
              </button>
              <div className="flex items-center gap-[10px] max-[640px]:gap-1">
                {pageList(page, totalPages).map((p) =>
                  typeof p === "string" ? (
                    <span className="px-[5px] text-[18px] text-[#525252]" key={p}>…</span>
                  ) : (
                    <button
                      key={p}
                      type="button"
                      aria-current={p === page ? "page" : undefined}
                      onClick={() => goTo(p)}
                      className={`h-[37px] w-[37px] cursor-pointer rounded-full border-0 text-[16px] font-medium leading-none ${FOCUS} ${
                        p === page ? "bg-[#FEED01] text-black" : "bg-transparent text-white"
                      }`}
                    >
                      {p}
                    </button>
                  )
                )}
              </div>
              <button
                type="button"
                disabled={page === totalPages}
                onClick={() => goTo(page + 1)}
                className={`flex cursor-pointer items-center gap-[10px] border-0 bg-transparent p-0 text-[18px] leading-[26px] text-[#E5E5E5] disabled:cursor-not-allowed disabled:opacity-30 ${FOCUS}`}
              >
                <span className="max-[640px]:hidden">Next</span>
                <i className="flex h-[37px] w-[37px] items-center justify-center rounded-full bg-[#171717] outline outline-[1.32px] -outline-offset-[1.32px] outline-[#404040]">
                  <Arrow size={18} color="#fff" sw={1.8} />
                </i>
              </button>
            </nav>
          )}

          {/* PORTFOLIO DOWNLOAD BANNER */}
          <div className="mt-20 max-[640px]:mt-14">
            <div className="relative flex items-center justify-between gap-8 overflow-hidden rounded-[35px] bg-[linear-gradient(90deg,#14141C,#1A1A24_50%,#121218)] p-[69px] shadow-[0_36px_72px_-17px_rgba(0,0,0,.25)] outline outline-[1.44px] -outline-offset-[1.44px] outline-[#FFE600]/30 after:pointer-events-none after:absolute after:-right-[30px] after:-top-[102px] after:h-[461px] after:w-[461px] after:rounded-full after:bg-[#FFE600]/15 after:blur-[92px] after:content-[''] [&>*]:relative [&>*]:z-[1] max-[1100px]:flex-col max-[1100px]:items-start max-[1100px]:p-11 max-[640px]:px-5 max-[640px]:py-7">
              <div>
                <h2 className="text-[52px] font-bold leading-[57.6px] max-[1100px]:text-[42px] max-[1100px]:leading-[48px] max-[640px]:text-[32px] max-[640px]:leading-[38px]">
                  Want to see <span className={Y}>our Portfolio?</span>
                </h2>
                <p className="mt-[11px] max-w-[830px] text-[24px] leading-[34.6px] text-[#D1D5DB] max-[640px]:text-[18px] max-[640px]:leading-7">
                  Explore our latest works and real project success stories.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`${CIRCLE} h-16 w-16 max-[640px]:h-[52px] max-[640px]:w-[52px]`}><Download /></span>
                <a
                  href={PORTFOLIO_PDF}
                  download
                  className={`${BTN} h-16 border-white bg-white px-[31px] text-[21.5px] text-black max-[640px]:h-[52px] max-[640px]:px-[22px] max-[640px]:text-[17px]`}
                >
                  Download Portfolio
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER (uses /public/cta-bg.png) */}
      <section className="mx-auto max-w-[1728px] px-[clamp(20px,4.6vw,80px)]">
        <div className="mt-[100px] border-t-[1.32px] border-[#272726] pt-[clamp(24px,3.2vw,60px)] pb-[clamp(24px,3.2vw,60px)] max-[640px]:mt-16">
          {/* Panel with the background image */}
          <div className="relative flex min-h-[clamp(460px,42vw,720px)] items-center justify-center overflow-hidden bg-black px-6 py-[clamp(56px,6vw,100px)]">
            <Image
              src="/cta-bg.png"
              alt=""
              fill
              sizes="(max-width: 1728px) 100vw, 1568px"
              className="object-cover"
              aria-hidden="true"
              priority={false}
            />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="inline-flex items-center justify-center rounded-full bg-[#FEED01] px-[18px] py-[6px] text-[16px] font-medium text-black">
                Change starts here!
              </span>

              <h2 className="mt-6 max-w-[700px] font-[family-name:var(--f-rethink)] text-[clamp(34px,3.55vw,61px)] font-bold leading-[1.18] text-white">
                Let&apos;s <span className={Y}>Create Something</span> Great
              </h2>

              <p className="mt-7 max-w-[667px] text-[clamp(16px,1.18vw,20px)] font-normal leading-[1.7] text-[#989898]">
                Have an idea in mind? Let&apos;s turn it into creative designs, meaningful brand experiences and work that makes your business stand out.
              </p>

              <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
                <div className="flex items-center gap-2">
                  <span className={`${CIRCLE} h-[52px] w-[52px]`}><Arrow size={21} /></span>
                  <Link href="/Contactus" className={`${BTN_OUTLINE} h-[52px] px-6 text-[16px]`}>Contact Us</Link>
                </div>
                <a
                  href="https://wa.me/917305940914"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BTN} h-[52px] border-[#242634] bg-white px-[30px] text-[15px] font-semibold text-[#34A853]`}
                >
                  WhatsApp Us
                  <Whatsapp />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}