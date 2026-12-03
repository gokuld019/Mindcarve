"use client";

import { useEffect, useRef, useState } from "react";
import { CLIENTS } from "@/data/landingData";

const PER_PAGE = 5; // logos visible at once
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

/* reduced motion: fade only, no movement or blur */
@media (prefers-reduced-motion: reduce) {
  @keyframes tc-in  { from { opacity: 0; } to { opacity: 1; } }
  @keyframes tc-out { from { opacity: 1; } to { opacity: 0; } }
}
`;

export default function TrustedClients() {
  const total = CLIENTS.length;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));

  const [page, setPage] = useState(0);
  const [phase, setPhase] = useState("in"); // "in" | "out"
  const [paused, setPaused] = useState(false);
  const swapTimer = useRef(null);

  // Preload every logo so sets never pop in late.
  useEffect(() => {
    CLIENTS.forEach((c) => {
      const img = new window.Image();
      img.src = c.src;
    });
    return () => clearTimeout(swapTimer.current);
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

  // The last set is topped up from the start of the list so it always shows 5.
  const visible = Array.from({ length: Math.min(PER_PAGE, total) }, (_, i) => {
    return CLIENTS[(page * PER_PAGE + i) % total];
  });

  return (
    <section
      aria-labelledby="trusted-clients-heading"
      className="relative z-[3] -mt-[clamp(64px,10vw,20px)] pb-[clamp(32px,4vw,72px)]"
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

      <h4
        id="trusted-clients-heading"
        className="mb-[clamp(2px,0.5vw,8px)] flex items-center justify-center gap-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a9a9a] sm:text-[12px] lg:text-[13px] 2xl:text-[14px]"
      >
        <span
          aria-hidden="true"
          className="h-px w-6 bg-gradient-to-r from-transparent to-[#555] sm:w-10"
        />
        Our Trusted Clients
        <span
          aria-hidden="true"
          className="h-px w-6 bg-gradient-to-l from-transparent to-[#555] sm:w-10"
        />
      </h4>

      {/* Phones: 3 + 2 centered. From 640px: one row of 5 with soft dividers. */}
      <ul className="m-0 mx-auto flex max-w-[1450px] list-none flex-wrap justify-center gap-y-3 p-0 px-[clamp(16px,4.6vw,80px)] sm:gap-y-0">
        {visible.map((client, i) => (
          <li
            key={`${page}-${i}`}
            className={`group relative flex h-[72px] basis-1/3 items-center justify-center px-2 sm:h-[84px] sm:basis-1/5 sm:px-3 lg:h-[96px] 2xl:h-[112px] ${
              phase === "out" ? "tc-out" : "tc-in"
            }`}
            style={{
              animationDelay: `${i * (phase === "out" ? 60 : 90)}ms`,
            }}
          >
            {i > 0 && (
              <span
                aria-hidden="true"
                className="absolute left-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-white/25 to-transparent sm:block"
              />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={client.src}
              alt={client.name}
              decoding="async"
              draggable={false}
              style={{ filter: "url(#tc-key)" }}
              className="block h-auto max-h-[44px] w-auto max-w-[90%] scale-[1.45] object-contain opacity-95 transition duration-300 group-hover:scale-[1.53] group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:scale-[1.45] sm:max-h-[52px] sm:max-w-[88%] lg:max-h-[62px] 2xl:max-h-[76px]"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}