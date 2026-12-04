"use client";

import { useEffect, useRef, useState } from "react";
import { TESTIMONIALS } from "@/data/landingData";

const SLIDE_MS = 700; // slide duration
const AUTOPLAY_MS = 4000; // wait between automatic slides
const COPIES = 4; // the list is repeated so the loop never runs out of cards

/* Photo field: uses avatar / image / photo / img if your data has one */
const avatarOf = (t) => t.avatar || t.image || t.photo || t.img || null;

function Avatar({ item, className, textClassName }) {
  const src = avatarOf(item);
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={item.author}
      draggable={false}
      className={`${className} object-cover`}
    />
  ) : (
    <span className={`${className} ${textClassName}`}>{item.initials}</span>
  );
}

export default function TestimonialsSection() {
  const n = TESTIMONIALS.length;
  const [pos, setPos] = useState(n); // start in the first repeat so we can go back too
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const busy = useRef(false);
  const timer = useRef(null);
  const goRef = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  /* Respect the "reduce motion" setting: no autoplay */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = (dir) => {
    if (busy.current || n < 2) return;
    busy.current = true;
    setAnimate(true);
    setPos((p) => p + dir);

    // After the slide, jump back to the middle repeat with no animation (looks identical).
    timer.current = setTimeout(() => {
      setPos((p) => (((p % n) + n) % n) + n);
      setAnimate(false);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setAnimate(true);
          busy.current = false;
        })
      );
    }, SLIDE_MS + 30);
  };
  goRef.current = go;

  const prev = () => go(-1);
  const next = () => go(1);

  /* CHANGED: autoplay. Slides to the next card every AUTOPLAY_MS.
     The timer restarts after every move (including arrow clicks) and
     stops while the carousel is hovered or focused. */
  useEffect(() => {
    if (paused || reduceMotion || n < 2) return undefined;
    const id = setTimeout(() => goRef.current?.(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [pos, paused, reduceMotion, n]);

  const track = Array.from({ length: COPIES }, (_, copy) =>
    TESTIMONIALS.map((item) => ({ item, copy }))
  ).flat();

  return (
    <section
      id="testimonials"
      className="mx-auto max-w-[1728px] overflow-hidden px-[clamp(20px,4.6vw,80px)] pb-15"
    >
      <style>{`
        .tm-wrap {
          --pad: clamp(20px, 4.6vw, 80px);
          --gap: clamp(16px, 1.8vw, 32px);
          /* two full cards, third one peeking */
          --cw: calc((100% - 2 * var(--pad) - var(--gap)) / 2);
        }
        @media (max-width: 1024px) {
          /* one full card, next one peeking */
          .tm-wrap { --cw: calc(100% - 2 * var(--pad)); }
        }
      `}</style>

      {/* Top divider & section eyebrow */}
      <div className="border-t-[1.32px] border-[#272726] pt-7" />

      {/* Heading + Trusted by 500+ badge */}
      <div className="mt-[clamp(36px,4vw,64px)] flex flex-wrap items-center justify-between gap-6">
        <h2 className="font-rethink text-[clamp(32px,3vw,52px)] font-bold uppercase leading-[1.2] text-white">
          What Our <span className="text-[#FEED01]">Clients</span> Say
        </h2>

        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            {TESTIMONIALS.slice(0, 3).map((item, idx) => (
              <Avatar
                key={item.id}
                item={item}
                className={`grid h-[45px] w-[45px] place-items-center rounded-full border-2 border-white shadow-sm ${
                  idx === 0
                    ? "bg-[#FEED01]"
                    : idx === 1
                      ? "bg-[#E5E5E5]"
                      : "bg-[#CBD5E1]"
                }`}
                textClassName="text-[13px] font-semibold text-black"
              />
            ))}
          </div>

          <div className="flex flex-col">
            <span className="text-[14px] font-normal text-white">
              Trusted by
            </span>
            <span className="text-[16px] font-medium text-white">
              <span className="text-[#FEED01]">500+</span> globally clients
            </span>
          </div>
        </div>
      </div>

      {/* Carousel: runs to the right edge of the screen so the next card peeks in.
          CHANGED: hover / focus on this block pauses autoplay. */}
      <div
        className="tm-wrap mt-[clamp(40px,4vw,64px)] -mr-[clamp(20px,4.6vw,80px)] overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div
          className="flex w-full motion-reduce:!transition-none"
          style={{
            gap: "var(--gap)",
            transform: `translateX(calc(${pos} * -1 * (var(--cw) + var(--gap))))`,
            transition: animate
              ? `transform ${SLIDE_MS}ms cubic-bezier(0.65, 0, 0.35, 1)`
              : "none",
            willChange: "transform",
          }}
        >
          {track.map(({ item, copy }, idx) => {
            const isActive = idx === pos;
            return (
              <article
                key={`${copy}-${item.id}`}
                aria-hidden={copy !== 1 ? "true" : undefined}
                style={{ width: "var(--cw)" }}
                className={`flex min-h-[440px] flex-none flex-col justify-between rounded-tr-[56px] border-r-[1.2px] border-t-[1.2px] pb-6 pr-8 pt-8 transition-colors duration-500 max-[720px]:min-h-[360px] max-[720px]:rounded-tr-[36px] max-[720px]:pr-5 ${
                  isActive ? "border-[#FEED01]" : "border-white/75"
                }`}
              >
                <div>
                  {/* 5 Golden Stars */}
                  <div
                    className="flex items-center gap-1.5"
                    aria-label="5 out of 5 stars"
                  >
                    {[0, 1, 2, 3, 4].map((star) => (
                      <svg
                        key={star}
                        viewBox="0 0 24 24"
                        className="h-[27px] w-[27px]"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient
                            id={`starGrad-${copy}-${item.id}-${star}`}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="0%"
                          >
                            <stop offset="0%" stopColor="#FEED01" />
                            <stop offset="100%" stopColor="#FFAA00" />
                          </linearGradient>
                        </defs>
                        <path
                          fill={`url(#starGrad-${copy}-${item.id}-${star})`}
                          d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"
                        />
                      </svg>
                    ))}
                  </div>

                  {/* Impactful • Strategic */}
                  <div className="mt-7 flex flex-wrap items-center gap-4 text-[clamp(26px,2.45vw,42px)] font-medium leading-[1.1] text-white">
                    <span>{item.keywords[0]}</span>
                    <span className="h-3 w-3 rounded-full bg-[#FEED01]" />
                    <span>{item.keywords[1]}</span>
                  </div>

                  {/* Quote */}
                  <blockquote className="mt-8 max-w-[640px] text-[clamp(18px,1.5vw,26px)] font-light leading-[1.5] text-[#B3B3B3]">
                    <span className="font-semibold text-[#B3B3B3]">“</span>
                    {item.quote}
                    <span className="font-semibold text-[#B3B3B3]">”</span>
                  </blockquote>
                </div>

                {/* Author */}
                <div className="mt-10 flex items-center gap-5">
                  <Avatar
                    item={item}
                    className="grid h-[70px] w-[70px] shrink-0 place-items-center rounded-full border border-white bg-gradient-to-br from-[#2B2B2B] to-[#121212]"
                    textClassName="text-[20px] font-semibold text-[#FEED01]"
                  />
                  <div>
                    <div className="text-[21px] font-semibold leading-[1.3] text-[#FEED01]">
                      {item.author}
                    </div>
                    <div className="text-[20px] font-normal leading-[1.3] text-[#B3B3B3]">
                      {item.role}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Carousel Arrow Controls */}
      <div className="mt-12 flex items-center justify-end gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous testimonial"
          className="grid h-[63px] w-[63px] cursor-pointer place-items-center rounded-full bg-[#FEED01] text-black transition-transform duration-200 hover:scale-105 max-[720px]:h-[50px] max-[720px]:w-[50px]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
            className="h-6 w-6"
          >
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          className="grid h-[63px] w-[63px] cursor-pointer place-items-center rounded-full bg-[#FEED01] text-black transition-transform duration-200 hover:scale-105 max-[720px]:h-[50px] max-[720px]:w-[50px]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
            className="h-6 w-6"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}