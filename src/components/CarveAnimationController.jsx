"use client";

import { useEffect, useRef } from "react";
import { SERVICE_ORDER, SHARDS, STONE_W } from "@/data/landingData";

const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const grey = () => `hsl(0 0% ${18 + Math.random() * 28}%)`;
const spark = () => (Math.random() < 0.7 ? "#FEED01" : "#fff7a8");

/* Display name (SERVICE_ORDER / slotRefs) -> key used in SHARDS and /assets file names */
const SHARD_KEY = {
  Marketing: "marketing",
  Advertising: "media",
  Development: "content",
  SEO: "seo",
  "Creative Works": "creative",
  Branding: "brand",
};
const keyOf = (name) => SHARD_KEY[name] ?? name;

/* Permanently hide the 1st-screen stone. Inline !important beats classes and the
   loop's own inline styles, and a hidden parent can no longer be overridden by a
   child that was set to visibility:visible. */
function killStone(els) {
  els.forEach((el) => {
    if (!el) return;
    el.style.setProperty("opacity", "0", "important");
    el.style.setProperty("visibility", "hidden", "important");
    el.style.setProperty("pointer-events", "none", "important");
  });
}

export default function CarveAnimationController({
  stoneWrapRef,
  stoneInnerRef,
  cracksRef,
  glowRef,
  cueRef,
  slotRefs,
  onFxReady,
  onCardLandChange,
  onSettled,
}) {
  const fxRef = useRef(null);
  const spacerRef = useRef(null);
  const callbacksRef = useRef({ onFxReady, onCardLandChange, onSettled });
  // Once true, the carve intro is finished for good (until page reload).
  const doneRef = useRef(false);

  useEffect(() => {
    callbacksRef.current = { onFxReady, onCardLandChange, onSettled };
  }, [onFxReady, onCardLandChange, onSettled]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      callbacksRef.current.onFxReady(false);
      return;
    }

    const fx = fxRef.current;
    const spacer = spacerRef.current;
    const stoneWrap = stoneWrapRef.current;
    const stoneInner = stoneInnerRef.current;
    const cracks = cracksRef.current;
    const glow = glowRef.current;
    const cue = cueRef.current;

    // Intro already finished earlier: do NOT rebuild it, just keep the stone gone.
    if (doneRef.current) {
      killStone([stoneWrap, stoneInner, cracks, glow]);
      return;
    }

    if (!fx || !spacer || !stoneWrap || !stoneInner || !cracks || !glow || !cue) {
      return;
    }

    callbacksRef.current.onFxReady(true);

    // Deterministic pseudo-random generator
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    // Only build pieces that have shard data; warn about any that don't
    const validNames = SERVICE_ORDER.filter((name) => {
      if (!SHARDS || !SHARDS[keyOf(name)]) {
        console.warn(
          `[CarveAnimationController] "${name}" (key "${keyOf(name)}") has no entry in SHARDS. Skipping it.`
        );
        return false;
      }
      return true;
    });

    const pieces = validNames.map((name) => {
      const key = keyOf(name);

      const el = document.createElement("div");
      Object.assign(el.style, {
        position: "absolute",
        left: "0",
        top: "0",
        width: "0",
        height: "0",
        visibility: "hidden",
        willChange: "transform",
      });

      const sh = new Image();
      sh.src = `/assets/shard-${key}.png`;
      Object.assign(sh.style, {
        position: "absolute",
        left: "0",
        top: "0",
        display: "block",
        maxWidth: "none",
        transformOrigin: "center",
      });

      const ic = new Image();
      ic.src = `/assets/icon-${key}.png`;
      Object.assign(ic.style, {
        position: "absolute",
        left: "0",
        top: "0",
        display: "block",
        maxWidth: "none",
        transformOrigin: "center",
        filter: "drop-shadow(0 22px 22px rgba(0,0,0,0.75))",
      });

      el.append(sh, ic);
      fx.append(el);
      return {
        name,
        key,
        el,
        sh,
        ic,
        r0: (rnd() - 0.5) * 38,
        spin: (rnd() - 0.5) * 70,
        hop: 30 + rnd() * 70,
        push: 0.75 + rnd() * 0.6,
        landed: false,
        carved: false,
      };
    });

    const L = {};

    function measure() {
      const sy = window.scrollY;
      const vh = window.innerHeight;
      const r = stoneWrap.getBoundingClientRect();
      L.vh = vh;
      L.k = r.width / STONE_W;
      L.sx = r.left;
      L.sy = r.top + sy;
      L.sw = r.width;
      L.sh = r.height;
      L.scx = L.sx + L.sw / 2;
      L.scy = L.sy + L.sh * 0.42;
      L.crackA = 0.015 * vh;
      L.crackB = 0.2 * vh;
      L.breakB = 0.42 * vh;
      L.morphA = 0.27 * vh;
      L.morphB = 0.55 * vh;

      let need = 0;
      pieces.forEach((p, idx) => {
        const slotEl = slotRefs.current[p.name];
        if (!slotEl) return;
        const s = SHARDS[p.key];
        if (!s) return;
        p.w = s.w * L.k;
        p.h = s.h * L.k;
        p.cx = L.sx + (s.x + s.w / 2) * L.k;
        p.cy = L.sy + (s.y + s.h / 2) * L.k;
        const sr = slotEl.getBoundingClientRect();
        p.tx = sr.left + sr.width / 2;
        p.ty = sr.top + sy + sr.height / 2;
        p.size = sr.width;

        Object.assign(p.sh.style, {
          width: `${p.w}px`,
          height: `${p.h}px`,
          left: `${-p.w / 2}px`,
          top: `${-p.h / 2}px`,
        });
        Object.assign(p.ic.style, {
          width: `${p.size}px`,
          height: `${p.size}px`,
          left: `${-p.size / 2}px`,
          top: `${-p.size / 2}px`,
        });

        const row = idx < 3 ? 0 : 1;
        p.fx = p.cx + (p.tx - p.cx) * 0.3 + (p.cx - L.scx) * 0.5;
        p.row = row;
        p.fy = vh * (row ? 0.19 : 0.44) + (p.cy - L.scy) * 0.08;
        need = Math.max(need, p.ty - 0.55 * vh + vh + 4);
      });

      spacer.style.height = "0px";
      const docH = document.documentElement.scrollHeight;
      if (docH < need) {
        spacer.style.height = `${need - docH}px`;
      }
      L.max = document.documentElement.scrollHeight - vh;

      pieces.forEach((p, i) => {
        p.tA = 0.34 * vh + i * 0.03 * vh;
        p.land = Math.max(
          p.tA + 0.3 * vh,
          Math.min(p.ty - 0.55 * vh, L.max - 2)
        );
      });
    }

    function particles(x, y, n, opts) {
      for (let i = 0; i < n; i++) {
        const d = document.createElement("div");
        const size = opts.size[0] + Math.random() * (opts.size[1] - opts.size[0]);
        const a =
          opts.angle[0] + Math.random() * (opts.angle[1] - opts.angle[0]);
        const v =
          opts.speed[0] + Math.random() * (opts.speed[1] - opts.speed[0]);
        const vx = Math.cos(a) * v;
        const vy = Math.sin(a) * v;
        const g = opts.gravity;
        const dur = opts.dur * (0.7 + Math.random() * 0.6);

        Object.assign(d.style, {
          position: "absolute",
          left: "0",
          top: "0",
          pointerEvents: "none",
          willChange: "transform, opacity",
          width: `${size}px`,
          height: `${size}px`,
          background: opts.color(),
          borderRadius: opts.round ? "50%" : "1px",
          clipPath: opts.round
            ? ""
            : `polygon(${Math.random() * 40}% 0,100% ${Math.random() * 40}%,${60 + Math.random() * 40}% 100%,0 ${50 + Math.random() * 50}%)`,
          filter: opts.blur ? `blur(${opts.blur}px)` : "",
        });

        fx.append(d);
        const frames = [];
        const steps = 8;
        const rot = (Math.random() - 0.5) * 720;

        for (let k = 0; k <= steps; k++) {
          const t = k / steps;
          const tt = (t * dur) / 1000;
          const px = x + vx * tt;
          const py = y + vy * tt + 0.5 * g * tt * tt;
          const sc = opts.grow ? 1 + t * opts.grow : 1;
          frames.push({
            transform: `translate3d(${px - size / 2}px,${py - size / 2}px,0) rotate(${rot * t}deg) scale(${sc})`,
            opacity: opts.fade
              ? (1 - t) * (opts.alpha || 1)
              : t < 0.8
                ? 1
                : (1 - t) * 5,
          });
        }

        d.animate(frames, { duration: dur, easing: "linear" }).onfinish = () =>
          d.remove();
      }
    }

    function breakBurst() {
      const x = L.scx;
      const y = L.scy;
      particles(x, y, 26, {
        size: [3, 9],
        angle: [0, Math.PI * 2],
        speed: [160, 460],
        gravity: 900,
        dur: 1100,
        color: grey,
      });
      particles(x, y, 22, {
        size: [2, 4],
        angle: [0, Math.PI * 2],
        speed: [200, 520],
        gravity: 300,
        dur: 700,
        color: spark,
        round: true,
        fade: true,
      });
      particles(x, y, 8, {
        size: [50, 110],
        angle: [0, Math.PI * 2],
        speed: [60, 160],
        gravity: -20,
        dur: 1500,
        color: () => "rgba(150,150,150,.06)",
        round: true,
        fade: true,
        blur: 14,
        grow: 1.5,
      });
    }

    function carveBurst(x, y) {
      particles(x, y, 12, {
        size: [2, 6],
        angle: [0, Math.PI * 2],
        speed: [120, 300],
        gravity: 900,
        dur: 900,
        color: grey,
      });
      particles(x, y, 8, {
        size: [2, 3],
        angle: [0, Math.PI * 2],
        speed: [120, 300],
        gravity: 200,
        dur: 500,
        color: spark,
        round: true,
        fade: true,
      });
    }

    function dustPuff(p) {
      const slotEl = slotRefs.current[p.name];
      if (!slotEl) return;
      const r = slotEl.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + window.scrollY + r.height * 0.86;
      const dust = () => "rgba(160,160,160,.07)";
      particles(x, y, 7, {
        size: [24, 52],
        angle: [Math.PI * 0.96, Math.PI * 1.04],
        speed: [60, 200],
        gravity: -40,
        dur: 1300,
        color: dust,
        round: true,
        fade: true,
        blur: 10,
        grow: 1.3,
      });
      particles(x, y, 7, {
        size: [24, 52],
        angle: [-Math.PI * 0.04, Math.PI * 0.04],
        speed: [60, 200],
        gravity: -40,
        dur: 1300,
        color: dust,
        round: true,
        fade: true,
        blur: 10,
        grow: 1.3,
      });
      particles(x, y - 8, 14, {
        size: [2, 6],
        angle: [Math.PI * 1.1, Math.PI * 1.9],
        speed: [90, 260],
        gravity: 900,
        dur: 800,
        color: grey,
      });
    }

    function setLanded(p, on, dir) {
      if (on === p.landed) return;
      p.landed = on;
      const shouldFlash = on && dir >= 0;
      if (shouldFlash) {
        dustPuff(p);
      }
      callbacksRef.current.onCardLandChange(p.name, on, shouldFlash);
    }

    let settledDone = false;
    function settle() {
      if (settledDone) return;
      settledDone = true;
      doneRef.current = true;
      // Lock the 1st-screen stone away for good, and hide every flying piece.
      killStone([stoneWrap, stoneInner, cracks, glow]);
      pieces.forEach((p) => {
        p.el.style.visibility = "hidden";
      });
      callbacksRef.current.onSettled();
    }

    let lastS = window.scrollY;
    let wasBroken = null;
    let rafId = 0;
    let started = false;
    let cancelled = false;

    function frame(now) {
      if (cancelled) return;
      const s = window.scrollY;
      const vh = L.vh;
      const dir = s - lastS;
      const bob = Math.sin((now / 1000) * 1.15) * 7;
      const c = clamp((s - L.crackA) / (L.crackB - L.crackA));
      const broken = s >= L.crackB;
      cue.style.opacity = c > 0 ? "0" : "1";

      if (!broken) {
        const j = c > 0 ? c * 2.6 : 0;
        stoneInner.style.visibility = "visible";
        stoneInner.style.transform = `translate3d(${(Math.random() - 0.5) * j}px,${bob + (Math.random() - 0.5) * j}px,0)`;
        cracks.style.opacity = c > 0 ? "1" : "0";
        cracks.style.setProperty("--r", `${c * 150}%`);
        glow.style.opacity = String(c);
      } else {
        stoneInner.style.visibility = "hidden";
        glow.style.opacity = String(clamp(1 - (s - L.crackB) / (0.12 * vh)));
      }

      if (wasBroken === false && broken && dir > 0) {
        breakBurst();
      }
      wasBroken = broken;

      const e = easeOut(clamp((s - L.crackB) / (L.breakB - L.crackB)));
      const m = clamp((s - L.morphA) / (L.morphB - L.morphA));
      const anchorBob = Math.sin((now / 1000) * 1.15) * 7;

      for (const p of pieces) {
        if (!broken) {
          p.el.style.visibility = "hidden";
          setLanded(p, false, dir);
          p.carved = false;
          continue;
        }

        const t = clamp((s - p.tA) / (p.land - p.tA));
        if (t >= 1) {
          p.el.style.visibility = "hidden";
          setLanded(p, true, dir);
          continue;
        }

        setLanded(p, false, dir);
        p.el.style.visibility = "visible";

        const ax = p.cx + (p.fx - p.cx) * e;
        const ay =
          p.cy - L.crackB + (p.fy - (p.cy - L.crackB)) * e + anchorBob * (1 - t);
        const bx = p.tx;
        const by = p.ty - s;
        const kx = p.row ? easeInOut(t * t) : easeInOut(t);
        const ky = p.row ? t * t * t : t * t * (1.6 - 0.6 * t);
        const hop = Math.sin(Math.PI * Math.min(1, t * 1.7)) * p.hop * (1 - t);
        const x = ax + (bx - ax) * kx;
        const y = ay + (by - ay) * ky - hop;
        const rot =
          p.r0 * e * (1 - easeInOut(t)) +
          p.spin * Math.sin(Math.PI * t) * (1 - t * 0.3) * (1 - t);

        p.el.style.transform = `translate3d(${x}px,${y + s}px,0) rotate(${rot}deg)`;

        const ms = 1 - 0.35 * m;
        p.sh.style.opacity = String(clamp(2 - 2.2 * m));
        p.sh.style.transform = `scale(${ms})`;

        const iscale = (0.62 + 0.38 * easeOut(t)) * (0.7 + 0.3 * m);
        p.ic.style.opacity = String(clamp(m * 2.2));
        p.ic.style.transform = `scale(${iscale})`;

        if (m >= 0.45 && !p.carved) {
          p.carved = true;
          if (dir > 0) carveBurst(x, y + s);
        }
        if (m < 0.2) p.carved = false;
      }

      lastS = s;
      if (broken && pieces.every((p) => p.landed)) {
        settle();
        return;
      }
      rafId = requestAnimationFrame(frame);
    }

    function start() {
      measure();
      if (!started) {
        started = true;
        rafId = requestAnimationFrame(frame);
      }
    }

    const onResize = () => {
      if (!doneRef.current) measure();
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("load", start);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled && started && !doneRef.current) measure();
      });
    }

    start();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", start);
      fx.innerHTML = "";
      // Keep the page length once the intro is done so the layout does not shrink.
      if (!doneRef.current) spacer.style.height = "0px";
    };
  }, [stoneWrapRef, stoneInnerRef, cracksRef, glowRef, cueRef, slotRefs]);

  return (
    <>
      <div
        id="fx"
        ref={fxRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 h-0 w-full"
      />
      <div ref={spacerRef} aria-hidden="true" />
    </>
  );
}