"use client";

import { useEffect, useRef, useState } from "react";
import { Outfit, Rethink_Sans, Inter } from "next/font/google";

/* ============================================================
   Service page template  (NO CSS file, NO Tailwind)
   - All content comes from the `data` prop (src/data/servicesData.js)
   - Styling = inline style objects + fluid clamp() sizing
   - Layout switches (columns / stacking) = useViewport() hook
   ============================================================ */

/* ---------- Fonts (next/font, no @import / no CSS) ---------- */
const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], display: "swap" });
const rethink = Rethink_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });
const F_OUTFIT = outfit.style.fontFamily;
const F_RETHINK = rethink.style.fontFamily;
const F_INTER = inter.style.fontFamily;

/* ---------- Design tokens ---------- */
const Y = "#FEED01";
const Y2 = "#FFE600";
const CARD = "#111217";
const LINE = "#242634";
const MUT = "#A3A3A3";

/* ---------- Yellow gradient text (same as "Next Chapter" / "Mind" on the About page) ---------- */
const GRAD_TXT = {
  background: "linear-gradient(90deg,#FFE600,#F0B90B)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
};

/* ---------- Tapered divider line (same as the About page process lines) ---------- */
const TAPER_LINE =
  "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.65) 35%, rgba(254,237,1,.6) 75%, rgba(254,237,1,0) 100%)";

/* ---------- HERO background IMAGE (same for ALL service pages) ----------
   Image lives in /public/servicegradient.png. No CSS gradient is used. */
const HERO_BG_DEFAULT = "/servicegradient.png";

/* ---------- Process section background image ---------- */
const PROCESS_BG_DEFAULT = "/bg.png";
const BG_FADE_TOP = 0.92;
const BG_FADE_MID = 0.7;
const BG_FADE_BOTTOM = 0.88;

/* ---------- CTA panel background image (same as CtaBannerSection) ---------- */
const CTA_BG = "/cta-bg.png";

/* ---------- Button transition (same feel as the About Us button) ---------- */
const BTN_MS = ".3s";

/* ---------- Fluid size helper ---------- */
const fl = (min, max, lo = 375, hi = 1920) => {
  const slope = (max - min) / (hi - lo);
  const base = min - slope * lo;
  return `clamp(${min}px, ${base.toFixed(3)}px + ${(slope * 100).toFixed(4)}vw, ${max}px)`;
};

/* Same as fl() but reaches its max at 1728px (the design frame width).
   Used by the Process section so it matches the design exactly at 1728. */
const fp = (min, max) => fl(min, max, 375, 1728);

const PAD = fl(16, 80); // page side padding
const NAV_H = fl(76, 104); // space reserved for the navbar above the hero image

/* ---------- Style building blocks ---------- */
const BX = { boxSizing: "border-box" };
const T = { marginTop: 0, marginRight: 0, marginBottom: 0, marginLeft: 0 }; // text reset
const WRAP = {
  ...BX,
  width: "100%",
  maxWidth: 1728,
  marginLeft: "auto",
  marginRight: "auto",
  paddingLeft: PAD,
  paddingRight: PAD,
};
const BTN_RESET = {
  font: "inherit",
  color: "inherit",
  background: "none",
  border: 0,
  padding: 0,
  margin: 0,
  cursor: "pointer",
  textAlign: "left",
};
const LINK = { color: "inherit", textDecoration: "none" };

/* ---------- Responsive hook ---------- */
function useViewport() {
  const [state, setState] = useState({ w: 1440, ready: false, reduced: false });
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () =>
      setState({ w: window.innerWidth, ready: true, reduced: mq.matches });
    update();
    window.addEventListener("resize", update);
    mq.addEventListener?.("change", update);
    return () => {
      window.removeEventListener("resize", update);
      mq.removeEventListener?.("change", update);
    };
  }, []);
  return state;
}

function useHover() {
  const [h, set] = useState(false);
  return [h, { onMouseEnter: () => set(true), onMouseLeave: () => set(false) }];
}

