"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const DRAG_WORD = "Carving Brands";

const FEEL = {
  minSpeed: 1100, // px/s — even a gentle release gets a proper shot
  maxSpeed: 3400, // px/s — cap for very hard throws
  throwBoost: 1.15, // release speed × this
  air: 0.55, // smooth slow-down while flying (per second)
  restitution: 0.88, // speed kept on each wall hit
  maxBounces: 4, // after this many hits it heads home…
  maxFlight: 2400, // …or after this long (ms)…
  homeSpeed: 420, // …or once it's slower than this (px/s)
  returnMin: 650,
  returnMax: 1150, // ms for the glide home, scaled by distance
  liftScale: 1.1,
};

const out = (t) => 1 - Math.pow(1 - t, 3);
const inOut = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

export default function FinalHero({ settled }) {
  const wordRef = useRef(null);
  const settledRef = useRef(settled);

  useEffect(() => {
    settledRef.current = settled;
  }, [settled]);

  useEffect(() => {
    const wordEl = wordRef.current;
    if (!wordEl) return;

    const layer = document.createElement("div");
    layer.id = "ricochet";
    layer.setAttribute("aria-hidden", "true");
    Object.assign(layer.style, {
      position: "fixed",
      inset: "0",
      pointerEvents: "none",
      zIndex: "79",
      overflow: "hidden",
    });
    document.body.append(layer);

    const wraps = wordEl.querySelectorAll(".dragL");
    const LETTERS = Array.from(wraps).map((wrap) => {
      const sol = wrap.querySelector(".c-sol");
      return {
        ch: sol.textContent,
        wrap,
        sol,
        F: null,
        state: "home",
      };
    });

    let running = false;
    let rafId = 0;
    let lastT = 0;
    const activePointerCleanups = new Set();

    function ring(x, y, size, op) {
      const r = document.createElement("div");
      Object.assign(r.style, {
        position: "absolute",
        left: "0",
        top: "0",
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "50%",
        border: "2px solid #FEED01",
        boxShadow: "0 0 18px rgba(254,237,1,0.45)",
        willChange: "transform, opacity",
      });
      layer.append(r);
      const t = `translate3d(${x - size / 2}px,${y - size / 2}px,0)`;
      r.animate(
        [
          { transform: `${t} scale(.2)`, opacity: op },
          { transform: `${t} scale(1.5)`, opacity: 0 },
        ],
        { duration: 520, easing: "cubic-bezier(.2,.8,.3,1)" }
      ).onfinish = () => r.remove();
    }

    function ghost(F, op) {
      const g = document.createElement("span");
      g.textContent = F.el.textContent;
      g.style.cssText = `${F.font}position:absolute;left:0;top:0;line-height:1;white-space:pre;color:#FEED01;will-change:transform,opacity;`;
      const t = `translate3d(${(F.cx - F.w / 2).toFixed(1)}px,${(F.cy - F.h / 2).toFixed(1)}px,0) rotate(${F.rot.toFixed(1)}deg)`;
      layer.insertBefore(g, layer.firstChild);
      g.animate(
        [
          { transform: `${t} scale(1)`, opacity: op },
          { transform: `${t} scale(.85)`, opacity: 0 },
        ],
        { duration: 320, easing: "ease-out" }
      ).onfinish = () => g.remove();
    }

    function impact(x, y, nx, ny, power, corner) {
      const n = Math.round((corner ? 20 : 11) * (0.5 + power));
      const base = Math.atan2(ny, nx);
      for (let i = 0; i < n; i++) {
        const p = document.createElement("div");
        const size = 2 + Math.random() * 3;
        p.style.cssText = `position:absolute;left:0;top:0;border-radius:50%;will-change:transform,opacity;width:${size}px;height:${size}px;background:${Math.random() < 0.7 ? "#FEED01" : "#fff7a8"};box-shadow:0 0 6px #FEED01;`;
        layer.append(p);
        const a = base + (Math.random() - 0.5) * (corner ? 2.2 : 1.8);
        const v = (110 + Math.random() * 340) * (0.5 + power);
        const dur = 360 + Math.random() * 360;
        const ex = (Math.cos(a) * v * dur) / 1000;
        const ey = (Math.sin(a) * v * dur) / 1000;
        p.animate(
          [
            { transform: `translate3d(${x}px,${y}px,0) scale(1)`, opacity: 1 },
            {
              transform: `translate3d(${x + ex}px,${y + ey}px,0) scale(.3)`,
              opacity: 0,
            },
          ],
          { duration: dur, easing: "cubic-bezier(.15,.7,.3,1)" }
        ).onfinish = () => p.remove();
      }
      ring(x, y, corner ? 140 : 84, corner ? 0.9 : 0.65);
    }

    function draw(Lt) {
      const F = Lt.F;
      const face = Math.abs(Math.cos((F.flipY * Math.PI) / 180));
      F.el.style.transform = `translate3d(${(F.cx - F.w / 2).toFixed(1)}px,${(F.cy - F.h / 2).toFixed(1)}px,0) perspective(700px) rotateY(${F.flipY.toFixed(1)}deg) rotate(${F.rot.toFixed(1)}deg) scale(${(F.sc * F.sqx).toFixed(3)},${(F.sc * F.sqy).toFixed(3)})`;
      F.el.style.filter =
        Lt.state === "drag"
          ? "drop-shadow(0 14px 22px rgba(0,0,0,0.55))"
          : `brightness(${(0.6 + 0.4 * face).toFixed(3)}) drop-shadow(0 8px 16px rgba(0,0,0,.5))`;
    }

    function startReturn(Lt) {
      const F = Lt.F;
      const h = Lt.sol.getBoundingClientRect();
      const d = Math.hypot(
        h.left + h.width / 2 - F.cx,
        h.top + h.height / 2 - F.cy
      );
      F.R = {
        t0: performance.now(),
        dur: Math.min(FEEL.returnMax, Math.max(FEEL.returnMin, 420 + d * 0.45)),
        x0: F.cx,
        y0: F.cy,
        vx0: F.vx * 0.3,
        vy0: F.vy * 0.3,
        rot0: F.rot,
        rot1:
          (F.spin >= 0 ? Math.ceil(F.rot / 360) : Math.floor(F.rot / 360)) *
          360,
        sc0: F.sc,
        sqx0: F.sqx,
        sqy0: F.sqy,
      };
      Lt.state = "return";
    }

    function fly(Lt, dt) {
      const F = Lt.F;
      F.t += dt * 1000;
      const air = Math.exp(-FEEL.air * dt);
      F.vx *= air;
      F.vy *= air;
      F.spin *= Math.exp(-0.5 * dt);
      F.rot += F.spin * dt;
      F.cx += F.vx * dt;
      F.cy += F.vy * dt;
      F.sc += (FEEL.liftScale - F.sc) * Math.min(1, dt * 10);

      const W = window.innerWidth;
      const H = window.innerHeight;
      const hw = F.w * 0.38;
      const hh = F.h * 0.36;
      let nx = 0;
      let ny = 0;

      if (F.cx - hw < 0) {
        F.cx = hw;
        F.vx = Math.abs(F.vx) * FEEL.restitution;
        nx = 1;
      } else if (F.cx + hw > W) {
        F.cx = W - hw;
        F.vx = -Math.abs(F.vx) * FEEL.restitution;
        nx = -1;
      }

      if (F.cy - hh < 0) {
        F.cy = hh;
        F.vy = Math.abs(F.vy) * FEEL.restitution;
        ny = 1;
      } else if (F.cy + hh > H) {
        F.cy = H - hh;
        F.vy = -Math.abs(F.vy) * FEEL.restitution;
        ny = -1;
      }

      if (nx || ny) {
        F.bounces++;
        F.spin = -F.spin * 0.8;
        if (nx) {
          F.sqx = 0.74;
          F.sqy = 1.16;
        }
        if (ny) {
          F.sqy = 0.74;
          F.sqx = 1.16;
        }
        impact(
          F.cx - nx * hw,
          F.cy - ny * hh,
          nx,
          ny,
          Math.min(1, Math.hypot(F.vx, F.vy) / 2400),
          Boolean(nx && ny)
        );
      }

      const k = 1 - Math.exp(-dt * 16);
      F.sqx += (1 - F.sqx) * k;
      F.sqy += (1 - F.sqy) * k;

      const speed = Math.hypot(F.vx, F.vy);
      F.ghostT -= dt;
      if (speed > 500 && F.ghostT <= 0) {
        F.ghostT = 0.03;
        ghost(F, Math.min(0.24, speed / 9000));
      }

      if (
        F.bounces >= FEEL.maxBounces ||
        F.t > FEEL.maxFlight ||
        speed < FEEL.homeSpeed
      ) {
        startReturn(Lt);
      }
    }

    function glide(Lt, now) {
      const F = Lt.F;
      const R = F.R;
      const u = Math.min(1, (now - R.t0) / R.dur);
      const D = R.dur / 1000;
      const h = Lt.sol.getBoundingClientRect();
      const x1 = h.left + h.width / 2;
      const y1 = h.top + h.height / 2;
      const h00 = 2 * u * u * u - 3 * u * u + 1;
      const h10 = u * u * u - 2 * u * u + u;
      const h01 = -2 * u * u * u + 3 * u * u;

      F.cx = h00 * R.x0 + h10 * D * R.vx0 + h01 * x1;
      F.cy = h00 * R.y0 + h10 * D * R.vy0 + h01 * y1;
      F.cx = Math.min(window.innerWidth - F.w * 0.3, Math.max(F.w * 0.3, F.cx));
      F.cy = Math.min(
        window.innerHeight - F.h * 0.3,
        Math.max(F.h * 0.3, F.cy)
      );

      const k = out(u);
      F.rot = R.rot0 + (R.rot1 - R.rot0) * k;
      F.flipY = 360 * inOut(u);
      F.sc = R.sc0 + (1 - R.sc0) * inOut(u);
      F.sqx = R.sqx0 + (1 - R.sqx0) * k;
      F.sqy = R.sqy0 + (1 - R.sqy0) * k;

      if (u >= 1) {
        F.el.remove();
        Lt.F = null;
        Lt.state = "home";
        Lt.wrap.classList.remove("away");
      }
    }

    function step(now) {
      const dt = Math.min(1 / 30, (now - lastT) / 1000 || 1 / 60);
      lastT = now;
      let any = false;

      for (const Lt of LETTERS) {
        if (!Lt.F) continue;
        any = true;
        if (Lt.state === "fly") fly(Lt, dt);
        else if (Lt.state === "return") glide(Lt, now);
        else if (Lt.state === "drag") {
          const F = Lt.F;
          F.sc += (FEEL.liftScale - F.sc) * Math.min(1, dt * 14);
          F.rot *= 0.85;
          F.flipY = 0;
        }
        if (Lt.F) draw(Lt);
      }

      if (any) {
        rafId = requestAnimationFrame(step);
      } else {
        running = false;
      }
    }

    function wake() {
      if (!running) {
        running = true;
        lastT = performance.now();
        rafId = requestAnimationFrame(step);
      }
    }

    function launch(Lt) {
      const F = Lt.F;
      const sm = F.samples;
      const a = sm[0];
      const b = sm[sm.length - 1];
      const dt = Math.max(16, b[0] - a[0]) / 1000;
      let vx = (b[1] - a[1]) / dt;
      let vy = (b[2] - a[2]) / dt;
      let sp = Math.hypot(vx, vy);

      if (sp < 150) {
        const h = Lt.sol.getBoundingClientRect();
        vx = F.cx - (h.left + h.width / 2);
        vy = F.cy - (h.top + h.height / 2);
        if (Math.hypot(vx, vy) < 10) {
          vx = Math.random() - 0.5;
          vy = -1;
        }
        sp = 0;
      }

      const speed = Math.min(
        FEEL.maxSpeed,
        Math.max(FEEL.minSpeed, sp * FEEL.throwBoost)
      );
      const n = Math.hypot(vx, vy) || 1;
      F.vx = (vx / n) * speed;
      F.vy = (vy / n) * speed;
      F.spin = (vx >= 0 ? 1 : -1) * (300 + speed * 0.22);
      F.t = 0;
      F.bounces = 0;
      Lt.state = "fly";
      ring(F.cx, F.cy, 60, 0.55);
      wake();
    }

    function makeFly(Lt) {
      const r = Lt.sol.getBoundingClientRect();
      const cs = getComputedStyle(Lt.sol);
      const el = document.createElement("span");
      el.textContent = Lt.ch;
      const font = `font-family:${cs.fontFamily};font-weight:${cs.fontWeight};font-size:${cs.fontSize};line-height:${cs.lineHeight};letter-spacing:${cs.letterSpacing};`;
      el.style.cssText = `${font}position:fixed;left:0;top:0;z-index:80;pointer-events:auto;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none;color:#FEED01;white-space:pre;will-change:transform,filter;transform-origin:50% 55%;backface-visibility:visible;`;
      document.body.append(el);
      el.addEventListener("pointerdown", (e) => grab(Lt, e));
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      return {
        el,
        font,
        w,
        h,
        cx: r.left + r.width / 2,
        cy: r.top + r.height / 2,
        vx: 0,
        vy: 0,
        rot: 0,
        spin: 0,
        flipY: 0,
        sc: 1,
        sqx: 1,
        sqy: 1,
        bounces: 0,
        t: 0,
        ghostT: 0,
      };
    }

    function grab(Lt, e) {
      if (!settledRef.current) return;
      e.preventDefault();
      e.stopPropagation();
      if (!Lt.F) Lt.F = makeFly(Lt);
      const F = Lt.F;
      Lt.state = "drag";
      F.vx = 0;
      F.vy = 0;
      F.spin = 0;
      F.bounces = 0;
      F.t = 0;
      F.ox = e.clientX - F.cx;
      F.oy = e.clientY - F.cy;
      F.samples = [[performance.now(), e.clientX, e.clientY]];
      Lt.wrap.classList.add("away");
      document.body.classList.add("grabbing");
      wake();

      const move = (ev) => {
        F.cx = Math.min(
          window.innerWidth - F.w * 0.3,
          Math.max(F.w * 0.3, ev.clientX - F.ox)
        );
        F.cy = Math.min(
          window.innerHeight - F.h * 0.3,
          Math.max(F.h * 0.3, ev.clientY - F.oy)
        );
        const now = performance.now();
        F.samples.push([now, ev.clientX, ev.clientY]);
        while (F.samples.length > 2 && now - F.samples[0][0] > 90) {
          F.samples.shift();
        }
      };

      const cleanupDrag = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        activePointerCleanups.delete(cleanupDrag);
      };

      const up = () => {
        cleanupDrag();
        document.body.classList.remove("grabbing");
        launch(Lt);
      };

      activePointerCleanups.add(cleanupDrag);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    }

    const downHandlers = LETTERS.map((Lt) => {
      const handler = (e) => grab(Lt, e);
      Lt.sol.addEventListener("pointerdown", handler);
      return { sol: Lt.sol, handler };
    });

    return () => {
      cancelAnimationFrame(rafId);
      activePointerCleanups.forEach((fn) => fn());
      activePointerCleanups.clear();
      downHandlers.forEach(({ sol, handler }) => {
        sol.removeEventListener("pointerdown", handler);
      });
      LETTERS.forEach((Lt) => {
        if (Lt.F) {
          Lt.F.el.remove();
          Lt.F = null;
        }
        Lt.wrap.classList.remove("away");
      });
      document.body.classList.remove("grabbing");
      layer.remove();
    };
  }, []);

  return (
    <div
      aria-hidden={settled ? undefined : "true"}
      className={`absolute inset-0 z-[4] flex flex-col items-center justify-center text-center ${
        settled
          ? "visible translate-y-0 opacity-100 [transition:opacity_1s_ease_0.3s,transform_1.2s_cubic-bezier(0.2,0.8,0.2,1)_0.3s,visibility_0s]"
          : "pointer-events-none invisible translate-y-6 opacity-0 [transition:opacity_1s_ease,transform_1.2s_cubic-bezier(0.2,0.8,0.2,1),visibility_0s_1s]"
      }`}
    >
      {/*
        Clean outline filter for the slot left behind when a letter is dragged.
        It dilates the letter by 1px, subtracts the letter itself, and fills the ring
        yellow, so only the outer edge is drawn (no doubled inner lines).
        Thicker line: raise radius (1 -> 1.5). Dimmer line: lower flood-opacity.
      */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute"
      >
        <filter id="c-outline" colorInterpolationFilters="sRGB">
          <feMorphology
            in="SourceAlpha"
            operator="dilate"
            radius="1"
            result="grown"
          />
          <feComposite
            in="grown"
            in2="SourceAlpha"
            operator="out"
            result="ring"
          />
          <feFlood floodColor="#FEED01" floodOpacity="0.9" result="paint" />
          <feComposite in="paint" in2="ring" operator="in" />
        </filter>
      </svg>

      <h2
        aria-label="Carving Brands That People Believe In"
        className="font-bold leading-none"
      >
        <span
          id="dragWord"
          ref={wordRef}
          className="block text-[clamp(50px,8.45vw,146px)] tracking-[-0.01em] text-[#FEED01]"
        >
          {DRAG_WORD.split("").map((ch, idx) =>
            ch === " " ? (
              " "
            ) : (
              <span
                key={idx}
                className="dragL relative inline-block [&.away_.c-out]:opacity-100 [&.away_.c-sol]:invisible"
              >
                {/* Solid glyph run through the c-outline filter, which keeps
                    only a clean outer line. */}
                <span
                  aria-hidden="true"
                  className="c-out pointer-events-none absolute left-0 top-0 text-[#FEED01] opacity-0 transition-opacity duration-[180ms] ease-in-out [filter:url(#c-outline)]"
                >
                  {ch}
                </span>
                <span
                  aria-hidden="true"
                  className={`c-sol inline-block ${
                    settled ? "cursor-grab touch-none select-none" : ""
                  }`}
                >
                  {ch}
                </span>
              </span>
            )
          )}
        </span>
        <span className="mt-[clamp(14px,1.9vw,34px)] block text-[clamp(28px,4.75vw,82px)] font-normal text-white">
          That People Believe In
        </span>
      </h2>

      {/* Bigger on laptop widths only (1024px - 1920px).
          Hover: pill white -> yellow, + circle yellow -> white and rotates. */}
      <Link
        href="/Contactus"
        tabIndex={settled ? undefined : -1}
        className="group mt-[clamp(36px,4.5vw,78px)] flex items-center gap-2 min-[1024px]:max-[1921px]:gap-2.5"
      >
        <span className="grid h-[clamp(44px,3vw,52px)] w-[clamp(44px,3vw,52px)] place-items-center rounded-full bg-[#FEED01] transition-[transform,rotate,background-color] duration-300 group-hover:rotate-90 group-hover:bg-white min-[1024px]:max-[1921px]:h-[64px] min-[1024px]:max-[1921px]:w-[64px]">
          <svg
            viewBox="0 0 22 22"
            fill="none"
            stroke="#000"
            strokeWidth="1.6"
            aria-hidden="true"
            className="h-[22px] w-[22px] min-[1024px]:max-[1921px]:h-[26px] min-[1024px]:max-[1921px]:w-[26px]"
          >
            <path d="M11 3v16M3 11h16" />
          </svg>
        </span>
        <span className="flex h-[clamp(34px,2.4vw,42px)] items-center rounded-full bg-white px-5 text-[clamp(14px,1vw,17px)] font-medium text-black transition-colors duration-300 group-hover:bg-[#FEED01] min-[1024px]:max-[1921px]:h-[54px] min-[1024px]:max-[1921px]:px-7 min-[1024px]:max-[1921px]:text-[20px]">
          Start your Project
        </span>
      </Link>
    </div>
  );
}