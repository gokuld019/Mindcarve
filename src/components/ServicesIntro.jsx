import Link from "next/link";

export default function ServicesIntro() {
  return (
    <div className="flex flex-col pr-[clamp(0px,3vw,60px)] max-[1100px]:col-span-full max-[1100px]:max-w-[640px] max-[1100px]:pr-0">
      <span className="mt-[clamp(6px,1.4vw,26px)] text-[clamp(13px,3.6vw,15px)] tracking-[0.04em] text-[#FEED01] min-[1101px]:text-[clamp(14px,1vw,17px)]">
        Our Services
      </span>

      <h2 className="mt-[clamp(12px,1.4vw,24px)] text-[clamp(26px,7.4vw,34px)] font-semibold leading-[1.2] tracking-[-0.01em] text-white min-[1101px]:text-[clamp(26px,2.05vw,36px)] min-[1101px]:leading-[1.25]">
        We Connect The Dots
        <br />
        Behind Every Brand.
      </h2>

      <p className="mt-[clamp(14px,1.8vw,30px)] max-w-[56ch] text-[clamp(15px,4.2vw,17px)] font-light leading-[1.6] text-[#f0f0f0] min-[1101px]:text-[clamp(16px,1.2vw,21px)]">
        We believe every creative idea should lead somewhere. Whether it&apos;s building an identity, shaping a campaign or developing a digital experience, our work as a creative agency in Chennai brings every piece together with purpose.
      </p>

      <div className="mt-auto border-t-[1.5px] border-[#555] pt-[clamp(20px,2vw,34px)] max-[1100px]:mt-6">
        {/* Default: yellow circle + white pill. Hover / focus: the colours swap. */}
        <Link
          href="/Portfolio"
          className="group inline-flex items-center gap-2 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEED01]"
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
            Explore Our Work
          </span>
        </Link>
      </div>
    </div>
  );
}