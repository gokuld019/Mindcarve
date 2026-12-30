"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Outfit, Rethink_Sans } from "next/font/google";
import { PROJECTS } from "@/data/portfolioData";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-outfit" });
const rethink = Rethink_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-rethink" });

const PER_PAGE = 9; // 3 columns x 3 rows on laptop/desktop
const PORTFOLIO_PDF = "/Mindcarve-Portfolio.pdf"; // put the file in /public

/* ---------- Banner grid lines ----------
   Cell size 65 x 67px, 2px faint white lines on black. */
const GRID_LINE = "rgba(255,255,255,0.07)";
const GRID_BG = {
  backgroundImage: `linear-gradient(to right, ${GRID_LINE} 2px, transparent 2px), linear-gradient(to bottom, ${GRID_LINE} 2px, transparent 2px)`,
  backgroundSize: "65px 67px",
};

/* ---------- Icons ---------- */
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

function Plus({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" aria-hidden="true" className={className}>
      <path d="M12 4v16M4 12h16" />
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

/* ============================================================
   Responsive system (mobile-first Tailwind, fluid clamp() sizes)
   ------------------------------------------------------------
   Phones        < 640   : 1 column, 16 / 11 images, stacked buttons
   Tablets       640-1023: 2 columns, 411 / 307 images
   Laptops       1024-1439: 3 columns
   Desktops      1440+   : 3 columns, wider gutters, max 1760px
   (clamp() values use `_` for spaces so Tailwind v3 and v4 both parse them)
   ============================================================ */
const WRAP = "mx-auto w-full max-w-[1680px] px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-16 min-[1700px]:px-20";
const Y = "text-[#FEED01]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#FEED01]";

/* ---------- Circle + outlined pill button (shared design) ----------
   Yellow circle  +  transparent pill with a thin white border, white text.
   GAP between the two is controlled by BTN_GAP_PX (12 = 12px, change to 16 for more space).
   Hover (hovering the button itself via group/btn):
     - circle fades yellow -> white (and the + rotates 90deg)
     - pill fills yellow, border + text switch to yellow / black */
const BTN_GAP_PX = 12; // gap between circle and pill (inline style so nothing can override it)
const CIRCLE_BASE =
  "grid shrink-0 place-items-center rounded-full bg-[#FEED01] transition-[transform,translate,scale,rotate,background-color] duration-300 will-change-transform group-hover/btn:bg-white";
const CIRCLE_ROTATE = "group-hover/btn:rotate-90";
const PILL_BASE =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/60 bg-transparent font-medium text-white transition-colors duration-300 group-hover/btn:border-[#FEED01] group-hover/btn:bg-[#FEED01] group-hover/btn:text-black";

export default function PortfolioPage() {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(PROJECTS.length / PER_PAGE));
  const visible = PROJECTS.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const goTo = (p) => {
    setPage(p);
    document.getElementById("work-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className={`${outfit.variable} ${rethink.variable} overflow-x-hidden bg-black font-[family-name:var(--f-outfit)] text-white antialiased [-webkit-text-size-adjust:100%]`}>
      {/* BANNER (grid lines background) */}
      <section className="relative pb-[clamp(56px,7vw,134px)] pt-[clamp(128px,11vw,163px)]">
        <div
          aria-hidden="true"
          style={GRID_BG}
          className="pointer-events-none absolute bottom-0 left-1/2 top-[72px] w-[calc(100%-32px)] -translate-x-1/2 sm:w-[90.6%] lg:top-24"
        />

        <div className={`${WRAP} relative`}>
          <span className="inline-flex items-center gap-[10px] rounded-full bg-white/[.04] px-4 py-[5px] text-[clamp(12px,11px_+_.3vw,16px)] font-semibold uppercase leading-[1.5] tracking-[.07em] outline outline-1 -outline-offset-1 outline-white/10 backdrop-blur">
            <i className="h-2 w-2 rounded-full bg-[#FFE600]" />
            Our Works
          </span>

          <h1 className="mt-5 max-w-[960px] font-[family-name:var(--f-rethink)] text-[clamp(2.1rem,1.2rem_+_3.4vw,4.4rem)] font-normal leading-[1.12] tracking-[-0.02em] [text-wrap:balance] sm:mt-6">
            Ideas Made Visible. Take a Look at <b className={`font-bold ${Y}`}>Our Projects.</b>
          </h1>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="relative">
        <div className={`${WRAP} relative`}>
          {/* GRID: 1 col phone, 2 col tablet, 3 col laptop/desktop */}
          <div
            id="work-grid"
            className="mt-10 grid scroll-mt-[100px] grid-cols-1 gap-x-6 gap-y-10 sm:mt-12 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:mt-14 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14 min-[1440px]:gap-x-[42px] min-[1440px]:gap-y-[60px]"
          >
            {visible.length === 0 && (
              <p className="col-span-full py-[60px] text-center text-[clamp(16px,1.2vw,20px)] text-[#A3A3A3]">No projects yet.</p>
            )}
            {visible.map((p) => (
              <article key={p.id} className="group min-w-0 [container-type:inline-size]">
                <Link
                  href={`/Portfolio/${p.id}`}
                  aria-label={`View ${p.title}`}
                  className={`block rounded-[clamp(16px,1.5vw,21px)] no-underline ${FOCUS}`}
                >
                  {/* Card padding is a % of the card width (sides 8.4%, top/bottom 6%) so the image
                      inset scales with the card. Badge sits 18px from the card's top-left corner,
                      overlapping the image corner. Black background for every project. The yellow gradient layer below
                      sits behind the image (-z-10 inside this isolated box) and fades in on hover. */}
                  <div
                    className="relative isolate overflow-hidden rounded-[clamp(16px,1.5vw,21px)] bg-[linear-gradient(151deg,#1B1C20,#0A0A0C)] p-3 outline outline-1 -outline-offset-1 outline-white/5 transition-all duration-300 sm:px-[8.4%] sm:py-[6%] group-hover:-translate-y-1 group-hover:outline-[#FEED01]/40"
                  >
                    {/* yellow gradient: hidden by default, shown on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(179deg,#FEED01,#000)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="block aspect-[16/11] w-full rounded-[10px] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:aspect-[411/307] sm:rounded-xl"
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                    />
                    <span className="absolute left-[18px] top-[18px] rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold uppercase leading-[1.5] tracking-[.05em] text-[#D4D4D4] outline outline-1 -outline-offset-1 outline-white/10 backdrop-blur-[16px] sm:px-[14px] sm:text-[12px] lg:text-[13px]">
                      {p.badge}
                    </span>
                  </div>
                </Link>

                <h2 className="mb-1 mt-4 text-[clamp(1.25rem,1.1rem_+_.45vw,1.5rem)] font-bold leading-[1.3] sm:mt-5">
                  <Link href={`/Portfolio/${p.id}`} className="text-white no-underline transition-colors hover:text-[#FEED01]">
                    {p.title}
                  </Link>
                </h2>

                {/* Description: one line from 1024px up. The font size follows the card width (cqw). */}
                <p
                  title={p.text}
                  className="mb-5 text-[clamp(15px,14px_+_.25vw,18px)] leading-[1.65] text-[#A3A3A3] [text-wrap:pretty] sm:mb-6 lg:overflow-hidden lg:text-ellipsis lg:whitespace-nowrap lg:text-[length:clamp(10px,3.6cqw,18px)]"
                >
                  {p.text}
                </p>

                {/* Explore Our Work: yellow + circle and an outlined pill, with a gap between them.
                    Named group (group/btn) so it reacts to hovering the button itself,
                    not the whole card. */}
                <div className="flex justify-end">
                  <Link
                    href={`/Portfolio/${p.id}`}
                    style={{ columnGap: BTN_GAP_PX }}
                    className={`group/btn inline-flex items-center no-underline ${FOCUS}`}
                  >
                    <span className={`${CIRCLE_BASE} ${CIRCLE_ROTATE} h-11 w-11 sm:h-[45px] sm:w-[45px]`}>
                      <Plus />
                    </span>
                    <span className={`${PILL_BASE} h-11 px-5 text-[14.5px] sm:h-[45px] sm:px-[21px] sm:text-[15px]`}>
                      Explore Our Work
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <nav
              className="mt-12 flex items-center justify-between gap-3 border-t border-white/[.12] pt-7 sm:mt-14 sm:pt-9 lg:mt-16 lg:pt-[42px]"
              aria-label="Pagination"
            >
              <button
                type="button"
                disabled={page === 1}
                onClick={() => goTo(page - 1)}
                className={`flex cursor-pointer items-center gap-[10px] border-0 bg-transparent p-0 text-[17px] leading-[26px] text-[#E5E5E5] transition-opacity disabled:cursor-not-allowed disabled:opacity-30 sm:text-[18px] ${FOCUS}`}
              >
                <i className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] outline outline-1 -outline-offset-1 outline-[#404040] sm:h-[37px] sm:w-[37px]">
                  <span className="rotate-180"><Arrow size={18} color="#fff" sw={1.8} /></span>
                </i>
                <span className="hidden sm:inline">Previous</span>
              </button>

              {/* phones: compact "1 / 5"  |  tablets and up: numbered pages */}
              <p className="text-[15px] font-medium tabular-nums text-[#E5E5E5] sm:hidden" aria-live="polite">
                <span className={Y}>{page}</span> <span className="text-[#525252]">/</span> {totalPages}
              </p>
              <div className="hidden items-center gap-[6px] sm:flex lg:gap-[10px]">
                {pageList(page, totalPages).map((p) =>
                  typeof p === "string" ? (
                    <span className="px-[5px] text-[18px] text-[#525252]" key={p}>…</span>
                  ) : (
                    <button
                      key={p}
                      type="button"
                      aria-current={p === page ? "page" : undefined}
                      onClick={() => goTo(p)}
                      className={`h-[37px] w-[37px] cursor-pointer rounded-full border-0 text-[16px] font-medium leading-none transition-colors ${FOCUS} ${
                        p === page ? "bg-[#FEED01] text-black" : "bg-transparent text-white hover:bg-white/10"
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
                className={`flex cursor-pointer items-center gap-[10px] border-0 bg-transparent p-0 text-[17px] leading-[26px] text-[#E5E5E5] transition-opacity disabled:cursor-not-allowed disabled:opacity-30 sm:text-[18px] ${FOCUS}`}
              >
                <span className="hidden sm:inline">Next</span>
                <i className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] outline outline-1 -outline-offset-1 outline-[#404040] sm:h-[37px] sm:w-[37px]">
                  <Arrow size={18} color="#fff" sw={1.8} />
                </i>
              </button>
            </nav>
          )}

          {/* PORTFOLIO DOWNLOAD BANNER */}
          <div className="mt-14 sm:mt-16 lg:mt-20">
            <div className="relative flex flex-col items-start gap-6 overflow-hidden rounded-[clamp(24px,2.4vw,35px)] bg-[linear-gradient(90deg,#14141C,#1A1A24_50%,#121218)] p-6 shadow-[0_36px_72px_-17px_rgba(0,0,0,.25)] outline outline-1 -outline-offset-1 outline-[#FFE600]/30 after:pointer-events-none after:absolute after:-right-[30px] after:-top-[102px] after:h-[clamp(240px,27vw,461px)] after:w-[clamp(240px,27vw,461px)] after:rounded-full after:bg-[#FFE600]/15 after:blur-[92px] after:content-[''] sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:p-[clamp(44px,4vw,69px)] [&>*]:relative [&>*]:z-[1]">
              <div className="min-w-0">
                <h2 className="text-[clamp(1.75rem,1rem_+_2.4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.01em] [text-wrap:balance]">
                  Want to see <span className={Y}>our Portfolio?</span>
                </h2>
                <p className="mt-3 max-w-[830px] text-[clamp(16px,15px_+_.5vw,24px)] leading-[1.55] text-[#D1D5DB] [text-wrap:pretty]">
                  Explore our latest works and real project success stories.
                </p>
              </div>

              {/* Download Portfolio: same circle + outlined pill design, with a gap.
                  The circle fades yellow -> white (download icon stays upright);
                  the pill fills yellow on hover. */}
              <a
                href={PORTFOLIO_PDF}
                download
                style={{ columnGap: BTN_GAP_PX }}
                className={`group/btn flex w-full items-center no-underline lg:inline-flex lg:w-auto ${FOCUS}`}
              >
                <span className={`${CIRCLE_BASE} h-[52px] w-[52px] lg:h-16 lg:w-16`}>
                  <Download />
                </span>
                <span className={`${PILL_BASE} h-[52px] min-w-0 flex-1 px-5 text-[17px] lg:h-16 lg:flex-none lg:px-[31px] lg:text-[clamp(18px,1.25vw,21.5px)]`}>
                  Download Portfolio
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER (uses /public/cta-bg.png) */}
      <section className="mx-auto max-w-[1760px] px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-16 min-[1700px]:px-20">
        <div className="mt-16 border-t border-[#272726] py-6 sm:mt-20 lg:mt-[100px] lg:py-[clamp(24px,3.2vw,60px)]">
          {/* Panel with the background image */}
          <div className="relative flex min-h-[clamp(460px,42vw,720px)] items-center justify-center overflow-hidden rounded-[clamp(24px,3vw,48px)] bg-black px-3 py-[clamp(56px,6vw,100px)] sm:px-6">
            <Image
              src="/cta-bg.png"
              alt=""
              fill
              sizes="(max-width: 1760px) 100vw, 1568px"
              className="object-cover"
              aria-hidden="true"
              priority={false}
            />

            {/* Content */}
            <div className="relative z-10 flex w-full flex-col items-center text-center">
              <span className="inline-flex items-center justify-center rounded-full bg-[#FEED01] px-[18px] py-[6px] text-[14px] font-medium text-black sm:text-[16px]">
                Change starts here!
              </span>

              <h2 className="mt-5 max-w-[700px] font-[family-name:var(--f-rethink)] text-[clamp(2rem,1.3rem_+_2.4vw,3.8rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white [text-wrap:balance] sm:mt-6">
                Let&apos;s <span className={Y}>Create Something</span> Great
              </h2>

              <p className="mt-5 max-w-[667px] text-[clamp(15px,14px_+_.4vw,20px)] font-normal leading-[1.7] text-[#989898] [text-wrap:pretty] sm:mt-7">
                Have an idea in mind? Let&apos;s turn it into creative designs, meaningful brand experiences and work that makes your business stand out.
              </p>

              {/* MOBILE ONLY (< 640px): yellow pill + dark WhatsApp pill, side by side */}
              <div className="mt-8 flex w-full flex-wrap items-center justify-center gap-2 sm:hidden">
                <Link
                  href="/Contactus"
                  className={`inline-flex h-[52px] items-center justify-center whitespace-nowrap rounded-full border border-[#FEED01] bg-[#FEED01] px-[clamp(18px,5.3vw,30px)] text-[13px] font-semibold leading-none text-black no-underline shadow-[0_8px_30px_rgba(254,237,1,0.28)] ${FOCUS}`}
                >
                  Contact Us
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
              <div className="hidden sm:mt-10 sm:flex sm:w-auto sm:flex-row sm:items-center sm:justify-center sm:gap-4 xl:mt-12">
                <Link
                  href="/Contactus"
                  className={`group inline-flex w-full max-w-[340px] items-center justify-center gap-2 no-underline sm:w-auto sm:max-w-none ${FOCUS}`}
                >
                  <span className="grid h-[48px] w-[48px] shrink-0 place-items-center rounded-full bg-[#FEED01] transition-transform duration-300 will-change-transform group-hover:rotate-90 xl:h-[50px] xl:w-[50px]">
                    <svg viewBox="0 0 22 22" fill="none" stroke="#000" strokeWidth="1.8" aria-hidden="true" className="h-5 w-5">
                      <path d="M11 3v16M3 11h16" />
                    </svg>
                  </span>
                  <span className="inline-flex h-[48px] flex-1 items-center justify-center whitespace-nowrap rounded-full border border-white bg-black px-6 text-[15px] font-medium text-white transition-colors duration-200 group-hover:bg-white group-hover:text-black sm:flex-none xl:h-[50px] xl:text-[16px]">
                    Contact Us
                  </span>
                </Link>

                <a
                  href="https://wa.me/917305940914"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex h-[52px] w-full max-w-[340px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-[30px] text-[15px] font-semibold text-[#34A853] no-underline transition-[transform,translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(52,168,83,0.22)] sm:w-auto sm:max-w-none xl:h-[54px] xl:text-[15.5px] ${FOCUS}`}
                >
                  <svg viewBox="0 0 24 24" fill="#34A853" aria-hidden="true" className="h-5 w-5">
                    <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 005.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92a11.86 11.86 0 00-3.47-8.42zm-8.46 18.33h-.01a9.89 9.89 0 01-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.85 9.85 0 01-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 012.89 7c0 5.45-4.44 9.88-9.89 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                  </svg>
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}