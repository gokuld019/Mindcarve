"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PROCESS_CARDS, PROCESS_MARQUEE_WORDS } from "@/data/landingData";

/* ---- Motion settings (tweak these to taste) ---- */
const AUTOPLAY_MS = 1500; // time between card changes
const TRANSITION_MS = 800; // main move duration
const STAGGER_MS = 45; // extra delay per card behind the front one
const SWIPE_THRESHOLD = 60; // px of drag needed to change card
const MARQUEE_SPEED = 240; // px per second (tablet and up)
const MARQUEE_SPEED_MOBILE = 90; // px per second (phones)
const MOBILE_QUERY = "(max-width: 639px)"; // below Tailwind's "sm" breakpoint

const EASE = "cubic-bezier(0.65, 0, 0.35, 1)"; // smooth in-out
const SPRING = "cubic-bezier(0.34, 1.36, 0.64, 1)"; // soft overshoot, settles like a spring

/* Design size the offsets below were drawn for. Offsets are converted to %
   of the card, so the fan scales with the card on every screen. */
const BASE_W = 384;
const BASE_H = 534;
const pctX = (px) => `${((px / BASE_W) * 100).toFixed(2)}%`;
const pctY = (px) => `${((px / BASE_H) * 100).toFixed(2)}%`;

/* Scattered "pile of cards" look.
   Cards pivot around their centre and alternate right (+) / left (-), so corners
   peek out on every side of the front card. All cards are fully opaque so the
   marquee words never show through; "dim" darkens the cards further back.
   Stack positions: 0 = front card, 1-5 = cards behind it.
   Spread wider: raise the rotate values. Tighter: lower them. */
const STACK = [
  { rotate: 0, x: 0, y: 0, scale: 1, z: 50, opacity: 1, dim: 0, shadow: "0 40px 80px rgba(0,0,0,0.7)" },
  { rotate: 6, x: 6, y: 4, scale: 1, z: 40, opacity: 1, dim: 0.2, shadow: "0 28px 60px rgba(0,0,0,0.6)" },
  { rotate: -7, x: -6, y: 6, scale: 1, z: 30, opacity: 1, dim: 0.35, shadow: "0 22px 48px rgba(0,0,0,0.55)" },
  { rotate: 13, x: 10, y: 8, scale: 1, z: 20, opacity: 1, dim: 0.5, shadow: "0 18px 40px rgba(0,0,0,0.5)" },
  { rotate: -14, x: -10, y: 10, scale: 1, z: 15, opacity: 1, dim: 0.62, shadow: "0 14px 32px rgba(0,0,0,0.45)" },
  { rotate: 20, x: 14, y: 12, scale: 1, z: 10, opacity: 1, dim: 0.72, shadow: "0 12px 28px rgba(0,0,0,0.4)" },
];
/* The card that just left the front: flicks out to the left and fades */
const LEAVING = { rotate: -16, x: -150, y: 30, scale: 0.94, z: 60, opacity: 0, dim: 0, shadow: "0 10px 24px rgba(0,0,0,0.3)" };
/* Cards waiting at the back of the deck (invisible) */
const HIDDEN = { rotate: -20, x: -14, y: 14, scale: 1, z: 5, opacity: 0, dim: 0.75, shadow: "0 10px 24px rgba(0,0,0,0.3)" };

function getCardState(offset, total) {
  if (total > 1 && offset === total - 1) return { ...LEAVING, kind: "leaving" };
  if (offset < STACK.length) return { ...STACK[offset], kind: "stack" };
  return { ...HIDDEN, kind: "hidden" };
}

