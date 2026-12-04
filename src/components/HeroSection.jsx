"use client";

import { useRef } from "react";
import FinalHero from "@/components/FinalHero";
import TrustedClients from "@/components/TrustedClients";

// Grid lines only. The cell size is set with Tailwind classes below so it can change per screen.
const GRID_BG_STYLE = {
  backgroundImage:
    "linear-gradient(to right, #151515 1.5px, transparent 1.5px), linear-gradient(to bottom, #151515 1.5px, transparent 1.5px)",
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

// Must match the header heights in Header.jsx (64 / 72 / 84 / 96px)
const HEADER_PT = "pt-[64px] sm:pt-[72px] lg:pt-[84px] 2xl:pt-[96px]";
const HEADER_TOP = "top-[64px] sm:top-[72px] lg:top-[84px] 2xl:top-[96px]";

// Fade used when the hero "settles". Skipped for people who prefer reduced motion.
const FADE =
  "[transition:opacity_0.8s_ease,visibility_0s_0.8s] motion-reduce:[transition:none]";

// Trusted Clients spacing fixes for phones / portrait tablets
const PHONE_CLEARANCE = "max-[720px]:pb-20"; // (TUNE) 80px
const TABLET_HEIGHT = "max-[1023px]:h-[600px]"; // (TUNE)
const TABLET_BOTTOM = "max-[1023px]:bottom-20"; // (TUNE) 80px

export default function HeroSection({
  settled,
  stoneWrapRef,
  stoneInnerRef,
  cracksRef,
  glowRef,
  cueRef,
}) {
  // Stone latch: once settled, the stone stays hidden (until page reload).
  // This stops it fading back in at its base position (top center) on scroll-up.
  const stoneGone = useRef(false);
  if (settled) stoneGone.current = true;
  const stoneHidden = stoneGone.current;

  // Text / cue follow `settled` exactly as in the original.
  const hideOnSettled = settled ? "!opacity-0 invisible" : "";

  // Stone: opacity + visibility only (never display:none), and NO transition,
  // so it can never fade in. `!` beats the inline styles GSAP sets.
  const stoneFade = stoneHidden ? "!transition-none" : FADE;
  const hideStone = stoneHidden
    ? "!opacity-0 !invisible pointer-events-none"
    : "";

  return (
    <section className={`relative isolate overflow-hidden ${HEADER_PT}`}>
      {/* grid background: smaller cells on phones, larger on big screens */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 ${HEADER_TOP} [background-size:40px_40px] sm:[background-size:52px_52px] lg:[background-size:64.5px_64.5px]`}
        style={GRID_BG_STYLE}
      />

      {/* hero height clamp(540px,40vw,700px). On tablets it is a fixed 600px (TABLET_HEIGHT),
          on phones it is auto with extra bottom padding (PHONE_CLEARANCE). */}
      <div
        className={`relative mx-auto h-[clamp(540px,40vw,700px)] max-w-[1728px] px-[clamp(20px,4.6vw,80px)] max-[720px]:h-auto ${TABLET_HEIGHT} ${PHONE_CLEARANCE}`}
      >
        {/* HEADLINE */}
        <h1
          aria-hidden={settled ? "true" : undefined}
          className={`relative z-[3] pt-[clamp(32px,3.4vw,60px)] font-bold leading-none max-[720px]:pt-6 ${FADE} ${hideOnSettled}`}
        >
          <span className="block text-[clamp(36px,10.5vw,46px)] tracking-[-0.01em] text-[#FEED01] min-[721px]:text-[clamp(46px,5.55vw,96px)]">
            Carving Brands
          </span>
          <span className="mt-[clamp(10px,1.6vw,28px)] block text-[clamp(20px,6vw,26px)] font-normal tracking-[0.005em] text-white min-[721px]:text-[clamp(26px,2.95vw,51px)]">
            That People Believe In
          </span>
        </h1>

        {/* STONE (fixed 732:1320 ratio, same as the artwork) - 1st screen only */}
        <div
          id="stoneWrap"
          ref={stoneWrapRef}
          aria-hidden="true"
          className={`absolute left-[50.5%] top-[clamp(36px,2.4vw,44px)] z-[2] aspect-[732/1320] w-[clamp(200px,19vw,330px)] -translate-x-1/2 select-none ${stoneFade} max-[720px]:relative max-[720px]:left-auto max-[720px]:top-auto max-[720px]:mx-auto max-[720px]:mt-7 max-[720px]:w-[min(52vw,240px)] max-[720px]:translate-x-0 ${hideStone}`}
        >
          <div
            id="stoneGlow"
            ref={glowRef}
            className="pointer-events-none absolute left-1/2 top-[42%] aspect-square w-[190%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(254,237,1,0.22)_0,rgba(254,237,1,0.07)_30%,transparent_62%)] opacity-0 will-change-[opacity]"
          />
          <div
            id="stoneInner"
            ref={stoneInnerRef}
            className="absolute inset-0 transform-gpu will-change-transform [backface-visibility:hidden]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              id="stone"
              src="/assets/stone@2x.png"
              alt=""
              loading="eager"
              decoding="async"
              draggable={false}
              className="absolute inset-0 block h-full w-full max-w-none"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              id="cracks"
              ref={cracksRef}
              src="/assets/cracks.png"
              alt=""
              loading="eager"
              decoding="async"
              draggable={false}
              style={CRACKS_MASK_STYLE}
              className="absolute inset-0 block h-full w-full max-w-none opacity-0 mix-blend-screen"
            />
          </div>
        </div>

        {/* TAGLINE
            Tablets: lifted above the Trusted Clients strip (TABLET_BOTTOM).
            Phones: normal flow (relative), spacing comes from PHONE_CLEARANCE on the container. */}
        <p
          className={`absolute bottom-[clamp(30px,3.6vw,64px)] right-[clamp(20px,4.6vw,80px)] z-[3] w-max text-[clamp(17px,1.55vw,27px)] font-extralight leading-[1.38] text-[#e6e6e6] ${FADE} ${TABLET_BOTTOM} max-[720px]:relative max-[720px]:bottom-auto max-[720px]:right-auto max-[720px]:mt-7 max-[720px]:w-auto max-[720px]:max-w-[36ch] max-[720px]:text-[clamp(16px,4.6vw,20px)] max-[720px]:leading-relaxed ${hideOnSettled}`}
        >
          What others might call a random thought,{" "}
          <br className="max-[720px]:hidden" />
          our <b className="font-medium text-white">Creative Agency in Chennai</b> might call{" "}
          <br className="max-[720px]:hidden" />
          tomorrow&apos;s masterpiece.
        </p>

        {/* SCROLL CUE (desktop and tablet only) */}
        <div
          id="cue"
          ref={cueRef}
          className={`absolute bottom-[clamp(30px,3.6vw,64px)] left-[clamp(20px,4.6vw,80px)] z-[3] flex items-center gap-3 text-[13px] uppercase tracking-[0.16em] text-[#8a8a8a] [transition:opacity_0.3s,visibility_0s_0.8s] motion-reduce:[transition:none] ${TABLET_BOTTOM} max-[720px]:hidden ${hideOnSettled}`}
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