export default function ServicesIntro() {
  return (
    <div className="flex flex-col pr-[clamp(0px,3vw,60px)] max-[1100px]:col-span-full max-[1100px]:max-w-[640px] max-[1100px]:pr-0">
      <span className="mt-[clamp(10px,1.4vw,26px)] text-[clamp(14px,1vw,17px)] tracking-[0.04em] text-[#FEED01]">
        [Our Services]
      </span>
      <h2 className="mt-[clamp(14px,1.4vw,24px)] text-[clamp(26px,2.05vw,36px)] font-semibold leading-[1.25] text-white">
        We Connect The Dots
        <br />
        Behind Every Brand.
      </h2>
      <p className="mt-[clamp(16px,1.8vw,30px)] text-[clamp(16px,1.2vw,21px)] font-light leading-[1.6] text-[#f0f0f0]">
        Every identity, campaign and digital experience has a role to play. We bring them together through one connected creative approach.
      </p>

      <div className="mt-auto border-t-[1.5px] border-[#555] pt-[clamp(22px,2vw,34px)] max-[1100px]:mt-[28px]">
        <a href="#" className="group inline-flex items-center">
          <span className="grid h-[clamp(44px,3vw,52px)] w-[clamp(44px,3vw,52px)] shrink-0 place-items-center rounded-full bg-[#FEED01] transition-transform duration-300 group-hover:rotate-90">
            <svg
              viewBox="0 0 22 22"
              fill="none"
              stroke="#000"
              strokeWidth="1.6"
              aria-hidden="true"
              className="h-[22px] w-[22px]"
            >
              <path d="M11 3v16M3 11h16" />
            </svg>
          </span>
          <span className="flex h-[clamp(44px,3vw,52px)] items-center rounded-full border-[1.5px] border-white bg-transparent px-[clamp(20px,1.8vw,30px)] text-[clamp(15px,1.05vw,18px)] font-medium text-white transition-colors duration-[250ms] group-hover:bg-white group-hover:text-black">
            Explore Our Work
          </span>
        </a>
      </div>
    </div>
  );
}