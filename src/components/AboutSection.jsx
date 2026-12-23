import Link from "next/link";
import { ABOUT_STATS } from "@/data/landingData";

/* Route of the About Us page. Must match your app/ folder name exactly
   (case-sensitive on Vercel). Examples: "/Aboutus", "/About", "/about-us".
   Tip: use the same path your header's "About" link uses (NAV_LINKS in landingData). */
const ABOUT_PAGE = "/Aboutus";

/* Divider between stats, same style as the process-step lines:
   a thin line that fades out at both ends.
   Phones (stacked): horizontal line on top of the cell, fading left/right.
   640px+ (3 columns): vertical line on the left of the cell, fading top/bottom. */
const DIVIDER =
  "pointer-events-none absolute left-[8%] right-[8%] top-0 h-px bg-gradient-to-r from-transparent via-[#D9D8CB]/45 to-transparent " +
  "sm:left-0 sm:right-auto sm:top-[8%] sm:bottom-[8%] sm:h-auto sm:w-px sm:bg-gradient-to-b";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative isolate mx-auto max-w-[1728px] px-[clamp(16px,4.6vw,80px)] pb-[clamp(56px,7vw,120px)]"
    >
      {/* soft brand glow (decorative, no animation so it never causes lag) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[8%] -z-10 h-[clamp(220px,40vw,520px)] w-[clamp(220px,40vw,520px)] -translate-x-1/2 rounded-full bg-[#FEED01]/[.06] blur-[100px]"
      />

      {/* Divider + centered heading block */}
      <div className="border-t-[1.32px] border-[#272726] pt-[clamp(32px,4vw,60px)] text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/[.04] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#B3B3B3] outline outline-1 -outline-offset-1 outline-white/10 sm:text-[13px]">
          <i className="h-1.5 w-1.5 rounded-full bg-[#FEED01]" />
          Who we are
        </span>

        <h2 className="font-rethink mt-4 text-[clamp(36px,10vw,48px)] font-bold uppercase leading-[1.05] tracking-[-0.01em] text-white sm:text-[clamp(42px,6vw,60px)] xl:text-[clamp(52px,4.4vw,76px)]">
          About Us
        </h2>

        <p className="mx-auto mt-3 max-w-[32ch] text-[clamp(15px,4.2vw,17px)] font-normal capitalize leading-snug text-[#B3B3B3] sm:mt-4 sm:max-w-none sm:text-[clamp(16px,2.2vw,20px)] xl:text-[clamp(18px,1.3vw,22px)]">
          Creativity With Purpose. Digital With Impact.
        </p>

        {/* Button: opens the About Us page. Same sizes as the ServicesIntro button.
            Default: yellow circle + white pill. Hover / focus: the colours swap. */}
        <Link
          href={ABOUT_PAGE}
          className="group mt-[clamp(24px,3vw,48px)] inline-flex items-center gap-2 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEED01]"
        >
          <span className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-[#FEED01] transition-[transform,rotate,background-color] duration-300 will-change-transform group-hover:rotate-90 group-hover:bg-white group-focus-visible:bg-white min-[1101px]:h-[clamp(46px,3vw,52px)] min-[1101px]:w-[clamp(46px,3vw,52px)]">
            <svg
              viewBox="0 0 22 22"
              fill="none"
              stroke="#000"
              strokeWidth="1.6"
              aria-hidden="true"
              className="h-5 w-5 sm:h-[22px] sm:w-[22px]"
            >
              <path d="M11 3v16M3 11h16" />
            </svg>
          </span>
          <span className="flex h-[46px] items-center whitespace-nowrap rounded-full bg-white px-5 text-[15px] font-medium text-black transition-colors duration-300 group-hover:bg-[#FEED01] group-focus-visible:bg-[#FEED01] min-[1101px]:h-[clamp(46px,3vw,52px)] min-[1101px]:px-[clamp(20px,1.8vw,30px)] min-[1101px]:text-[clamp(15px,1.05vw,18px)]">
            Discover Our Story
          </span>
        </Link>
      </div>

      {/* Stats row: stacked on phones, 3 columns from 640px.
          Dividers are fading gradient lines (see DIVIDER) instead of hard borders. */}
      <div className="mx-auto mt-[clamp(40px,5vw,84px)] grid max-w-[1320px] grid-cols-1 items-center overflow-hidden rounded-[24px] bg-white/[.02] outline outline-1 -outline-offset-1 outline-white/[.06] sm:grid-cols-3 sm:rounded-[28px]">
        {ABOUT_STATS.map((stat, index) => (
          <div
            key={stat.label}
            className="relative flex flex-col items-center px-4 py-8 text-center sm:px-5 sm:py-[clamp(28px,3.2vw,52px)]"
          >
            {index > 0 && <span aria-hidden="true" className={DIVIDER} />}

            <span className="mb-2.5 text-[12px] font-normal uppercase tracking-[0.14em] text-[#8a8a8a] sm:mb-3 sm:text-[13px]">
              {stat.tag}
            </span>
            <div className="font-jakarta inline-flex items-baseline gap-1 text-[clamp(46px,12vw,60px)] font-bold leading-none tabular-nums sm:text-[clamp(38px,5.2vw,60px)] xl:text-[clamp(56px,4.6vw,79px)]">
              <span className="text-white">{stat.value}</span>
              <span className="font-semibold text-[#FEED01]">+</span>
            </div>
            <p className="mt-2.5 text-[clamp(15px,4vw,17px)] font-normal leading-snug text-[#BCBCB9] sm:mt-3 sm:text-[clamp(14px,1.8vw,18px)] xl:text-[clamp(16px,1.3vw,22px)]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Narrative paragraphs */}
      <div className="mx-auto mt-[clamp(36px,5vw,90px)] max-w-[1010px] text-center">
        <p className="text-[clamp(16px,4.3vw,18px)] font-light leading-[1.75] text-[#B3B3B3] sm:text-[clamp(18px,2.4vw,22px)] sm:leading-[1.8] xl:text-[clamp(20px,1.55vw,26px)]">
          Some ideas deserve more than a passing glance.{" "}
          <span className="text-[#FEED01]">Since 2011, Mind Carve</span> has been
          giving those ideas shape through{" "}
          <span className="text-[#FEED01]">
            Creativity, Design and thoughtful Communication.
          </span>
        </p>
        <p className="mt-5 text-[clamp(16px,4.3vw,18px)] font-light leading-[1.75] text-[#B3B3B3] sm:mt-6 sm:text-[clamp(18px,2.4vw,22px)] sm:leading-[1.8] xl:text-[clamp(20px,1.55vw,26px)]">
          Over time, we have grown into an{" "}
          <span className="text-[#FEED01]">
            integrated creative agency in Chennai,
          </span>{" "}
          helping businesses turn their thinking into compelling campaigns,
          distinctive identities and brand experiences that stay with their
          audiences.
        </p>
      </div>
    </section>
  );
}