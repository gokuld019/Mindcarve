"use client";

import { useEffect, useRef, useState } from "react";
import { CLIENTS } from "@/data/landingData";

const PER_PAGE = 5; // logos visible at once (640px and up)
const PER_PAGE_MOBILE = 3; // logos visible at once on phones
const MOBILE_QUERY = "(max-width: 639px)"; // below Tailwind's "sm" breakpoint
const DWELL_MS = 4500; // how long each set stays on screen
const EXIT_MS = 720; // must be >= exit animation (450ms + 4 x 60ms stagger)

const css = `
@keyframes tc-in {
  from { opacity: 0; transform: translateY(28px); filter: blur(6px); }
  to   { opacity: 1; transform: none; filter: blur(0); }
}
@keyframes tc-out {
  from { opacity: 1; transform: none; filter: blur(0); }
  to   { opacity: 0; transform: translateY(-28px); filter: blur(6px); }
}
.tc-in  { animation: tc-in 700ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.tc-out { animation: tc-out 450ms cubic-bezier(0.64, 0, 0.78, 0) both; }

/* Thin lines that fade out at both ends */
.tc-line-v, .tc-line-h { display: block; flex-shrink: 0; }

/* Center dividers: bright middle with a very faint warm tint */
.tc-line-v {
  width: 1px;
  height: 100%;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    rgba(255, 248, 215, 0.3) 22%,
    rgba(255, 250, 225, 0.85) 50%,
    rgba(255, 248, 215, 0.3) 78%,
    transparent 100%
  );
}
.tc-line-h {
  width: 48px;
  height: 1px;
  background: linear-gradient(to right, transparent, rgba(255,255,255,0.45) 50%, transparent);
}
@media (min-width: 640px) { .tc-line-h { width: 80px; } }

/* reduced motion: fade only, no movement or blur */
@media (prefers-reduced-motion: reduce) {
  @keyframes tc-in  { from { opacity: 0; } to { opacity: 1; } }
  @keyframes tc-out { from { opacity: 1; } to { opacity: 0; } }
}
`;

export default function TrustedClients() {
  const total = CLIENTS.length;

  const [perPage, setPerPage] = useState(PER_PAGE);
  const [page, setPage] = useState(0);
  const [phase, setPhase] = useState("in"); // "in" | "out"
  const [paused, setPaused] = useState(false);
  const swapTimer = useRef(null);

  const pages = Math.max(1, Math.ceil(total / perPage));

  // Preload every logo so sets never pop in late.
  useEffect(() => {
    CLIENTS.forEach((c) => {
      const img = new window.Image();
      img.src = c.src;
    });
    return () => clearTimeout(swapTimer.current);
  }, []);

  // 3 logos on phones, 5 on everything else. Restarts from the first set on change.
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const update = () => {
      clearTimeout(swapTimer.current);
      setPerPage(mq.matches ? PER_PAGE_MOBILE : PER_PAGE);
      setPage(0);
      setPhase("in");
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Fade the current set out, then swap in the next one.
  const goTo = (next) => {
    setPhase("out");
    clearTimeout(swapTimer.current);
    swapTimer.current = setTimeout(() => {
      setPage(next);
      setPhase("in");
    }, EXIT_MS);
  };

  // Auto-rotate: wait DWELL_MS, then move to the next set. Pauses on hover/focus.
  useEffect(() => {
    if (paused || phase !== "in" || pages < 2) return;
    const t = setTimeout(() => goTo((page + 1) % pages), DWELL_MS);
    return () => clearTimeout(t);
  }, [page, phase, paused, pages]);

  // The last set is topped up from the start of the list so it is always full.
  const visible = Array.from({ length: Math.min(perPage, total) }, (_, i) => {
    return CLIENTS[(page * perPage + i) % total];
  });

  return (
    <section
      aria-labelledby="trusted-clients-heading"
      /* FIX: under 1024px (phones + portrait tablets) the section no longer pulls UP into the hero
         (that was part of the overlap with the tagline). It now has a small positive gap (mt-2).
         From 1024px up the original slight pull-up is kept, so desktop looks exactly as before. */
      className="relative z-[3] mt-2 pb-[clamp(28px,3.5vw,56px)] lg:-mt-[clamp(4px,0.8vw,16px)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <style>{css}</style>

      {/*
        Removes the dark card baked into the logo PNGs: dark pixels become
        transparent, light/coloured pixels (the logo) stay.
        To remove more of the card, raise the last number (-0.6 -> -0.8).
        If a dark logo starts to fade, lower it (-0.6 -> -0.4).
      */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute"
      >
        <filter id="tc-key" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0
                    0 1 0 0 0
                    0 0 1 0 0
                    1.4 1.4 1.4 0 -0.6"
          />
        </filter>
      </svg>

      {/* Heading text raised from 11 / 12 / 13 / 14px to 12 / 13 / 14 / 15px for readability */}
      <h4
        id="trusted-clients-heading"
        className="mb-[clamp(6px,0.7vw,12px)] flex items-center justify-center gap-3 text-center text-[12px] font-semibold uppercase tracking-[0.2em] text-[#9a9a9a] sm:text-[13px] lg:text-[14px] 2xl:text-[15px]"
      >
        <span aria-hidden="true" className="tc-line-h" />
        Our Trusted Clients
        <span aria-hidden="true" className="tc-line-h" />
      </h4>

      {/* Phones: one row of 3. From 640px: one row of 5 with fading dividers. */}
      <ul className="m-0 mx-auto flex max-w-[1200px] list-none flex-wrap justify-center gap-y-2 p-0 px-[clamp(16px,4.6vw,80px)] sm:gap-y-0">
        {visible.map((client, i) => (
          <li
            key={`${page}-${i}`}
            className={`group relative flex h-[60px] basis-1/3 items-center justify-center px-2 sm:h-[68px] sm:basis-1/5 sm:px-3 lg:h-[76px] 2xl:h-[88px] ${
              phase === "out" ? "tc-out" : "tc-in"
            }`}
            style={{
              animationDelay: `${i * (phase === "out" ? 60 : 90)}ms`,
            }}
          >
            {i > 0 && (
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 hidden sm:block"
              >
                <span className="tc-line-v" />
              </span>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={client.src}
              alt={client.name}
              decoding="async"
              draggable={false}
              style={{ filter: "url(#tc-key)" }}
              className="block h-auto max-h-[36px] w-auto max-w-[85%] scale-[1.1] object-contain opacity-95 transition duration-300 group-hover:scale-[1.17] group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:scale-[1.1] sm:max-h-[42px] sm:max-w-[82%] lg:max-h-[48px] 2xl:max-h-[58px]"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}