/* Soft fade at both ends of the marquee strip */
const MARQUEE_MASK =
  "linear-gradient(to right, transparent 0, #000 8%, #000 92%, transparent 100%)";

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [marqueeDuration, setMarqueeDuration] = useState(28);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  const sectionRef = useRef(null);
  const marqueeRef = useRef(null);
  const deckRef = useRef(null);
  const dragRef = useRef({ id: null, startX: 0, moved: false });

  const total = PROCESS_CARDS.length;

  const nextCard = useCallback(
    () => setActiveIndex((prev) => (prev + 1) % total),
    [total]
  );
  const prevCard = useCallback(
    () => setActiveIndex((prev) => (prev - 1 + total) % total),
    [total]
  );

  const paused = hovering || dragging;
  const autoplayRunning = !reduceMotion && !paused && inView;

  /* Respect the "reduce motion" setting */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* Only autoplay while the section is on screen */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Autoplay: restarts whenever the card changes or autoplay resumes */
  useEffect(() => {
    if (!autoplayRunning) return undefined;
    const id = setTimeout(nextCard, AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [activeIndex, autoplayRunning, nextCard]);

  /* Marquee: constant pixel speed regardless of word count (slower on phones) */
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return undefined;
    const update = () => {
      const half = el.scrollWidth / 2;
      const speed = window.matchMedia(MOBILE_QUERY).matches
        ? MARQUEE_SPEED_MOBILE
        : MARQUEE_SPEED;
      if (half > 0) setMarqueeDuration(half / speed);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  /* ---- 3D tilt + glare (written straight to CSS variables, no re-render) ---- */
  const setTilt = (rx, ry, gx, gy, go) => {
    const el = deckRef.current;
    if (!el) return;
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--gx", `${gx}%`);
    el.style.setProperty("--gy", `${gy}%`);
    el.style.setProperty("--go", String(go));
  };
  const resetTilt = () => setTilt(0, 0, 50, 30, 0);

  /* ---- Pointer: click = next, drag/swipe = next or previous ---- */
  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragRef.current = { id: e.pointerId, startX: e.clientX, moved: false };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging(true);
    resetTilt();
  };

  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (d.id === e.pointerId) {
      const dx = e.clientX - d.startX;
      if (Math.abs(dx) > 6) d.moved = true;
      if (d.moved) setDragX(dx);
      return;
    }
    if (e.pointerType !== "mouse" || reduceMotion || !deckRef.current) return;
    const rect = deckRef.current.getBoundingClientRect();
    const px = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const py = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    setTilt(
      (-py * 10).toFixed(2),
      (px * 12).toFixed(2),
      ((px + 0.5) * 100).toFixed(1),
      ((py + 0.5) * 100).toFixed(1),
      1
    );
  };

  const endDrag = (e, cancelled) => {
    const d = dragRef.current;
    if (d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    dragRef.current = { id: null, startX: 0, moved: false };
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    setDragging(false);
    setDragX(0);
    if (cancelled) return;
    if (!d.moved) nextCard();
    else if (dx <= -SWIPE_THRESHOLD) nextCard();
    else if (dx >= SWIPE_THRESHOLD) prevCard();
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
      e.preventDefault();
      nextCard();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevCard();
    }
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative isolate overflow-hidden pb-[clamp(64px,7vw,40px)]"
    >
      <style>{`
        @keyframes process-marquee {
          from { transform: translate3d(0,0,0); }
          to { transform: translate3d(-50%,0,0); }
        }
        @keyframes process-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .process-marquee-track { animation: none !important; }
        }
      `}</style>

      {/* Heading */}
      <div className="mx-auto max-w-[1728px] px-[clamp(16px,4.6vw,80px)]">
        <div className="border-t-[1.32px] border-[#272726] pt-[clamp(36px,4.5vw,68px)] text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/[.04] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white outline outline-1 -outline-offset-1 outline-white/10 sm:text-[13px] xl:text-[14px]">
            <i className="h-1.5 w-1.5 rounded-full bg-[#FEED01]" />
            Our Process
          </span>

          <h2 className="font-rethink mx-auto mt-4 max-w-[18ch] text-[clamp(30px,8.6vw,42px)] font-medium uppercase leading-[1.13] tracking-[-0.01em] text-white sm:max-w-none sm:text-[clamp(38px,5.6vw,56px)] xl:text-[clamp(52px,4.4vw,76px)]">
            Your <span className="text-[#FEED01]">Ideas</span>, Your{" "}
            <span className="text-[#FEED01]">Identity</span>
          </h2>
        </div>
      </div>

      {/* Marquee + stacked deck */}
      <div className="relative mt-[clamp(32px,5vw,84px)] flex items-center justify-center py-[clamp(12px,2vw,32px)]">
        {/* Continuous marquee strip behind the deck */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden"
          style={{ WebkitMaskImage: MARQUEE_MASK, maskImage: MARQUEE_MASK }}
        >
          <div
            ref={marqueeRef}
            className="process-marquee-track flex w-max items-center"
            style={{
              animation: `process-marquee ${marqueeDuration}s linear infinite`,
              willChange: "transform",
            }}
          >
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex items-center gap-[clamp(20px,3.4vw,48px)] pr-[clamp(20px,3.4vw,48px)]"
              >
                {PROCESS_MARQUEE_WORDS.map((word) => (
                  <div
                    key={`${dup}-${word}`}
                    className="flex items-center gap-[clamp(20px,3.4vw,48px)]"
                  >
                    <svg
                      viewBox="0 0 100 100"
                      fill="#FEED01"
                      className="h-[clamp(36px,6.5vw,100px)] w-[clamp(36px,6.5vw,100px)] shrink-0"
                    >
                      <path d="M50 4 L60 36 L92 26 L68 50 L92 74 L60 64 L50 96 L40 64 L8 74 L32 50 L8 26 L40 36 Z" />
                    </svg>
                    <span className="font-rethink whitespace-nowrap text-[clamp(36px,5.2vw,90px)] font-medium uppercase text-white/95">
                      {word}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Stacked card deck */}
        <div className="relative z-10 flex flex-col items-center">
          <div>
            <div
              ref={deckRef}
              role="button"
              tabIndex={0}
              aria-label="Process steps. Click, swipe or use arrow keys to change step"
              onKeyDown={onKeyDown}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={(e) => endDrag(e, false)}
              onPointerCancel={(e) => endDrag(e, true)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
              onPointerLeave={() => {
                setHovering(false);
                if (!dragRef.current.id) resetTilt();
              }}
              /* Same 384:534 ratio as the artwork on every screen.
                 Phones 210-270px, tablets 300-360px, laptops 340-400px, big desktops up to 460px */
              className={`relative aspect-[384/534] w-[clamp(210px,60vw,270px)] touch-pan-y select-none rounded-[18px] outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#FEED01] sm:w-[clamp(300px,40vw,360px)] lg:w-[clamp(340px,27vw,400px)] 2xl:w-[clamp(400px,23vw,460px)] ${
                dragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            >
              {PROCESS_CARDS.map((card, idx) => {
                const offset = (idx - activeIndex + total) % total;
                const s = getCardState(offset, total);
                const isFront = offset === 0;
                const isDragged = isFront && dragging && dragX !== 0;

                const isStack = s.kind === "stack";
                const delay = isStack ? offset * STAGGER_MS : 0;
                const dur = s.kind === "leaving" ? TRANSITION_MS * 0.85 : TRANSITION_MS;
                const moveEase = isStack ? SPRING : EASE;
                const fadeEase = s.kind === "leaving" ? "cubic-bezier(0.5, 0, 1, 1)" : "ease-out";

                const transform = isDragged
                  ? `translate3d(${dragX}px, 0, 0) rotate(${(dragX * 0.04).toFixed(2)}deg)`
                  : `translate3d(${pctX(s.x)}, ${pctY(s.y)}, 0) rotate(${s.rotate}deg) scale(${s.scale})`;

                const transition = isDragged
                  ? "none"
                  : reduceMotion
                  ? "opacity 250ms linear"
                  : `transform ${dur}ms ${moveEase} ${delay}ms, opacity ${dur * 0.8}ms ${fadeEase} ${delay}ms`;

                return (
                  <div
                    key={card.id}
                    aria-hidden={!isFront}
                    style={{
                      transform,
                      transformOrigin: "50% 50%",
                      zIndex: s.z, // intentionally not transitioned so stacking never pops mid-move
                      opacity: isDragged ? Math.max(0.5, 1 - Math.abs(dragX) / 700) : s.opacity,
                      transition,
                      willChange: "transform, opacity",
                      pointerEvents: isFront ? "auto" : "none",
                    }}
                    className="absolute inset-0"
                  >
                    {/* Tilt layer (front card only) */}
                    <div
                      className="h-full w-full"
                      style={{
                        transform: isFront
                          ? "perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))"
                          : "none",
                        transition: "transform 220ms ease-out",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      <article
                        style={{
                          boxShadow: s.shadow,
                          transition: reduceMotion
                            ? "none"
                            : `box-shadow ${dur}ms ease-out ${delay}ms`,
                        }}
                        className={`relative h-full w-full overflow-hidden rounded-[clamp(14px,1.4vw,22px)] border border-white/10 bg-gradient-to-b ${
                          card.gradient || "from-[#1F2937] to-[#090D16]"
                        }`}
                      >
                        {/* Full-card image: settles from a slight zoom when it reaches the front */}
                        {card.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={card.image}
                            alt=""
                            draggable={false}
                            decoding="async"
                            loading={idx < 2 ? "eager" : "lazy"}
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                            style={{
                              transform: isFront ? "scale(1)" : "scale(1.08)",
                              transition: reduceMotion ? "none" : `transform 1400ms ${EASE}`,
                            }}
                          />
                        )}

                        {/* Bottom gradients for text readability */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/85" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-black/85 via-black/45 to-transparent" />

                        {/* Depth shading: cards further back are darker */}
                        <div
                          className="pointer-events-none absolute inset-0 bg-black"
                          style={{
                            opacity: s.dim,
                            transition: reduceMotion
                              ? "none"
                              : `opacity ${TRANSITION_MS}ms ease-out ${delay}ms`,
                          }}
                        />

                        {/* Glare that follows the pointer (mouse only) */}
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            opacity: isFront ? "var(--go, 0)" : 0,
                            background:
                              "radial-gradient(circle at var(--gx, 50%) var(--gy, 30%), rgba(255,255,255,0.22), transparent 55%)",
                            transition: "opacity 300ms ease",
                          }}
                        />

                        {/* Copy: fades and rises in once the card reaches the front */}
                        <div
                          className="absolute inset-x-0 bottom-0 z-10 px-[clamp(18px,7%,32px)] pb-[clamp(20px,7%,36px)] text-center"
                          style={{
                            opacity: isFront ? 1 : 0,
                            transform: isFront ? "translateY(0)" : "translateY(14px)",
                            transition: reduceMotion
                              ? "none"
                              : `opacity 500ms ease-out ${isFront ? 260 : 0}ms, transform 600ms ${EASE} ${
                                  isFront ? 260 : 0
                                }ms`,
                          }}
                        >
                          <h3 className="text-[clamp(16px,4.6vw,19px)] font-semibold uppercase tracking-[0.02em] text-white sm:text-[clamp(18px,2.4vw,22px)] lg:text-[clamp(20px,1.6vw,25px)] 2xl:text-[clamp(24px,1.5vw,28px)]">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-[clamp(12px,3.3vw,13.5px)] font-normal leading-[1.45] text-white/90 sm:mt-3 sm:text-[clamp(13px,1.7vw,15px)] lg:text-[clamp(13px,1.05vw,16px)] 2xl:text-[clamp(15px,0.95vw,17px)]">
                            {card.description}
                          </p>
                        </div>
                      </article>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step selector with autoplay progress.
              FIX: every dot button is now at least 40 x 40px (was 18 x 32px for the small dots),
              so it is easy to tap on phones. The visible dot itself is unchanged in size. */}
          <div className="mt-[clamp(20px,3vw,40px)] flex items-center">
            {PROCESS_CARDS.map((card, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${card.title}`}
                  aria-current={active ? "true" : undefined}
                  className="group flex h-10 min-w-10 items-center justify-center px-1.5 focus-visible:outline-none"
                >
                  <span
                    className={`relative block h-2.5 overflow-hidden rounded-full transition-all duration-500 group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-[#FEED01] ${
                      active
                        ? "w-9 bg-white/25"
                        : "w-2.5 bg-white/30 group-hover:bg-white/60"
                    }`}
                  >
                    {active && (
                      <span
                        key={`${activeIndex}-${autoplayRunning}`}
                        className="absolute inset-0 origin-left rounded-full bg-[#FEED01]"
                        style={
                          autoplayRunning
                            ? { animation: `process-progress ${AUTOPLAY_MS}ms linear forwards` }
                            : { transform: "scaleX(1)" }
                        }
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}