"use client";

import FinalHero from "@/components/FinalHero";
import TrustedClients from "@/components/TrustedClients";

const GRID_BG_STYLE = {
  backgroundImage:
    "linear-gradient(to right, #151515 1.5px, transparent 1.5px), linear-gradient(to bottom, #151515 1.5px, transparent 1.5px)",
  backgroundSize: "64.5px 64.5px",
  backgroundPosition: "center top",
  WebkitMaskImage: "linear-gradient(to bottom, #000 0, #000 85%, transparent 100%)",
  maskImage: "linear-gradient(to bottom, #000 0, #000 85%, transparent 100%)",
};

const CRACKS_MASK_STYLE = {
  WebkitMaskImage:
    "radial-gradient(ellipse var(--r, 0%) var(--r, 0%) at 52% 38%, #000 72%, transparent 100%)",
  maskImage:
    "radial-gradient(ellipse var(--r, 0%) var(--r, 0%) at 52% 38%, #000 72%, transparent 100%)",
};

export default function HeroSection({
  settled,
  stoneWrapRef,
  stoneInnerRef,
  cracksRef,
  glowRef,
  cueRef,
}) {
  const hideOnSettled = settled ? "!opacity-0 invisible" : "";

  return (
    <section
      className="relative overflow-hidden pt-[100px] max-[720px]:pt-[76px]"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[100px] max-[720px]:top-[76px]"
        style={GRID_BG_STYLE}
      />

      <div className="relative mx-auto h-[clamp(560px,44vw,770px)] max-w-[1728px] px-[clamp(20px,4.6vw,80px)] max-[720px]:h-auto max-[720px]:pb-5">
        <h1
          aria-hidden={settled ? "true" : undefined}
          className={`relative z-[3] pt-[clamp(40px,4.3vw,74px)] font-bold leading-none [transition:opacity_0.8s_ease,visibility_0s_0.8s] ${hideOnSettled}`}
        >
          <span className="block text-[clamp(46px,5.55vw,96px)] tracking-[-0.01em] text-[#FEED01]">
            Carving Brands
          </span>
          <span className="mt-[clamp(14px,1.6vw,28px)] block text-[clamp(26px,2.95vw,51px)] font-normal tracking-[0.005em] text-white">
            That People Believe In
          </span>
        </h1>

        <div
          id="stoneWrap"
          ref={stoneWrapRef}
          aria-hidden="true"
          className={`absolute left-[50.5%] top-[clamp(56px,4.2vw,72px)] z-[2] aspect-[732/1320] w-[clamp(210px,21.2vw,366px)] -translate-x-1/2 [transition:opacity_0.8s_ease,visibility_0s_0.8s] max-[720px]:relative max-[720px]:left-auto max-[720px]:top-auto max-[720px]:mx-auto max-[720px]:mt-[34px] max-[720px]:w-[min(56vw,260px)] max-[720px]:translate-x-0 ${hideOnSettled}`}
        >
          <div
            id="stoneGlow"
            ref={glowRef}
            className="pointer-events-none absolute left-1/2 top-[42%] aspect-square w-[190%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 bg-[radial-gradient(circle,rgba(254,237,1,0.22)_0,rgba(254,237,1,0.07)_30%,transparent_62%)]"
          />
          <div
            id="stoneInner"
            ref={stoneInnerRef}
            className="absolute inset-0 will-change-transform"
          >
            <img
              id="stone"
              src="/assets/stone@2x.png"
              alt=""
              className="absolute inset-0 block h-full w-full max-w-none"
            />
            <img
              id="cracks"
              ref={cracksRef}
              src="/assets/cracks.png"
              alt=""
              style={CRACKS_MASK_STYLE}
              className="absolute inset-0 block h-full w-full max-w-none opacity-0 mix-blend-screen"
            />
          </div>
        </div>

        <p
  className={`absolute bottom-[clamp(30px,3.6vw,64px)] right-[clamp(20px,4.6vw,80px)] z-[3] w-max text-[clamp(17px,1.55vw,27px)] font-extralight leading-[1.38] text-[#e6e6e6] [transition:opacity_0.8s_ease,visibility_0s_0.8s] max-[720px]:relative max-[720px]:bottom-auto max-[720px]:right-auto max-[720px]:mt-[30px] max-[720px]:w-auto max-[720px]:text-[18px] ${hideOnSettled}`}
>
  What others might call a random thought,
  <br className="max-[720px]:hidden" />
  our <b className="font-medium text-white">Our Creative Agency in Chennai</b> might call
  <br className="max-[720px]:hidden" />
  tomorrow&apos;s masterpiece.
</p>

        <div
          id="cue"
          ref={cueRef}
          className={`absolute bottom-[clamp(30px,3.6vw,64px)] left-[clamp(20px,4.6vw,80px)] z-[3] flex items-center gap-3 text-[13px] uppercase tracking-[0.16em] text-[#8a8a8a] [transition:opacity_0.3s,visibility_0s_0.8s] max-[720px]:hidden ${hideOnSettled}`}
        >
          <i className="relative block h-9 w-[22px] rounded-[12px] border-[1.5px] border-[#555] after:absolute after:left-1/2 after:top-[7px] after:-ml-[1.5px] after:h-[7px] after:w-[3px] after:rounded-[2px] after:bg-[#FEED01] after:content-[''] after:animate-[cue_1.6s_ease-in-out_infinite] motion-reduce:after:animate-none" />
          Scroll to carve
        </div>

        <FinalHero settled={settled} />
      </div>

      <TrustedClients />
    </section>
  );
}