/* ---------- Icons for the "Why choose us" cards ---------- */
const VICONS = {
  compass: (<><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></>),
  network: (<><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6" /></>),
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  layers: (<><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></>),
  search: (<><circle cx="11" cy="11" r="7" /><path d="M21 21l-5-5M8 13v-2M11 13V8M14 13v-3" /></>),
  cart: (<><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M3 4h3l2.5 11h9.5l2-8H7" /></>),
  chart: <path d="M3 20h18M6 20v-7M11 20V5M16 20v-9" />,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  shield: (<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></>),
  trend: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  code: (<><path d="M8 7l-5 5 5 5" /><path d="M16 7l5 5-5 5" /><path d="M14 4l-4 16" /></>),
  target: (<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>),
  megaphone: (<><path d="M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1z" /><path d="M15 9a4 4 0 010 6" /><path d="M18 6.5a8 8 0 010 11" /></>),
  play: (<><circle cx="12" cy="12" r="9" /><path d="M10 8.5l5 3.5-5 3.5z" /></>),
  users: (<><circle cx="9" cy="8" r="3.5" /><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" /><path d="M16 4.5a3.5 3.5 0 010 7M18 14c2.5.6 4 2.5 4 6" /></>),
  pin: (<><path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>),
  globe: (<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  pen: (<><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.6 7.6" /><circle cx="11" cy="11" r="1.5" /></>),
  bulb: (<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z" /></>),
  spark: <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" />,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
};

// order matters: more specific topics first
const ICON_RULES = [
  [/integrat|collaborat|unified|end-to-end|all-in-one|one roof/, "network"],
  [/seo|search|keyword|rank|organic|visibility/, "search"],
  [/strateg|plan|research|roadmap|consult|insight/, "compass"],
  [/communicat|messag|content|copy|voice|email/, "chat"],
  [/collateral|print|stationery|brochure|packag|catalog/, "layers"],
  [/commerce|shop|store|sales|checkout/, "cart"],
  [/analytic|report|data|track|measur|roi|result|conversion/, "chart"],
  [/speed|fast|load|optimi[sz]/, "bolt"],
  [/secur|maintenance|support|reliab|trust|quality/, "shield"],
  [/scal|growth|evolution|long-term/, "trend"],
  [/code|develop|software|\bweb|\bapps?\b|responsive|\bcms\b|\bapi\b|technology|tech\b/, "code"],
  [/\bads?\b|advertis|campaign|reach|audience|target|ppc|media buy/, "target"],
  [/market|promot|lead|funnel|outreach|brand awareness/, "megaphone"],
  [/video|motion|film|animat|reel|edit/, "play"],
  [/social|communit|influenc/, "users"],
  [/local|chennai|location|\bmap/, "pin"],
  [/global|worldwide|international/, "globe"],
  [/time|turnaround|deadline|deliver/, "clock"],
  [/identity|logo|visual|design|brand|creative|\bui\b|\bux\b|graphic|illustrat|typograph|colou?r/, "pen"],
  [/idea|innovat|concept|inspir/, "bulb"],
];
const ICON_FALLBACK = ["spark", "star", "bulb", "trend", "shield", "globe"];

function pickIcon(v, i) {
  if (v.icon && VICONS[v.icon]) return v.icon;
  const text = `${v.title || ""} ${v.tag || ""}`.toLowerCase();
  for (const [re, name] of ICON_RULES) if (re.test(text)) return name;
  return ICON_FALLBACK[i % ICON_FALLBACK.length];
}

function VIcon({ name, size = 28, color = Y2, sw = 1.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
      {VICONS[name]}
    </svg>
  );
}

/* right chevron by default, `down` rotates it to point down */
function Chevron({ size = 16, color = "#000", sw = 2.6, down = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: "block", flex: "none", transform: down ? "rotate(90deg)" : "none" }}
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

/* diagonal (up-right) arrow, used by the FAQ "Contact Us" button */
function ArrowUpRight({ size = 20, color = "#000", sw = 2 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: "block", flex: "none" }}
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

function PlusIcon({ size = 20, color = "#000", sw = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
      <path d="M12 4v16M4 12h16" />
    </svg>
  );
}

function Em({ children, weight }) {
  return <em style={{ fontStyle: "normal", color: Y, ...(weight ? { fontWeight: weight } : null) }}>{children}</em>;
}

/* yellow GRADIENT highlight (used for the process heading "Brands") */
function GradEm({ children, weight }) {
  return <em style={{ fontStyle: "normal", ...GRAD_TXT, ...(weight ? { fontWeight: weight } : null) }}>{children}</em>;
}

/* ---------- Process step number: circle with the yellow GRADIENT stroke ----------
   Stroke uses the same gradient as the "Brands" heading text (#FFE600 -> #F0B90B). */
function StepNum({ n, id, active, size }) {
  return (
    <span style={{ position: "relative", flex: "none", width: size, height: size, display: "grid", placeItems: "center" }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, display: "block", overflow: "visible" }}
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFE600" />
            <stop offset="1" stopColor="#F0B90B" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill="none" stroke={`url(#${id})`} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <span
        style={{
          position: "relative",
          fontFamily: F_OUTFIT,
          fontSize: fp(14, 22),
          fontWeight: 400,
          lineHeight: 1,
          color: active ? "#fff" : "#000",
        }}
      >
        {n}
      </span>
    </span>
  );
}

/* ---------- Buttons ----------
   LetsBtn = same behaviour as the About Us button:
   circle rotates 90deg and fades yellow -> white, pill fades white -> yellow. */
function LetsBtn({ href, label, size, full, plus = false }) {
  const [h, hp] = useHover();
  return (
    <a
      href={href}
      {...hp}
      style={{
        ...LINK,
        ...(full ? { display: "flex", width: "100%" } : { display: "inline-flex" }),
        alignItems: "center",
        gap: 8,
      }}
    >
      <span
        style={{
          flex: "none",
          width: size,
          height: size,
          borderRadius: "50%",
          background: h ? "#fff" : Y,
          display: "grid",
          placeItems: "center",
          transform: h ? "rotate(90deg)" : "rotate(0deg)",
          transition: `transform ${BTN_MS} ease, background-color ${BTN_MS} ease`,
          willChange: "transform",
        }}
      >
        {plus ? <PlusIcon size={22} /> : <Chevron size={16} />}
      </span>
      <span
        style={{
          ...BX,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          ...(full ? { flex: 1, minWidth: 0 } : null),
          height: size,
          borderRadius: 60,
          padding: `0 ${fl(18, 26)}`,
          fontSize: fl(15, 18),
          fontWeight: 500,
          lineHeight: 1,
          whiteSpace: "nowrap",
          background: h ? Y : "#fff",
          color: "#000",
          transition: `background-color ${BTN_MS} ease`,
        }}
      >
        {label}
      </span>
    </a>
  );
}

function GhostBtn({ href, children, size, full, down = false }) {
  const [h, hp] = useHover();
  return (
    <a
      href={href}
      {...hp}
      style={{
        ...LINK,
        ...BX,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        ...(full ? { display: "flex", width: "100%" } : null),
        height: size,
        background: h ? Y : CARD,
        border: `1px solid ${h ? Y : LINE}`,
        color: h ? "#000" : "#D1D5DB",
        borderRadius: 60,
        padding: `0 ${fl(22, 33)}`,
        fontWeight: 600,
        fontSize: fl(15, 18),
        lineHeight: 1,
        whiteSpace: "nowrap",
        transition: `background-color ${BTN_MS} ease, border-color ${BTN_MS} ease, color ${BTN_MS} ease`,
      }}
    >
      {children}
      <span style={{ display: "block", color: h ? "#000" : Y, transition: `color ${BTN_MS} ease` }}>
        <Chevron size={14} color="currentColor" sw={2.4} down={down} />
      </span>
    </a>
  );
}

/* ---------- Marquee card ---------- */
function MarqueeCard({ title, text, src, phone, offset }) {
  const [h, hp] = useHover();
  return (
    <article
      {...hp}
      style={{
        position: "relative",
        flex: "none",
        width: fl(250, 460),
        aspectRatio: phone ? "4 / 5" : "435 / 320",
        borderRadius: fl(16, 24),
        overflow: "hidden",
        marginTop: offset,
        border: "1px solid rgba(255,255,255,.08)",
        background: CARD,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={title}
        loading="lazy"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          transform: h ? "scale(1.06)" : "scale(1)",
          transition: "transform .7s cubic-bezier(.2,.8,.2,1)",
        }}
      />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(0,0,0,.85), transparent 62%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: fl(16, 24), textAlign: "center", paddingLeft: fl(16, 40), paddingRight: fl(16, 40) }}>
        <h3 style={{ ...T, fontSize: fl(18, 24), fontWeight: 600, lineHeight: 1.25, textWrap: "balance" }}>{title}</h3>
        <p
          style={{
            ...T,
            marginTop: 6,
            fontSize: fl(13, 16),
            lineHeight: 1.45,
            color: "rgba(255,255,255,.82)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textWrap: "pretty",
          }}
        >
          {text}
        </p>
      </div>
    </article>
  );
}

/* ---------- "Why choose us" card ---------- */
function ValueCard({ v, idx, cols, phone }) {
  const [h, hp] = useHover();

  let place = {};
  if (cols === 3) {
    if (v.wide) place = { gridColumn: "2 / span 2", gridRow: 2 };
    else if (idx === 3) place = { gridColumn: 1, gridRow: 2 };
  } else if (cols === 2 && v.wide) {
    place = { gridColumn: "1 / -1" };
  }

  const bg = v.highlight
    ? "linear-gradient(147deg,#111217,#161720)"
    : v.wide
    ? "linear-gradient(90deg,#111217,#0B0C10 50%,#161720)"
    : CARD;

  const baseBorder = v.highlight ? "rgba(255,230,0,.3)" : LINE;
  const iconSize = phone ? 24 : 28;

  return (
    <div
      {...hp}
      style={{
        ...BX,
        ...place,
        background: bg,
        border: `1px solid ${h ? "rgba(255,230,0,.55)" : baseBorder}`,
        borderRadius: fl(22, 31),
        padding: fl(22, 41),
        minHeight: cols === 1 ? 0 : fl(260, 382),
        display: "flex",
        flexDirection: "column",
        justifyContent: v.center ? "center" : "space-between",
        alignItems: v.center ? "center" : "stretch",
        textAlign: v.center ? "center" : "left",
        gap: cols === 1 ? 24 : 0,
        transform: h ? "translateY(-4px)" : "none",
        boxShadow: h ? "0 18px 40px -22px rgba(254,237,1,.35)" : "none",
        transition: "transform .3s ease, border-color .3s ease, box-shadow .3s ease",
      }}
    >
      {v.center ? (
        <>
          <div
            style={{
              width: fl(64, 83),
              height: fl(64, 83),
              borderRadius: fl(16, 21),
              background: Y2,
              boxShadow: "0 0 52px -13px rgba(255,230,0,.5)",
              marginBottom: 20,
              display: "grid",
              placeItems: "center",
            }}
          >
            <VIcon name={pickIcon(v, idx)} size={phone ? 32 : 40} color="#000" sw={1.7} />
          </div>
          <h3 style={{ ...T, fontFamily: F_INTER, fontSize: fl(18, 23), fontWeight: 700, lineHeight: 1.35 }}>{v.title}</h3>
          <p style={{ ...T, marginTop: 14, fontSize: fl(15, 18), lineHeight: 1.6, color: "#9CA3AF" }}>{v.text}</p>
          <span
            style={{
              marginTop: 20,
              background: "#fff",
              color: "#000",
              borderRadius: 999,
              padding: "5px 15px",
              fontSize: fl(13, 16),
            }}
          >
            {v.pill}
          </span>
        </>
      ) : (
        <>
          <div>
            <div
              style={{
                ...BX,
                width: fl(50, 62),
                height: fl(50, 62),
                borderRadius: 15,
                background: "rgba(255,230,0,.1)",
                border: `1px solid ${Y2}`,
                marginBottom: fl(20, 30),
                display: "grid",
                placeItems: "center",
              }}
            >
              <VIcon name={pickIcon(v, idx)} size={iconSize} />
            </div>
            <h3 style={{ ...T, fontSize: fl(18, 26), fontWeight: 600, textTransform: "uppercase", lineHeight: 1.35 }}>{v.title}</h3>
            <p
              style={{
                ...T,
                marginTop: 14,
                fontSize: fl(15, 18),
                lineHeight: 1.6,
                color: v.highlight ? "#D1D5DB" : "#9CA3AF",
                maxWidth: v.wide ? 867 : "none",
              }}
            >
              {v.text}
            </p>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              paddingTop: fl(18, 30),
              fontFamily: F_INTER,
              fontSize: fl(12, 15),
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: ".8px",
              color: v.highlight ? Y2 : "#6B7280",
            }}
          >
            <span>{v.tag}</span>
            {v.right && <span style={{ color: Y2, fontFamily: F_OUTFIT, fontSize: fl(15, 18) }}>{v.right}</span>}
          </div>
        </>
      )}
    </div>
  );
}


/* ---------- CTA start button ----------
   Default: yellow circle with "+" and a transparent pill with a white outline.
   Hover / focus: circle turns white and rotates 90deg, pill fills yellow. */
function CtaStartBtn({ href, label }) {
  const [h, hp] = useHover();
  const [focus, setFocus] = useState(false);
  const active = h || focus;
  const size = 50;
  const ease = ".3s cubic-bezier(.4,0,.2,1)";

  return (
    <a
      href={href}
      {...hp}
      onFocus={(e) => setFocus(e.currentTarget.matches(":focus-visible"))}
      onBlur={() => setFocus(false)}
      style={{
        ...LINK,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        outline: focus ? `2px solid ${Y}` : "none",
        outlineOffset: 4,
        borderRadius: 999,
      }}
    >
      <span
        style={{
          flex: "none",
          width: size,
          height: size,
          borderRadius: "50%",
          background: active ? "#fff" : Y,
          display: "grid",
          placeItems: "center",
          transform: active ? "rotate(90deg)" : "rotate(0deg)",
          transition: `transform ${ease}, background-color ${ease}`,
        }}
      >
        <PlusIcon size={20} sw={1.6} />
      </span>
      <span
        style={{
          ...BX,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          height: size,
          borderRadius: 999,
          padding: "0 24px",
          border: `1px solid ${active ? Y : "#fff"}`,
          background: active ? Y : "transparent",
          color: active ? "#000" : "#fff",
          fontSize: 16,
          fontWeight: 500,
          lineHeight: 1,
          whiteSpace: "nowrap",
          transition: `background-color ${ease}, border-color ${ease}, color ${ease}`,
        }}
      >
        {label}
      </span>
    </a>
  );
}

/* ---------- WhatsApp button (CTA): same hover as the About page ----------
   Hover: lifts 2px and gets a soft green shadow. Keyboard focus: yellow outline. */
function WhatsAppBtn() {
  const [h, hp] = useHover();
  const [focus, setFocus] = useState(false);

  return (
    <a
      href="https://wa.me/917305940914"
      target="_blank"
      rel="noopener noreferrer"
      {...hp}
      onFocus={(e) => setFocus(e.currentTarget.matches(":focus-visible"))}
      onBlur={() => setFocus(false)}
      style={{
        ...LINK,
        ...BX,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        height: 54,
        background: "#fff",
        color: "#34A853",
        borderRadius: 60,
        padding: "0 30px",
        fontWeight: 600,
        fontSize: 15.5,
        lineHeight: 1,
        whiteSpace: "nowrap",
        transform: h ? "translateY(-2px)" : "translateY(0)",
        boxShadow: h ? "0 10px 28px rgba(52,168,83,0.22)" : "0 0 0 rgba(52,168,83,0)",
        transition: "transform .2s cubic-bezier(.4,0,.2,1), box-shadow .2s cubic-bezier(.4,0,.2,1)",
        outline: focus ? `2px solid ${Y}` : "none",
        outlineOffset: 4,
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#34A853" aria-hidden="true" style={{ display: "block", flex: "none" }}>
        <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 005.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92a11.86 11.86 0 00-3.47-8.42zm-8.46 18.33h-.01a9.89 9.89 0 01-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.85 9.85 0 01-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 012.89 7c0 5.45-4.44 9.88-9.89 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
      </svg>
      WhatsApp Us
    </a>
  );
}

/* ---------- MOBILE-ONLY CTA buttons (< 640px) ----------
   Shared pill shape. Hover lifts 2px; keyboard focus shows a white/yellow outline. */
function MobilePill({ href, children, base, hover, focusColor = Y, ...rest }) {
  const [h, hp] = useHover();
  const [focus, setFocus] = useState(false);
  const ease = ".25s cubic-bezier(.4,0,.2,1)";

  return (
    <a
      href={href}
      {...rest}
      {...hp}
      onFocus={(e) => setFocus(e.currentTarget.matches(":focus-visible"))}
      onBlur={() => setFocus(false)}
      style={{
        ...LINK,
        ...BX,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        height: 52,
        padding: "0 clamp(18px, 5.3vw, 30px)",
        borderRadius: 999,
        fontSize: 13,
        lineHeight: 1,
        whiteSpace: "nowrap",
        transform: h ? "translateY(-2px)" : "translateY(0)",
        transition: `transform ${ease}, box-shadow ${ease}, background-color ${ease}, border-color ${ease}`,
        outline: focus ? `2px solid ${focusColor}` : "none",
        outlineOffset: 4,
        ...base,
        ...(h ? hover : null),
      }}
    >
      {children}
    </a>
  );
}

/* Solid yellow pill with a soft yellow glow */
function MobileStartBtn({ href, label }) {
  return (
    <MobilePill
      href={href}
      focusColor="#fff"
      base={{
        background: Y,
        color: "#000",
        border: `1px solid ${Y}`,
        fontWeight: 600,
        boxShadow: "0 8px 30px rgba(254,237,1,.28)",
      }}
      hover={{ boxShadow: "0 12px 38px rgba(254,237,1,.45)" }}
    >
      {label}
    </MobilePill>
  );
}

/* Dark pill with a thin grey border and green outline WhatsApp icon */
function MobileWhatsAppBtn() {
  return (
    <MobilePill
      href="https://wa.me/917305940914"
      target="_blank"
      rel="noopener noreferrer"
      base={{
        background: "#141414",
        color: "#fff",
        border: "1px solid #3A3A3A",
        fontWeight: 700,
      }}
      hover={{ background: "#1C1C1C", border: "1px solid #5A5A5A" }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34A853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
        <path d="M3 21l1.65-3.8a9 9 0 113.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 001 0V9a.5.5 0 00-1 0v1a5 5 0 005 5h1a.5.5 0 000-1h-1a.5.5 0 000 1" />
      </svg>
      WhatsApp Us
    </MobilePill>
  );
}

/* ---------- FAQ "Contact Us" link (circle rotates + fades like the About button) ----------
   Default: diagonal arrow. Hover: the circle turns white and the arrow rotates to point right-down. */
function FaqContactLink() {
  const [h, hp] = useHover();
  return (
    <a
      href="/Contactus"
      {...hp}
      style={{ ...LINK, display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 30, fontSize: 15, fontWeight: 600 }}
    >
      Contact Us
      <span
        style={{
          width: 48,
          height: 48,
          borderRadius: "50%",
          background: h ? "#fff" : Y,
          display: "grid",
          placeItems: "center",
          transform: h ? "rotate(90deg)" : "rotate(0deg)",
          transition: `transform ${BTN_MS} ease, background-color ${BTN_MS} ease`,
          willChange: "transform",
        }}
      >
        <ArrowUpRight size={20} />
      </span>
    </a>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
export default function ServicePage({ data }) {
  const { hero, services, strategy, partners, stats, process, values, cta, faqs } = data;

  const [step, setStep] = useState(1);
  const [faq, setFaq] = useState(2);

  const { w, ready, reduced } = useViewport();
  const phone = w < 640;
  const stack = w < 1100; // tablet + phone: single column sections
  const bentoCols = phone ? 1 : w < 1100 ? 2 : 3;
  const statCols = w < 900 ? 2 : 4;

  /* marquee: Web Animations API (no CSS keyframes) */
  const trackRef = useRef(null);
  const animRef = useRef(null);
  const itemCount = services.items.length;
  useEffect(() => {
    const el = trackRef.current;
    if (!el || !el.animate || reduced) return;
    const a = el.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
      { duration: Math.max(30000, itemCount * 9000), iterations: Infinity, easing: "linear" }
    );
    animRef.current = a;
    return () => a.cancel();
  }, [reduced, itemCount]);

  const BH = fl(48, 53); // "Let's Connect" button height
  const BG_H = fl(52, 60); // "Explore Our Works" button height (slightly taller, as in design)
  const NUM = fp(34, 57); // process step circle
  const PY = fp(12, 22); // process list row padding
  const CARD_OUT = fp(0, 21); // active card sticks out past the divider lines

  const processBg = PROCESS_BG_DEFAULT;
  const heroBg = HERO_BG_DEFAULT; // same image for every service page

  /* CTA panel min-height (same breakpoints as CtaBannerSection) */
  const ctaMinH = phone
    ? "clamp(420px, 110vw, 520px)"
    : w < 1024
    ? "clamp(440px, 56vw, 540px)"
    : w < 1536
    ? "clamp(460px, 42vw, 640px)"
    : "clamp(560px, 38vw, 720px)";
  const ctaGlow = "clamp(240px, 45vw, 520px)";

  const sectionPill = {
    ...BX,
    display: "inline-flex",
    alignItems: "center",
    gap: 11,
    height: 30,
    padding: "0 16px",
    borderRadius: 999,
    background: "rgba(255,255,255,.04)",
    border: "1px solid rgba(255,255,255,.1)",
    fontWeight: 600,
    fontSize: fl(12, 16),
    textTransform: "uppercase",
    letterSpacing: "1.2px",
  };

  return (
    <main
      style={{
        background: "#000",
        color: "#fff",
        fontFamily: F_OUTFIT,
        overflowX: "hidden",
        WebkitTextSizeAdjust: "100%",
        textSizeAdjust: "100%",
        opacity: ready ? 1 : 0,
        transition: "opacity .3s ease",
        paddingTop: NAV_H, // room for the navbar; the hero image starts below it
      }}
    >
      {/* ---------------- Hero (inset container + background IMAGE) ---------------- */}
      <section
        style={{
          ...BX,
          position: "relative",
          width: "100%",
          maxWidth: 1728,
          marginLeft: "auto",
          marginRight: "auto",
          backgroundColor: "#000",
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          paddingLeft: PAD,
          paddingRight: PAD,
          paddingTop: fl(48, 93),
          paddingBottom: fl(80, 195), // marquee cards overlap this area
        }}
      >
        {/* LEFT: pill + heading (always 2 lines on desktop: yellow line, white line) */}
        <span style={sectionPill}>
          <b style={{ width: 8, height: 8, borderRadius: "50%", background: Y2, display: "block" }} />
          {hero.pill}
        </span>
        <h1
          style={{
            ...T,
            fontFamily: F_RETHINK,
            fontWeight: 700,
            fontSize: fl(34, 70),
            lineHeight: 1.3,
            letterSpacing: "-0.02em",
            marginTop: 14,
            maxWidth: "none",
          }}
        >
          {/* line 1 – yellow (never wraps on desktop; may wrap on tablet/phone) */}
          <span style={{ display: "block", whiteSpace: stack ? "normal" : "nowrap" }}>
            <Em>{hero.highlight}</Em>
          </span>
          {/* line 2 – white */}
          <span style={{ display: "block" }}>{hero.rest}</span>
        </h1>

        {/* RIGHT: paragraph + buttons (right aligned) */}
        <div
          style={{
            marginTop: stack ? fl(24, 40) : fl(40, 64),
            marginLeft: stack ? 0 : "auto",
            maxWidth: stack ? 640 : 660,
            textAlign: stack ? "left" : "right",
          }}
        >
          <p style={{ ...T, color: MUT, fontSize: fl(16, 21), lineHeight: 1.7, fontWeight: 300, textWrap: "pretty" }}>{hero.text}</p>
          <div
            style={{
              display: "flex",
              flexDirection: phone ? "column" : "row",
              flexWrap: "wrap",
              justifyContent: stack ? "flex-start" : "flex-end",
              alignItems: phone ? "stretch" : "center",
              gap: phone ? 12 : 16,
              marginTop: fl(22, 28),
            }}
          >
            <LetsBtn href="/Contactus" label="Let’s Connect" size={BH} full={phone} plus />
            <GhostBtn href="/Portfolio" size={BG_H} full={phone} down>
              Explore Our Works
            </GhostBtn>
          </div>
        </div>
      </section>

      {/* ---------------- Service marquee (same container, overlaps the hero image) ---------------- */}
      <section
        onMouseEnter={() => animRef.current?.pause()}
        onMouseLeave={() => animRef.current?.play()}
        style={{
          ...BX,
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: 1728,
          marginLeft: "auto",
          marginRight: "auto",
          marginTop: `calc(${fl(40, 94)} * -1)`,
          overflow: "hidden", // hard-clipped at the container edges, like the design
          paddingBottom: 20,
        }}
      >
        <div
          ref={trackRef}
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: fl(16, 48),
            paddingRight: fl(16, 48),
            width: "max-content",
            willChange: "transform",
          }}
        >
          {[...services.items, ...services.items].map(([t, d, img], i) => (
            <MarqueeCard
              key={i}
              title={t}
              text={d}
              src={`${services.folder}/${img}`}
              phone={phone}
              offset={i % 2 ? fl(24, 67) : 0}
            />
          ))}
        </div>
      </section>

      {/* ---------------- Partners / stats ---------------- */}
      <section style={{ ...WRAP, textAlign: "center", paddingTop: fl(64, 100) }}>
        <h2 style={{ ...T, fontFamily: F_RETHINK, fontSize: fl(29, 70), fontWeight: 400, lineHeight: 1.15, letterSpacing: "-0.02em", textWrap: "balance" }}>
          Trusted by our <Em weight={700}>Partners</Em>
        </h2>
        <p style={{ ...T, marginTop: 10, marginLeft: "auto", marginRight: "auto", maxWidth: 960, color: MUT, fontSize: fl(16, 26), fontWeight: 300, lineHeight: 1.6, textWrap: "pretty" }}>
          {partners}
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${statCols}, minmax(0,1fr))`,
            columnGap: fl(20, 40),
            rowGap: fl(28, 48),
            marginTop: fl(44, 100),
            textAlign: "left",
            alignItems: "start",
          }}
        >
          {stats.map(([n, l], i) => {
            const bar = statCols === 2 ? i % 2 !== 0 : i % statCols !== 0;
            return (
              <div key={l} style={{ position: "relative", paddingLeft: bar ? fl(14, 24) : 0 }}>
                {bar && (
                  /* tapered line: fades to transparent at both ends (same as the About page process lines) */
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "-30%",
                      bottom: "-30%",
                      width: 1,
                      pointerEvents: "none",
                      background: TAPER_LINE,
                    }}
                  />
                )}
                <strong style={{ display: "block", fontSize: fl(36, 70), fontWeight: 600, lineHeight: 1.15 }}>
                  <Em>{n.replace("+", "")}</Em>+
                </strong>
                <span style={{ display: "block", fontSize: fl(14, 32), lineHeight: 1.3, marginTop: 4 }}>{l}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------------- Process (with background image) ---------------- */}
      <section
        style={{
          position: "relative",
          isolation: "isolate",
          overflow: "hidden",
          background: "#fff",
          color: "#000",
          marginTop: fl(72, 140),
          marginLeft: phone ? 0 : fl(8, 24),
          marginRight: phone ? 0 : fl(8, 24),
          borderRadius: fl(24, 56),
          paddingTop: fl(28, 46),
          paddingBottom: fp(28, 57),
        }}
      >
        {processBg && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={processBg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              draggable={false}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
                zIndex: -2,
                pointerEvents: "none",
                userSelect: "none",
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                zIndex: -1,
                pointerEvents: "none",
                background: `linear-gradient(180deg, rgba(255,255,255,${BG_FADE_TOP}) 0%, rgba(255,255,255,${BG_FADE_MID}) 45%, rgba(255,255,255,${BG_FADE_BOTTOM}) 100%)`,
              }}
            />
          </>
        )}

        <div style={WRAP}>
          <div style={{ textAlign: "center" }}>
            <span style={{ display: "block", fontSize: fp(12, 18), fontWeight: 600, textTransform: "uppercase", color: "#000", letterSpacing: ".6px", lineHeight: 1.3 }}>
              {process.eyebrow}
            </span>
            <h2
              style={{
                ...T,
                fontFamily: F_RETHINK,
                fontSize: fp(34, 76),
                fontWeight: 400,
                lineHeight: 1,
                letterSpacing: "-0.02em",
                maxWidth: "12.5em", // breaks after the 1st line, "Brands" drops to line 2
                marginTop: fp(4, 9),
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              {process.before} <GradEm weight={700}>{process.highlight}</GradEm>
            </h2>
            <p style={{ ...T, color: "#303030", fontSize: fp(15, 21), fontWeight: 300, lineHeight: 1.36, maxWidth: 763, marginTop: fp(10, 15), marginLeft: "auto", marginRight: "auto", textWrap: "pretty" }}>
              {process.text}
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: stack ? "minmax(0,1fr)" : "minmax(0,654fr) minmax(0,752fr)", // design: 654 | gap | 752 inside 1568
              columnGap: stack ? 0 : fp(24, 162),
              rowGap: fp(24, 40),
              marginTop: fp(20, 60),
              alignItems: "center",
            }}
          >
            <ol style={{ listStyle: "none", margin: 0, padding: 0, width: stack ? "100%" : `calc(100% - ${CARD_OUT})` }}>
              {process.steps.map((s, i) => {
                const act = step === i;
                const last = i === process.steps.length - 1;
                return (
                  <li
                    key={s.title}
                    aria-current={act ? "step" : undefined}
                    style={{
                      borderBottom: `1px solid ${last ? "transparent" : "#E6E6E6"}`,
                      paddingTop: PY,
                      paddingBottom: PY,
                    }}
                  >
                    {act ? (
                      <div
                        style={{
                          ...BX,
                          display: "flex",
                          alignItems: "center",
                          gap: fp(12, 24),
                          marginRight: stack ? 0 : `calc(${CARD_OUT} * -1)`,
                          paddingTop: fp(16, 35),
                          paddingBottom: fp(16, 35),
                          paddingLeft: fp(14, 30),
                          paddingRight: fp(14, 30),
                          background: "linear-gradient(90deg,#1F1D00,#000)",
                          borderLeft: `3px solid ${Y}`,
                          borderRadius: `0 ${fp(16, 30)} ${fp(16, 30)} 0`,
                          color: "#fff",
                        }}
                      >
                        <StepNum n={i + 1} id={`procRing${i}`} size={NUM} active />
                        <div style={{ minWidth: 0 }}>
                          <h3 style={{ ...T, fontFamily: F_OUTFIT, fontSize: fp(17, 30), fontWeight: 600, lineHeight: 1.2 }}>{s.title}</h3>
                          <p style={{ ...T, marginTop: fp(3, 6), fontSize: fp(13, 19), fontWeight: 300, lineHeight: 1.4, color: "rgba(179,179,179,.85)", maxWidth: 430, textWrap: "pretty" }}>
                            {s.text}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setStep(i)}
                        aria-expanded={false}
                        style={{
                          ...BTN_RESET,
                          ...BX,
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          gap: fp(12, 22),
                          color: "#000",
                        }}
                      >
                        <StepNum n={i + 1} id={`procRing${i}`} size={NUM} />
                        <span style={{ fontFamily: F_OUTFIT, fontSize: fp(17, 30), fontWeight: 500, lineHeight: 1.2 }}>{s.title}</span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ol>

            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: stack ? (phone ? "4 / 3" : "16 / 10") : "752 / 727",
                borderRadius: fp(20, 30),
                overflow: "hidden",
                background: "transparent", // no dark card colour behind the photo (removes dark corner edges)
                isolation: "isolate",
                transform: "translateZ(0)",
                order: stack ? -1 : 0,
              }}
            >
              {process.steps.map((s, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={s.title}
                  src={s.img}
                  alt={step === i ? s.title : ""}
                  aria-hidden={step !== i}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    opacity: step === i ? 1 : 0,
                    transition: reduced ? "none" : "opacity .5s ease",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Why choose us ---------------- */}
      <section style={{ ...WRAP, paddingTop: fl(56, 100) }}>
        <span style={{ display: "block", textAlign: "center", fontSize: fl(13, 18), fontWeight: 600, textTransform: "uppercase", color: Y2, letterSpacing: ".6px" }}>
          Our Value
        </span>
        <h2 style={{ ...T, fontFamily: F_RETHINK, textAlign: "center", fontSize: fl(32, 64), fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.02em", marginTop: 6 }}>
          Why <Em>Choose</Em> Us?
        </h2>
        <p style={{ ...T, textAlign: "center", color: MUT, fontSize: fl(15, 22), fontWeight: 300, lineHeight: 1.6, maxWidth: 718, marginTop: 16, marginLeft: "auto", marginRight: "auto", textWrap: "pretty" }}>
          {values.intro.before}
          <b style={{ fontWeight: 700 }}>{values.intro.bold}</b>
          {values.intro.after}
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${bentoCols}, minmax(0,1fr))`,
            gap: fl(14, 31),
            marginTop: fl(32, 60),
          }}
        >
          {values.items.map((v, idx) => (
            <ValueCard key={v.title} v={v} idx={idx} cols={bentoCols} phone={phone} />
          ))}

          {/* ✅ INJECTED 5TH CARD HERE (ONLY RENDERS IF `strategy` DATA EXISTS) */}
          {strategy && (
            <ValueCard
              v={{
                title: strategy.heading,
                text: strategy.text,
                tag: "05 / Integration",
                wide: true,
                highlight: true,
                right: "Long-term value",
              }}
              idx={4}
              cols={bentoCols}
              phone={phone}
            />
          )}
        </div>
      </section>

      {/* ---------------- CTA (updated to match reference image) ---------------- */}
      <section style={{ ...WRAP, marginTop: fl(64, 110) }}>
        <div
          style={{
            ...BX,
            position: "relative",
            isolation: "isolate",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            minHeight: ctaMinH,
            paddingTop: fl(60, 120),
            paddingBottom: fl(60, 120),
            paddingLeft: phone ? 12 : 40,
            paddingRight: phone ? 12 : 40,
            background: "#000",
            overflow: "hidden",
          }}
        >
          {/* Background image – dot pattern in the reference */}
          <img
            src={CTA_BG}
            alt=""
            aria-hidden="true"
            draggable={false}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
              zIndex: -3,
              pointerEvents: "none",
              userSelect: "none",
            }}
          />

          {/* Dark overlay to keep text readable */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              zIndex: -2,
              pointerEvents: "none",
              background: "rgba(0, 0, 0, 0.5)",
            }}
          />

          {/* Soft brand glow */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: ctaGlow,
              height: ctaGlow,
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              background: "rgba(254,237,1,.05)",
              filter: "blur(120px)",
              zIndex: -1,
              pointerEvents: "none",
            }}
          />

          {/* Content */}
          <div
            style={{
              position: "relative",
              zIndex: 1,
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            {/* "Change starts here!" pill */}
            <span
              style={{
                display: "inline-block",
                background: Y,
                color: "#000",
                borderRadius: 999,
                padding: "8px 22px",
                fontSize: fl(14, 16),
                fontWeight: 600,
                lineHeight: 1,
              }}
            >
              Change starts here!
            </span>

            {/* Main heading – bold sans-serif */}
            <h2
              style={{
                ...T,
                fontFamily: F_RETHINK,
                fontSize: fl(30, 64),
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: "-0.01em",
                width: "100%",
                maxWidth: 760,
                marginTop: fl(20, 32),
                marginLeft: "auto",
                marginRight: "auto",
                textAlign: "center",
                textWrap: "balance",
              }}
            >
              {cta.before}
              <span style={{ color: Y }}>{cta.highlight}</span>
              {cta.after}
            </h2>

            {/* Description */}
            <p
              style={{
                ...T,
                color: "#B5B5B5",
                fontSize: fl(15, 18),
                lineHeight: 1.7,
                width: "100%",
                maxWidth: 660,
                marginTop: fl(18, 26),
                marginLeft: "auto",
                marginRight: "auto",
                textAlign: "center",
                textWrap: "pretty",
              }}
            >
              {cta.text}
            </p>

            {/* Buttons row: [ + ] [ Start your Free Project ] [ WhatsApp Us ] */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: phone ? 8 : 16,
                marginTop: fl(28, 46),
                width: "100%",
                flexWrap: "wrap",
              }}
            >
              {phone ? (
                <>
                  <MobileStartBtn href="/Contactus" label="Start your Project" />
                  <MobileWhatsAppBtn />
                </>
              ) : (
                <>
                  <CtaStartBtn href="/Contactus" label="Start your Free Project" />
                  <WhatsAppBtn />
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section
        style={{
          ...WRAP,
          display: "grid",
          gridTemplateColumns: stack ? "minmax(0,1fr)" : "minmax(0,495px) minmax(0,1fr)",
          gap: fl(28, 42),
          paddingTop: fl(48, 80),
          paddingBottom: fl(56, 100),
          marginTop: fl(24, 60),
          borderTop: "1px solid #272726",
          borderBottom: "1px solid #272726",
        }}
      >
        <div style={{ position: stack ? "static" : "sticky", top: 100, alignSelf: "start" }}>
          <h2 style={{ ...T, fontFamily: F_RETHINK, fontSize: fl(28, 52), lineHeight: 1.25, letterSpacing: "-0.01em" }}>
            Have Questions?
            <br />
            We’re Here To Help
          </h2>
          <div
            style={{
              ...BX,
              marginTop: fl(24, 40),
              maxWidth: stack ? 560 : 482,
              border: `1px solid ${Y}`,
              borderRadius: fl(24, 35),
              padding: fl(22, 35),
              background: "#000",
            }}
          >
            <div style={{ width: 57, height: 57, borderRadius: "50%", background: "#F1F3F9", display: "grid", placeItems: "center", fontSize: 22 }}>👋</div>
            <h4 style={{ ...T, fontSize: fl(18, 22), fontWeight: 600, marginTop: 24 }}>Still have questions?</h4>
            <p style={{ ...T, fontSize: 15, lineHeight: 1.65, marginTop: 12, textWrap: "pretty" }}>
              Have questions about our services or process? We're always happy to guide you.
            </p>
            <FaqContactLink />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: fl(10, 16), minWidth: 0 }}>
          {faqs.map((f, i) => {
            const open = faq === i;
            return (
              <div
                key={f.q}
                style={{
                  background: "#fff",
                  color: "#000",
                  border: "1px solid rgba(235,235,235,.8)",
                  borderRadius: fl(16, 21),
                  overflow: "hidden",
                  boxShadow: open ? "0 10px 30px -12px rgba(254,237,1,.25)" : "none",
                  transition: "box-shadow .3s ease",
                }}
              >
                <button
                  onClick={() => setFaq(open ? -1 : i)}
                  aria-expanded={open}
                  style={{
                    ...BTN_RESET,
                    ...BX,
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 20,
                    paddingTop: fl(16, 26),
                    paddingBottom: fl(16, 26),
                    paddingLeft: fl(18, 37),
                    paddingRight: fl(18, 37),
                    fontSize: fl(16, 22),
                    fontWeight: 500,
                    lineHeight: 1.4,
                  }}
                >
                  {/* number (01, 02 …) + question */}
                  <span style={{ display: "flex", alignItems: "baseline", gap: 12, minWidth: 0 }}>
                    <span
                      aria-hidden="true"
                      style={{ flex: "none", fontSize: "0.85em", fontWeight: 600, color: "#000", fontVariantNumeric: "tabular-nums" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{f.q}</span>
                  </span>
                  <i
                    style={{
                      flex: "none",
                      width: fl(34, 42),
                      height: fl(34, 42),
                      borderRadius: "50%",
                      background: "#000",
                      color: Y,
                      display: "grid",
                      placeItems: "center",
                      fontStyle: "normal",
                      fontSize: 24,
                      lineHeight: 1,
                    }}
                  >
                    {open ? "−" : "+"}
                  </i>
                </button>
                {open && (
                  <div style={{ paddingTop: 6, paddingBottom: fl(20, 37), paddingLeft: fl(18, 37), paddingRight: fl(18, 37) }}>
                    <p style={{ ...T, color: "#404040", fontSize: fl(15, 19), lineHeight: 1.7, textWrap: "pretty" }}>{f.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}