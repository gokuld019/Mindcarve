import { ABOUT_STATS } from "@/data/landingData";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1728px] px-[clamp(20px,4.6vw,80px)] pb-[clamp(70px,7vw,120px)]"
    >
      {/* Divider + centered heading block */}
      <div className="border-t-[1.32px] border-[#272726] pt-[clamp(40px,4vw,60px)] text-center">
        <h2 className="font-rethink text-[clamp(42px,4.4vw,76px)] font-bold uppercase leading-[1.05] text-white">
          About Us
        </h2>
        <p className="mt-4 text-[clamp(16px,1.3vw,22px)] font-normal capitalize text-[#B3B3B3]">
          Creativity With Purpose.Digital With Impact.
        </p>

        {/* Button */}
        <a
          href="#contact"
          className="group mt-[clamp(28px,3vw,48px)] inline-flex items-center"
        >
          <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-[#FEED01] transition-transform duration-300 group-hover:rotate-90">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#000"
              strokeWidth="2"
              aria-hidden="true"
              className="h-[18px] w-[18px]"
            >
              <path d="M12 4v16M4 12h16" />
            </svg>
          </span>
          <span className="inline-flex h-[38px] items-center rounded-full bg-white px-[18px] text-[14px] font-medium text-black transition-colors duration-200 group-hover:bg-[#FEED01]">
            Discover Our Story
          </span>
        </a>
      </div>

      {/* Stats Row */}
      <div className="mx-auto mt-[clamp(48px,5vw,84px)] grid max-w-[1320px] grid-cols-3 items-center max-[720px]:grid-cols-1 max-[720px]:gap-10">
        {ABOUT_STATS.map((stat, index) => (
          <div
            key={stat.label}
            className={`flex flex-col items-center px-6 text-center ${
              index > 0
                ? "border-l border-[#D9D8CB]/35 max-[720px]:border-l-0 max-[720px]:border-t max-[720px]:pt-10"
                : ""
            }`}
          >
            <span className="mb-3 text-[13px] font-normal uppercase tracking-[0.14em] text-[#8a8a8a]">
              {stat.tag}
            </span>
            <div className="font-jakarta inline-flex items-baseline gap-1 text-[clamp(52px,4.6vw,79px)] font-bold leading-none">
              <span className="text-white">{stat.value}</span>
              <span className="font-semibold text-[#FEED01]">+</span>
            </div>
            <p className="mt-3 text-[clamp(16px,1.3vw,22px)] font-normal text-[#BCBCB9]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Narrative Paragraphs */}
      <div className="mx-auto mt-[clamp(40px,5vw,90px)] max-w-[1010px] text-center">
  <p className="text-[clamp(18px,1.55vw,26px)] font-light leading-[1.8] text-[#B3B3B3]">
    Some ideas deserve more than a passing glance.{" "}
    <span className="text-[#FEED01]">Since 2011, Mind Carve</span> has been
    giving those ideas shape through{" "}
    <span className="text-[#FEED01]">
      Creativity, Design and thoughtful Communication.
    </span>
  </p>
  <p className="mt-6 text-[clamp(18px,1.55vw,26px)] font-light leading-[1.8] text-[#B3B3B3]">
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