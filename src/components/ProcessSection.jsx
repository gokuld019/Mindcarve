"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PROCESS_CARDS, PROCESS_MARQUEE_WORDS } from "@/data/landingData";

/* ---- Motion settings (tweak these to taste) ---- */
const AUTOPLAY_MS = 1500; // time between card changes (was 950)
const TRANSITION_MS = 800; // main move duration
const STAGGER_MS = 45; // extra delay per card behind the front one
const SWIPE_THRESHOLD = 70; // px of drag needed to change card
const MARQUEE_SPEED = 270; // px per second

const EASE = "cubic-bezier(0.65, 0, 0.35, 1)"; // smooth in-out
const SPRING = "cubic-bezier(0.34, 1.36, 0.64, 1)"; // soft overshoot, settles like a spring

/* Stack positions: 0 = front card, 1-3 = fanned cards behind it */
const STACK = [
  { rotate: 0, x: 0, y: 0, scale: 1, z: 50, opacity: 1, dim: 0, shadow: "0 40px 80px rgba(0,0,0,0.7)" },
  { rotate: 6, x: 26, y: -10, scale: 0.98, z: 40, opacity: 0.92, dim: 0.18, shadow: "0 28px 60px rgba(0,0,0,0.6)" },
  { rotate: 12, x: 50, y: -18, scale: 0.96, z: 30, opacity: 0.75, dim: 0.34, shadow: "0 20px 44px rgba(0,0,0,0.5)" },
  { rotate: 18, x: 72, y: -26, scale: 0.94, z: 20, opacity: 0.5, dim: 0.5, shadow: "0 14px 30px rgba(0,0,0,0.4)" },
];
/* The card that just left the front: flicks out to the left and fades */
const LEAVING = { rotate: -16, x: -150, y: 30, scale: 0.94, z: 60, opacity: 0, dim: 0, shadow: "0 10px 24px rgba(0,0,0,0.3)" };
/* Cards waiting at the back of the deck (invisible) */
const HIDDEN = { rotate: 22, x: 86, y: -32, scale: 0.92, z: 5, opacity: 0, dim: 0.6, shadow: "0 10px 24px rgba(0,0,0,0.3)" };

function getCardState(offset, total) {
  if (total > 1 && offset === total - 1) return { ...LEAVING, kind: "leaving" };
  if (offset <= 3) return { ...STACK[offset], kind: "stack" };
  return { ...HIDDEN, kind: "hidden" };
}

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

  /* Marquee: constant pixel speed regardless of word count */
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return undefined;
    const update = () => {
      const half = el.scrollWidth / 2;
      if (half > 0) setMarqueeDuration(half / MARQUEE_SPEED);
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
      className="relative overflow-hidden pb-[clamp(80px,7vw,120px)]"
    >
      <style>{`
        @keyframes process-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes process-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .process-marquee-track { animation: none !important; }
        }
      `}</style>

      <div className="mx-auto max-w-[1728px] px-[clamp(20px,4.6vw,80px)]">
        <div className="border-t-[1.32px] border-[#272726] pt-[clamp(48px,4.5vw,68px)] text-center">
          <span className="inline-block text-[18px] font-semibold text-white">
            Our Process
          </span>

          <h2 className="font-rethink mt-4 text-[clamp(36px,4.4vw,76px)] font-medium uppercase leading-[1.13] text-white">
            Your <span className="text-[#FEED01]">Ideas</span>, Your{" "}
            <span className="text-[#FEED01]">Identity</span>
          </h2>
        </div>
      </div>

      {/* Marquee + Stacked Deck */}
      <div className="relative mt-[clamp(48px,5vw,84px)] flex min-h-[580px] items-center justify-center max-[720px]:min-h-[480px]">
        {/* Continuous marquee strip behind the deck */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden"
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
              <div key={dup} className="flex items-center gap-12 pr-12">
                {PROCESS_MARQUEE_WORDS.map((word) => (
                  <div key={`${dup}-${word}`} className="flex items-center gap-12">
                    <svg
                      viewBox="0 0 100 100"
                      fill="#FEED01"
                      className="h-[clamp(56px,6.5vw,100px)] w-[clamp(56px,6.5vw,100px)] shrink-0"
                    >
                      <path d="M50 4 L60 36 L92 26 L68 50 L92 74 L60 64 L50 96 L40 64 L8 74 L32 50 L8 26 L40 36 Z" />
                    </svg>
                    <span className="font-rethink whitespace-nowrap text-[clamp(48px,5.2vw,90px)] font-medium uppercase text-white">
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
            className={`relative h-[534px] w-[384px] touch-pan-y select-none rounded-[18px] outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#FEED01] max-[720px]:h-[430px] max-[720px]:w-[300px] ${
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
                : `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.rotate}deg) scale(${s.scale})`;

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
                    transformOrigin: "50% 85%",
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
                      className={`relative h-full w-full overflow-hidden rounded-[18px] border border-white/10 bg-gradient-to-b ${
                        card.gradient || "from-[#1F2937] to-[#090D16]"
                      }`}
                    >
                      {/* Full-card image: settles from a slight zoom when it reaches the front */}
                      {card.image && (
                        <img
                          src={card.image}
                          alt=""
                          draggable={false}
                          decoding="async"
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                          style={{
                            transform: isFront ? "scale(1)" : "scale(1.08)",
                            transition: reduceMotion ? "none" : `transform 1400ms ${EASE}`,
                          }}
                        />
                      )}

                      {/* Bottom gradient for text readability */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/85" />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/80 via-black/45 to-transparent" />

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

                      {/* Glare that follows the pointer */}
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
                        className="absolute inset-x-0 bottom-0 z-10 px-7 pb-8 text-center"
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
                        <h3 className="text-[clamp(20px,1.5vw,25px)] font-semibold uppercase tracking-[0.02em] text-white">
                          {card.title}
                        </h3>
                        <p className="mt-3 text-[clamp(13px,0.95vw,16px)] font-normal leading-[1.45] text-white/90">
                          {card.description}
                        </p>
                      </div>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Step selector with autoplay progress */}
          <div className="mt-10 flex items-center gap-2.5">
            {PROCESS_CARDS.map((card, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${card.title}`}
                  aria-current={active ? "true" : undefined}
                  className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-500 ${
                    active ? "w-9 bg-white/25" : "w-2.5 bg-white/30 hover:bg-white/60"
                  }`}
                >
                  {active && (
                    <span
                      key={`${activeIndex}-${autoplayRunning}`}
                      className="absolute inset-0 origin-left rounded-full bg-[#FEED01]"
                      style={
                        autoplayRunning
                          ? { animation: `process-progress ${AUTOPLAY_MS}ms linear forwards` }
                          : undefined
                      }
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}