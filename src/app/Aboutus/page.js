'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Outfit, Rethink_Sans, Plus_Jakarta_Sans, Righteous } from 'next/font/google';

const outfit = Outfit({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] });
const rethink = Rethink_Sans({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-rethink' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '700', '800'], variable: '--font-jakarta' });
const righteous = Righteous({ subsets: ['latin'], weight: '400', variable: '--font-righteous' });

/* ---------- Image aspect ratio (width / height) ----------
   Used only for the founder photo. The team photo (/updatefamily.png) now sizes itself
   from the real file, so it needs no ratio. */
const FOUNDER_RATIO = '782 / 754'; // /public/Founder/Aaruth.png

/* ---------- Contour-line texture (white sections + team cards) ----------
   Generated SVG, no image file needed. To use your own exported texture instead,
   replace the whole value with e.g.  'url(/images/contour.png)'  */
const CONTOUR_BG = (() => {
  let paths = '';
  for (let i = 0; i < 18; i++) {
    const y = 10 + i * 34;
    const a = 16 + (i % 6) * 6;
    const p = i * 0.5;
    let d = '';
    for (let x = 0; x <= 1200; x += 20) {
      const yy = y + Math.sin(x / 170 + p) * a + Math.cos(x / 70 + p * 2) * (a / 4);
      d += `${x === 0 ? 'M' : 'L'}${x} ${yy.toFixed(1)} `;
    }
    paths += `<path d="${d}"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#FFE600" stroke-opacity=".16" stroke-width="1.4">${paths}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
})();

const STATS = [['15', 'Years Experience'], ['800', 'Completed Projects'], ['500', 'Brands Served'], ['12', 'Industries Served']];

/* ---------- Client logos: files inside /public/client-logos ----------
   >>> Replace these file names with your real ones. Add or remove freely. */
const CLIENT_LOGOS = [
  '1.png',
  '2.png',
  '3.png',
  '25.png',
  '5.png',
  '6.png',
  '7.png',
  '8.png',
  '9.png',
  '10.png',
].map((file, i) => ({ src: `/client-logos/${file}`, name: `Client ${i + 1}` }));

/* split into two rows; repeat each row so it always overflows the screen, then double it for a seamless loop */
const ROW_A = CLIENT_LOGOS.filter((_, i) => i % 2 === 0);
const ROW_B = CLIENT_LOGOS.filter((_, i) => i % 2 === 1);
const buildTrack = (row) => {
  if (!row.length) return [];
  const base = Array.from({ length: Math.max(1, Math.ceil(7 / row.length)) }, () => row).flat();
  return [...base, ...base];
};

const SERVICES = [
  ['Branding', 'Create identities that make your brand truly memorable.', 'brand'],
  ['Marketing', 'Build connections that bring your business closer to customers.', 'marketing'],
  ['SEO', 'Help your business stand out in search results.', 'seo'],
  ['Creative Work', 'Turn fresh ideas into visuals that inspire people.', 'creative'],
  ['Development', 'Build digital experiences that make everyday tasks easier.', 'code'],
  ['Advertising', 'Make your brand visible to the right audience.', 'ads'],
];

/* ---------- Service icons: filled yellow, no box ---------- */
const IY = '#FFE600'; // icon yellow
const IK = '#050505'; // icon dark detail

const SERVICE_ICONS = {
  // crown badge
  brand: (
    <>
      <g fill={IY}>
        <circle cx="12" cy="12" r="8.4" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <circle
              key={i}
              cx={(12 + 8.9 * Math.cos(a)).toFixed(2)}
              cy={(12 + 8.9 * Math.sin(a)).toFixed(2)}
              r="2.5"
            />
          );
        })}
      </g>
      <circle cx="12" cy="12" r="6.2" stroke={IK} strokeWidth="1" />
      <path
        d="M8.6 14.6 L8.2 10 L10.4 12 L12 9.2 L13.6 12 L15.8 10 L15.4 14.6 Z"
        stroke={IK}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M8.8 16 H15.2" stroke={IK} strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  // bar chart + rising arrow
  marketing: (
    <>
      {[
        [2.5, 16],
        [7.6, 13],
        [12.7, 10],
        [17.8, 7],
      ].map(([x, top]) => (
        <g key={x}>
          <rect x={x} y={top} width="3.6" height={21.5 - top} rx=".7" fill={IY} />
          {[top + 3, top + 6, top + 9, top + 12].filter((y) => y < 20.5).map((y) => (
            <path key={y} d={`M${x} ${y} H${x + 3.6}`} stroke={IK} strokeWidth=".7" />
          ))}
        </g>
      ))}
      <path d="M3 10 L9 6.5 L13 8.2 L20 3" stroke={IY} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.8 2.6 H20.4 V7.2" stroke={IY} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // SEO magnifier
  seo: (
    <>
      <circle cx="13" cy="10" r="8.6" fill={IY} />
      <path d="M7.2 16 L3 20.6" stroke={IY} strokeWidth="2.8" strokeLinecap="round" />
      <text x="13" y="12.3" textAnchor="middle" fontSize="6.4" fontWeight="800" fontFamily="Outfit, Arial, sans-serif" fill={IK}>
        SEO
      </text>
    </>
  ),
  // pencil + sparkles
  creative: (
    <>
      <g transform="translate(14 10) rotate(45)" fill={IY}>
        <rect x="-2.2" y="-8" width="4.4" height="13.6" rx="1" />
        <path d="M-2.2 5.6 L2.2 5.6 L0 10 Z" />
        <path d="M-2.2 -4.6 H2.2" stroke={IK} strokeWidth=".7" />
      </g>
      <path d="M5 2 L5.9 4.1 L8 5 L5.9 5.9 L5 8 L4.1 5.9 L2 5 L4.1 4.1 Z" fill={IY} />
      <path d="M18 16.4 L18.7 18.3 L20.6 19 L18.7 19.7 L18 21.6 L17.3 19.7 L15.4 19 L17.3 18.3 Z" fill={IY} />
    </>
  ),
  // </> square
  code: (
    <>
      <rect x="2.2" y="3.2" width="19.6" height="17.6" rx="4" fill={IY} />
      <path
        d="M9.6 8.8 L6.4 12 L9.6 15.2 M14.4 8.8 L17.6 12 L14.4 15.2 M13.1 7.8 L10.9 16.2"
        stroke={IK}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  // AD tv
  ads: (
    <>
      <rect x="2.5" y="6.5" width="19" height="14" rx="3.4" fill={IY} />
      <path d="M8.5 2.6 L12 6.2 L15.5 2.6" stroke={IY} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.5 21.7 H8.5 M15.5 21.7 H17.5" stroke={IY} strokeWidth="1.6" strokeLinecap="round" />
      <text x="12" y="16.6" textAnchor="middle" fontSize="6.6" fontWeight="800" fontFamily="Outfit, Arial, sans-serif" fill={IK}>
        AD
      </text>
    </>
  ),
};

function ServiceIcon({ name }) {
  return (
    <span className="flex h-14 w-14 items-center justify-center sm:h-[72px] sm:w-[72px] xl:h-[86px] xl:w-[86px]">
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-9 w-9 sm:h-11 sm:w-11">
        {SERVICE_ICONS[name]}
      </svg>
    </span>
  );
}

/* One scrolling row of client logos. dir = 'l' (right-to-left) or 'r' (left-to-right)
   Logos show exactly as exported (no bg, no filter). On hover the logo glows yellow:
   a yellow layer, masked to the logo's own shape, is multiplied over it (white -> yellow, dark stays dark). */
function LogoRow({ row, dir = 'l', duration = 40 }) {
  const track = buildTrack(row);
  return (
    <div className="overflow-hidden py-2 sm:py-3 motion-reduce:overflow-x-auto">
      <div
        className="flex w-max transform-gpu will-change-transform hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ animation: `${dir === 'l' ? 'mq' : 'mqr'} ${duration}s linear infinite` }}
      >
        {track.map(({ src, name }, i) => (
          <div
            key={`${src}-${i}`}
            className="group relative mr-[clamp(14px,2.4vw,44px)] isolate h-[clamp(64px,20vw,150px)] w-[clamp(150px,46vw,360px)] shrink-0 transition-transform duration-300 ease-out hover:scale-[1.06]"
          >
            <Image src={src} alt={name} fill sizes="(max-width: 640px) 46vw, 360px" className="object-contain" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#FEED01] opacity-0 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-100"
              style={{
                WebkitMaskImage: `url("${src}")`,
                maskImage: `url("${src}")`,
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

const STEPS = [
  ['Discover', '#B2FF00', 'We study your business, your market, and your customers before we sketch anything.', 0],
  ['Define', '#FF8000', 'We agree on positioning and goals, so every creative decision has a reason.', 82],
  ['Create', '#FE007F', 'We design and build the identity, campaign, or digital experience.', 176],
  ['Deliver & Measure', '#FEED01', "We launch, track what's working, and refine it.", 246],
];
const TEAM = [
  { name: 'Bhoomika Bharathi', role: 'Junior SEO Analyst', image: '/team/Boomika.png' },
  { name: 'Subashree', role: 'HR & SM Manager', image: '/team/Suba.png' },
  { name: 'Vijaya Lakshmi', role: 'Junior SEO Analyst', image: '/team/Viji.png' },
  { name: 'Sujitha', role: 'Visualizer', image: '/team/suji.png' },

  { name: 'Harish', role: 'Junior Developer', image: '/team/Harry.png' },
  { name: 'Vasanth', role: 'Senior Developer', image: '/team/vasanth.jpeg' },
  { name: 'Gokul', role: 'Senior Developer', image: '/team/Gokul.jpg' },
  { name: 'Naveen Raviendran', role: 'Senior Video Editor', image: '/team/Naveen.png' },
  // { name: 'Sahaya Asha', role: 'Junior Developer', image: '/team/Asha.png' },
  { name: 'Abarna', role: 'Junior Developer', image: '/team/Abarna.png' },
  { name: 'Asline Jenieshya', role: 'Junior UI/UX Designer', image: '/team/Asline.png' },
  { name: 'Kaviya', role: 'UI/UX Designer', image: '/team/Kavya.webp' },
];

/* [question, answer] */
const FAQS = [
  [
    'What services does Mind Carve offer?',
    'Mind Carve brings six services under one roof: creative works, branding, SEO, development, marketing, and advertising, all built to help your business stand out and grow.',
  ],
  [
    'Do I have to take all the services together?',
    'Not at all. Pick one service or mix several. Mind Carve builds a plan around what your business needs right now and grows it as you do.',
  ],
  [
    'Can Mind Carve help my business get noticed online?',
    "Yes. Mind Carve's SEO and development teams work together, so everything we build is made to look sharp, load fast, and attract the right audience from day one.",
  ],
  [
    'Can Mind Carve take care of my project from idea to launch?',
    "Yes. Mind Carve's creative, branding, development, and marketing teams work together, so your idea is shaped, built, and launched without you juggling different vendors.",
  ],
  [
    'How will Mind Carve bring me customers?',
    'Through marketing and advertising that reach the right audience, plus SEO that keeps bringing people in long after a campaign ends.',
  ],
];

/* ---------- shared Tailwind class strings ---------- */
const W = 'mx-auto max-w-[1728px] px-[clamp(16px,4.6vw,80px)]';
const Y = 'text-[#FEED01]';
/* yellow gradient text (used by "Mind" and "Next Chapter") */
const GRAD = 'bg-[linear-gradient(90deg,#FFE600,#F0B90B)] bg-clip-text text-transparent';
const SEC = 'py-[clamp(48px,7vw,80px)]';
const RULE = 'border-t-[1.3px] border-[#272726]';
const HFONT = 'font-[family-name:var(--font-rethink)] font-normal';
const HF = `${HFONT} leading-[1.12] tracking-[-0.01em]`;
const H = `${HF} text-[clamp(30px,4.05vw,70px)]`;
const H2 = `${HF} text-[clamp(30px,3.5vw,60px)]`;
const HBIG = `${HF} text-[clamp(34px,4.4vw,76px)]`;
const SUB = 'font-light text-[clamp(16px,1.5vw,26px)] leading-[1.5]';
const BODY = 'text-[clamp(16px,1.2vw,21px)] leading-[1.6]';
const FOCUS =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEED01]';
const PILL =
  'inline-flex items-center gap-3 rounded-full bg-white/[.04] px-4 py-[5px] text-[13px] font-semibold uppercase tracking-[0.1em] ring-[1.35px] ring-inset ring-white/10 sm:text-[15px] xl:text-[18px]';

export default function Page() {
  const [open, setOpen] = useState(2);

  return (
    <main
      className={`${outfit.className} ${rethink.variable} ${jakarta.variable} ${righteous.variable} overflow-x-clip bg-black pt-[64px] text-white sm:pt-[72px] lg:pt-[84px] 2xl:pt-[96px]`}
    >
      {/* marquee keyframes (only piece that can't be expressed as a utility) */}
      <style>{`@keyframes mq{to{transform:translate3d(-50%,0,0)}}@keyframes mqr{from{transform:translate3d(-50%,0,0)}to{transform:translate3d(0,0,0)}}`}</style>

      {/* HERO */}
      <section className="relative isolate overflow-hidden pb-[clamp(48px,6vw,80px)] pt-[clamp(36px,4.6vw,67px)] after:absolute after:inset-0 after:z-0 after:bg-[linear-gradient(180deg,rgba(0,0,0,.2),#000_95%)] after:content-['']">
        {/* GRID BACKGROUND: faint lines, smaller cells on phones */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-[1] w-full max-w-[1728px] -translate-x-1/2 bg-[linear-gradient(rgba(255,255,255,.07)_2px,transparent_2px),linear-gradient(90deg,rgba(255,255,255,.07)_2px,transparent_2px)] bg-[size:44px_46px] sm:bg-[size:56px_58px] lg:bg-[size:65px_67px]"
        />

        <div className={`${W} relative z-[2]`}>
          <span className={PILL}>
            <i className="h-2 w-2 rounded-full bg-[#FFE600]" />ABOUT US
          </span>
          <h1 className={`${H} mt-5 max-w-[971px] sm:mt-7`}>
            Good <b className={Y}>Creative work</b> begins with a Different Perspective
          </h1>
          <p className="mt-5 max-w-[756px] text-[clamp(16px,1.3vw,22px)] leading-[1.7] text-[#B3B3B3] sm:mt-7">
            Mind Carve brings a fresh way of thinking to how businesses present themselves, communicate their ideas and shape the way people see them.
          </p>
        </div>

        {/* STATS: 2x2 on phones and tablets, 4 in a row from 1024px */}
        <div className={`${W} relative z-[2] mt-[clamp(40px,8vw,140px)]`}>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:px-[clamp(0px,4vw,80px)]">
            {STATS.map(([n, l], i) => (
              <div
                key={l}
                className={`relative ${
                  i === 0
                    ? 'pl-0'
                    : "pl-5 before:absolute before:left-0 before:top-1/2 before:h-[72px] before:w-[2px] before:-translate-y-1/2 before:bg-[linear-gradient(180deg,transparent,rgba(255,255,255,.8)_50%,transparent)] before:content-[''] sm:pl-[clamp(24px,5vw,89px)] lg:before:h-[110px] max-lg:[&:nth-child(odd)]:pl-0 max-lg:[&:nth-child(odd)]:before:hidden"
                }`}
              >
                <div className="text-[clamp(38px,3.6vw,62px)] font-semibold leading-[1.3] tabular-nums">
                  <span className="text-[#FFE600]">{n}</span>+
                </div>
                <div className="text-[clamp(15px,1.6vw,28px)] leading-snug text-white/90">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEXT CHAPTER */}
      <section
        className="bg-white bg-cover bg-center pb-[clamp(110px,17vw,300px)] pt-[clamp(48px,6vw,100px)] text-black"
        style={{ backgroundImage: CONTOUR_BG }}
      >
        <div className={W}>
          <h2 className={`${HFONT} text-center text-[clamp(32px,4.4vw,76px)] leading-[1.2] tracking-[-0.01em]`}>
            Your <b className={GRAD}>Next Chapter</b> Needs Its{' '}
            <br className="max-[640px]:hidden" />
            Own Language
          </h2>
        </div>
      </section>
      <section className="relative z-[2] -mt-[clamp(110px,17vw,300px)] pb-[clamp(48px,7vw,20px)] pt-[clamp(24px,3vw,48px)]">
        <div className={W}>
          {/* Full photo on every screen, edge to edge inside the card: no side gaps, never cropped.
              The image sizes itself from the real file (w-full + h-auto), so no ratio is needed.
              Phones: caption sits BELOW the photo. 640px and up: caption overlays the photo. */}
          <div className="relative mx-auto max-w-[1382px] overflow-hidden rounded-[clamp(18px,2vw,32px)] bg-black ring-1 ring-inset ring-white/10">
            <Image
              className="block h-auto w-full"
              src="/updatefamily.png"
              alt=""
              width={1920}
              height={1070}
              sizes="(max-width: 1728px) 100vw, 1382px"
              priority
            />
            <div className="pointer-events-none absolute inset-0 z-[1] hidden bg-[linear-gradient(0deg,rgba(0,0,0,.85),transparent_55%)] sm:block" />

            {/* Caption row: card on the LEFT, pills on the RIGHT */}
            <div className="z-[2] flex flex-col items-start gap-3 p-3 sm:absolute sm:inset-x-[clamp(12px,3vw,48px)] sm:bottom-[clamp(12px,3vw,48px)] sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:p-0">
              {/* LEFT: brain icon + Creative Minds / Passionate People */}
              <div className="flex items-center gap-3 rounded-[18px] bg-[rgba(10,10,12,.9)] p-3 ring-[1.35px] ring-inset ring-white/15 backdrop-blur-[16px] sm:gap-5 sm:rounded-[22px] sm:p-[clamp(10px,1.5vw,21px)]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFE600]/15 ring-[1.35px] ring-inset ring-[#FFE600]/30 sm:h-[clamp(40px,4vw,56px)] sm:w-[clamp(40px,4vw,56px)] sm:rounded-2xl">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-5 w-5 sm:h-7 sm:w-7"
                  >
                    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
                    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
                    <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
                    <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
                    <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
                    <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
                    <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
                    <path d="M6 18a4 4 0 0 1-1.967-.516" />
                    <path d="M19.967 17.484A4 4 0 0 1 18 18" />
                  </svg>
                </span>
                <div>
                  <strong className="block text-[15px] font-bold sm:text-[clamp(14px,1.3vw,18px)]">Creative Minds</strong>
                  <em className="text-[13px] font-medium not-italic text-[#FFE600] sm:text-[clamp(12px,1.15vw,16px)]">Passionate People</em>
                </div>
              </div>

              {/* RIGHT: Strategic Brand Building + Technology & High Impact Design */}
              <div className="flex flex-wrap gap-2 sm:justify-end sm:gap-3">
                <span className="flex items-center gap-2 rounded-[11px] bg-[#101012] px-3 py-2 text-[13px] ring-[1.35px] ring-inset ring-white/5 sm:gap-[11px] sm:px-[clamp(10px,1.2vw,16px)] sm:text-[clamp(12px,1.15vw,16px)]">
                  <i className="h-[9px] w-[9px] shrink-0 bg-[#FFE600]" />Strategic Brand Building
                </span>
                <span className="flex items-center gap-2 rounded-[11px] bg-[#101012] px-3 py-2 text-[13px] ring-[1.35px] ring-inset ring-white/5 sm:gap-[11px] sm:px-[clamp(10px,1.2vw,16px)] sm:text-[clamp(12px,1.15vw,16px)]">
                  <i className="h-[9px] w-[9px] shrink-0 bg-[#FFE600]" />Technology &amp; High Impact Design
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS: two-row, opposite-direction logo carousel */}
      <section className={SEC}>
        <div className={`${W} text-center`}>
          <h2 className={H}>
            Trusted by our <b className={Y}>Partners</b>
          </h2>
          <p className={`${SUB} mx-auto mt-4 max-w-[32ch] text-[#A3A3A3] sm:max-w-none`}>
            Collaborating with brands to create lasting impressions
          </p>
        </div>
        <div className="mx-auto mt-[clamp(28px,4vw,64px)] flex max-w-[1728px] flex-col gap-[clamp(4px,1vw,16px)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <LogoRow row={ROW_A} dir="l" duration={45} />
          <LogoRow row={ROW_B} dir="r" duration={50} />
        </div>
      </section>

      {/* WHO WE ARE */}
      {/* <section className={`${SEC} ${RULE}`}>
        <div className={W}>
          <h2 className={H2}>
            Who <b className={Y}>We Are</b> and Why <b className={Y}>We Exist</b>
          </h2>
          <p className={`${SUB} mt-5 max-w-[710px] text-[#7A7A7A] sm:mt-6`}>
            Somewhere beyond the obvious, Aaruth Rajendra discovered a thought worth exploring. In 2011, that thought became the beginning of Mind Carve.
          </p>
          <div className="mt-[clamp(28px,4vw,64px)] grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-[clamp(16px,2vw,40px)]">
            {SERVICES.map(([t, d, ic], i) => (
              <div
                key={t}
                className={`rounded-[clamp(20px,2vw,24px)] border bg-[rgba(18,19,24,.35)] px-6 py-7 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[#FEED01]/50 sm:min-h-[300px] sm:px-[clamp(24px,2.7vw,47px)] sm:py-10 xl:min-h-[368px] xl:py-12 ${
                  i === 1 ? 'border-[#FEED01]/50' : 'border-white/[.06]'
                }`}
              >
                <ServiceIcon name={ic} />
                <h3 className="mt-5 text-[clamp(24px,2.4vw,32px)] font-semibold sm:mt-8 xl:mt-10">{t}</h3>
                <p className="mt-3 text-[clamp(16px,1.6vw,27px)] leading-[1.45] text-[#9CA3AF] sm:mt-5">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

           {/* PROCESS */}
      <section className={`${SEC} ${RULE}`}>
        <style>{`
          @keyframes pc-in{from{opacity:0;transform:translateY(60px) scale(.96);filter:blur(12px)}}
          @keyframes pc-line{from{transform:scaleY(0)}}
          @supports (animation-timeline:view()){
            @media (prefers-reduced-motion:no-preference){
              .pc-step{view-timeline:--own block;animation:pc-in cubic-bezier(.22,1,.36,1) both;animation-timeline:--own;animation-range:entry 10% cover 32%}
              @media (min-width:1024px){
                .pc-grid{view-timeline:--pc block}
                .pc-step{animation-timeline:--pc;animation-range:cover var(--from) cover var(--to)}
                .pc-line{transform-origin:bottom;animation:pc-line ease-out both;animation-timeline:--pc;animation-range:cover var(--from) cover var(--to)}
              }
            }
          }
        `}</style>

        <div className={W}>
          <div className="flex flex-col items-start gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <h2 className={`${H} max-w-[805px]`}>
              A <b className={Y}>Process Built</b> Around Your Business, Not Our Portfolio
            </h2>
            <p className={`${BODY} max-w-[486px] text-[#B3B3B3]`}>
              We understand your business before shaping ideas into action. Every decision reflects your goals, vision and direction.
            </p>
          </div>
          {/* steps: 1 column phones, 2 columns tablets, staggered 4 columns from 1024px */}
          <div className="pc-grid mt-[clamp(32px,4vw,60px)] grid grid-cols-1 gap-x-[clamp(20px,2.4vw,40px)] gap-y-8 sm:grid-cols-2 lg:min-h-[420px] lg:grid-cols-4 lg:items-end">
            {STEPS.map(([t, c, d, o], i) => (
              <div
                key={t}
                className="pc-step relative max-lg:rounded-2xl max-lg:border max-lg:border-white/[.08] max-lg:bg-white/[.02] max-lg:p-5 lg:pb-[var(--o)] lg:pr-[clamp(0px,1.6vw,36px)]"
                style={{
                  '--o': o + 'px',
                  '--po': (i > 0 ? STEPS[i - 1][3] : 0) + 'px',
                  '--from': `${12 + i * 9}%`,
                  '--to': `${30 + i * 9}%`,
                }}
              >
                {/* divider on the left of each column, grows upward with its step */}
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="pc-line pointer-events-none absolute left-[calc(clamp(20px,2.4vw,40px)*-1)] bottom-[calc(var(--po)-14px)] hidden h-[clamp(200px,15vw,290px)] w-[2px] bg-[linear-gradient(180deg,transparent,rgba(255,255,255,.8)_50%,transparent)] lg:block"
                  />
                )}
                <h3
                  className="font-[family-name:var(--font-jakarta)] text-[clamp(24px,2.4vw,41px)] font-bold leading-[1.15]"
                  style={{ color: c }}
                >
                  {t}
                </h3>
                <p className="mt-3 text-[clamp(16px,1.1vw,19px)] leading-[1.6] text-white/90 lg:mt-[22px]">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-[clamp(32px,4vw,48px)] flex justify-center gap-2.5 overflow-hidden [-webkit-mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] sm:gap-[14px]">
            {Array.from({ length: 24 }, (_, i) => (
              <i
                key={i}
                className="block h-[72px] w-[40px] shrink-0 rounded-full bg-[linear-gradient(180deg,#FEFAC0,#FCF69F_55%,#FEED01)] opacity-[.85] shadow-[0_5px_19px_rgba(169,144,246,.25)] sm:h-[96px] sm:w-[54px] xl:h-[108px] xl:w-[61px]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section
        className={`${SEC} bg-white bg-cover bg-center text-black`}
        style={{ backgroundImage: CONTOUR_BG }}
      >
        <div className={`${W} text-center`}>
          <div className="mb-4 text-[13px] font-semibold tracking-[0.08em] sm:mb-6 sm:text-[16px]">MEET OUR LEADERSHIP</div>
          <h2 className={H}>
            Master{' '}
            <b className={GRAD}>Mind</b>{' '}
            Beyond{' '}
            <br className="max-[640px]:hidden" />
            Mind Carve
          </h2>
          <div className="mt-[clamp(28px,4vw,64px)] grid grid-cols-1 overflow-hidden rounded-[clamp(20px,2vw,24px)] bg-black text-left text-white lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-[clamp(28px,4vw,76px)] px-[clamp(20px,7.5vw,118px)] py-[clamp(28px,7.5vw,134px)]">
              <div>
                <div className="mb-5 flex items-center gap-[15px] text-[13px] font-semibold sm:mb-7 sm:text-[15px]">
                  <i className="h-5 w-[7px] bg-[#FFE600]" />A NOTE FROM OUR FOUNDER
                </div>
                <blockquote className="m-0 text-[clamp(22px,2.3vw,33px)] font-medium leading-[1.45]">
                  “Marketing today isn’t about visibility. It’s about relevance.”
                </blockquote>
                <p className="mt-5 max-w-[627px] text-[clamp(16px,1.5vw,22px)] leading-[1.6] text-[#A8A8A6] sm:mt-7">
                  At Mind Carve, we combine strategy, creativity and innovation to build brands that connect with people and drive measurable growth. Our success is measured by the businesses we help grow.
                </p>
              </div>
              <div>
                <div className="font-[family-name:var(--font-righteous)] text-[clamp(26px,2.6vw,40px)]">Aaruth Rajendra</div>
                <div className="mt-1.5 text-[clamp(13px,1.2vw,19px)] font-bold tracking-[1px] text-[#FFE600]">
                  FOUNDER &amp; MANAGING DIRECTOR
                </div>
              </div>
            </div>
            {/* Full photo on every screen: one fixed ratio (FOUNDER_RATIO), never cropped.
                Stacks under the text on phones/tablets, sits on the right from 1024px. */}
            <div
              className="relative w-full bg-black before:absolute before:inset-y-0 before:left-0 before:z-[1] before:hidden before:w-[72px] before:bg-[linear-gradient(90deg,#000,transparent)] before:content-[''] lg:self-center lg:before:block"
              style={{ aspectRatio: FOUNDER_RATIO }}
            >
              <Image
                className="object-contain"
                src="/Founder/Aaruth.png"
                alt="Aaruth Rajendra"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className={`${SEC} ${RULE}`}>
        <div className={`${W} text-center`}>
          <h2 className={HBIG}>
            Meet The <b className={Y}>Team</b>
          </h2>
          <p className={`${SUB} mx-auto mt-4 max-w-[29em] text-[#777]`}>
            Discover the people, perspectives and passion that make Mind Carve what it is.
          </p>
        </div>

        {/* Gallery: white contour cards, people anchored to the bottom edge, name + role below */}
        <div className="mx-auto mt-[clamp(32px,5vw,72px)] max-w-[1728px] overflow-hidden motion-reduce:overflow-x-auto">
          <div className="flex w-max transform-gpu animate-[mq_60s_linear_infinite] will-change-transform hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[...TEAM, ...TEAM].map(({ name, role, image }, i) => (
              <div
                key={`${name}-${i}`}
                className="mr-[clamp(12px,1.45vw,24px)] w-[clamp(220px,68vw,399px)] shrink-0 text-center"
              >
                <div
                  className="relative aspect-[324/298] overflow-hidden rounded-[clamp(18px,2.2vw,30px)] bg-white bg-cover bg-center"
                  style={{ backgroundImage: CONTOUR_BG }}
                >
                  {/* photo box: extends 2px past the bottom edge and the image is scaled slightly
                      from its bottom, so no white line / gap shows under the person.
                      The card's overflow-hidden clips the extra. */}
                  <div className="absolute inset-x-0 top-0 -bottom-[2px]">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      sizes="(max-width: 520px) 68vw, 399px"
                      className="origin-bottom scale-[1.04] object-contain object-bottom"
                    />
                  </div>
                </div>
                <div className="mt-[clamp(10px,1.3vw,20px)] text-[clamp(17px,1.7vw,24px)] font-medium leading-tight text-white">
                  {name}
                </div>
                <div className="mt-1.5 text-[clamp(14px,1.5vw,22px)] leading-tight text-[#8a8a82]">{role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER (uses /public/cta-bg.png) */}
      <section id="about-contact" className={W}>
        <div className="border-t-[1.32px] border-[#272726] pb-[clamp(24px,3.2vw,60px)] pt-[clamp(24px,3.2vw,60px)]">
          {/* Panel with the background image */}
          <div className="relative isolate flex min-h-[clamp(420px,110vw,520px)] items-center justify-center overflow-hidden rounded-[clamp(20px,2.4vw,40px)] bg-black px-5 py-[clamp(48px,6vw,100px)] outline outline-1 -outline-offset-1 outline-white/[.08] sm:min-h-[clamp(440px,56vw,540px)] sm:px-8 lg:min-h-[clamp(460px,42vw,640px)] 2xl:min-h-[clamp(560px,38vw,720px)]">
            <Image
              src="/cta-bg.png"
              alt=""
              fill
              sizes="(max-width: 1728px) 100vw, 1568px"
              className="object-cover object-center"
              aria-hidden="true"
              priority={false}
            />

            {/* Dark overlay keeps text readable on any image and any screen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/60"
            />

            {/* Soft brand glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[clamp(240px,45vw,520px)] w-[clamp(240px,45vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FEED01]/[.07] blur-[100px]"
            />

            {/* Content */}
            <div className="relative z-10 flex w-full flex-col items-center text-center">
              {/* Yellow pill eyebrow */}
              <span className="inline-flex items-center justify-center rounded-full bg-[#FEED01] px-4 py-1.5 text-[13px] font-medium text-black sm:px-[18px] sm:text-[15px] xl:text-[16px]">
                Change starts here!
              </span>

              {/* Big Headline */}
              <h2 className="mt-5 max-w-[748px] font-[family-name:var(--font-rethink)] text-[clamp(30px,8.6vw,40px)] font-bold leading-[1.1] tracking-[-0.01em] text-white sm:mt-6 sm:text-[clamp(36px,5.4vw,48px)] lg:text-[clamp(40px,3.8vw,56px)] 2xl:text-[clamp(52px,3.4vw,61px)]">
                Let&apos;s Make <span className="text-[#FEED01]">Your Brand</span>{' '}
                Hard To Ignore
              </h2>

              {/* Subcopy */}
              <p className="mt-5 max-w-[34ch] text-[clamp(15px,4.2vw,17px)] font-normal leading-[1.65] text-[#B5B5B5] sm:mt-6 sm:max-w-[56ch] sm:text-[clamp(16px,2vw,18px)] 2xl:max-w-[658px] 2xl:text-[20px]">
                From the way your brand speaks to the way people experience it,
                let&apos;s create work that gives people something worth noticing.
              </p>

              {/* Action Buttons: one line on every screen. "max-sm:" classes style phones only. */}
              <div className="mt-8 flex w-full flex-col items-center gap-3 max-sm:max-w-[400px] max-sm:flex-row max-sm:gap-2 sm:mt-10 sm:w-auto sm:flex-row sm:justify-center sm:gap-4 xl:mt-12">
                {/* Phones: solid yellow pill (+ circle hidden to save space) */}
                <Link
                  href="/Contactus"
                  className={`gap-2 group inline-flex w-full max-w-[340px] items-center justify-center gap-1 no-underline max-sm:h-[52px] max-sm:min-w-0 max-sm:max-w-none max-sm:flex-1 max-sm:rounded-full max-sm:bg-[#FEED01] max-sm:shadow-[0_10px_30px_rgba(254,237,1,0.18)] max-sm:transition-transform max-sm:active:scale-[0.98] sm:w-auto sm:max-w-none ${FOCUS}`}
                >
                  <span className="grid h-[48px] w-[48px] shrink-0 place-items-center rounded-full bg-[#FEED01] transition-transform duration-300 will-change-transform group-hover:rotate-90 max-sm:hidden xl:h-[50px] xl:w-[50px]">
                    <svg
                      viewBox="0 0 22 22"
                      fill="none"
                      stroke="#000"
                      strokeWidth="1.8"
                      aria-hidden="true"
                      className="h-5 w-5"
                    >
                      <path d="M11 3v16M3 11h16" />
                    </svg>
                  </span>
                  <span className="inline-flex h-[48px] flex-1 items-center justify-center whitespace-nowrap rounded-full border border-white bg-black px-6 text-[15px] font-medium text-white transition-colors duration-200 group-hover:bg-white group-hover:text-black max-sm:h-full max-sm:border-0 max-sm:bg-transparent max-sm:px-1 max-sm:text-[13px] max-sm:font-semibold max-sm:text-black max-sm:group-hover:bg-transparent max-[359px]:text-[11px] sm:flex-none xl:h-[50px] xl:text-[16px]">
                    Start your Project
                  </span>
                </Link>

                {/* Phones: frosted glass pill with a green WhatsApp icon */}
                <a
                  href="https://wa.me/917305940914"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex h-[52px] w-full max-w-[340px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-[30px] text-[15px] font-semibold text-[#34A853] no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(52,168,83,0.22)] max-sm:min-w-0 max-sm:max-w-none max-sm:flex-1 max-sm:gap-1.5 max-sm:border max-sm:border-white/20 max-sm:bg-white/[.08] max-sm:px-1 max-sm:text-[13px] max-sm:text-white max-sm:backdrop-blur-md max-sm:active:scale-[0.98] max-[359px]:text-[11px] sm:w-auto sm:max-w-none xl:h-[54px] xl:text-[15.5px] ${FOCUS}`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="#34A853"
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 max-sm:h-4 max-sm:w-4"
                  >
                    <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 005.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92a11.86 11.86 0 00-3.47-8.42zm-8.46 18.33h-.01a9.89 9.89 0 01-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.85 9.85 0 01-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 012.89 7c0 5.45-4.44 9.88-9.89 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                  </svg>
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${RULE} ${W} pb-[clamp(28px,3.4vw,60px)] pt-[clamp(28px,3.5vw,60px)]`}>
        {/* stacked below 1024px, 2 columns from 1024px */}
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.47fr)_minmax(0,1fr)] lg:items-stretch lg:gap-[clamp(28px,3.1vw,54px)]">
          {/* Left: heading + "Still have questions?" card */}
          <div className="flex flex-col justify-between gap-8 lg:gap-12">
            <h2 className="font-[family-name:var(--font-rethink)] text-[clamp(28px,7.4vw,36px)] font-bold leading-[1.25] tracking-[-0.01em] sm:text-[clamp(32px,4.6vw,44px)] lg:text-[clamp(30px,3vw,52px)] lg:leading-[1.35]">
              Have Questions?
              <br />
              <span className={Y}>We’re Here To Help</span>
            </h2>

            <div className="relative flex w-full max-w-[485px] flex-col overflow-hidden rounded-[clamp(20px,2.4vw,35px)] bg-gradient-to-br from-[#16160a] to-black p-5 ring-[1.1px] ring-inset ring-[#FEED01]/80 sm:p-6 lg:p-[clamp(20px,1.9vw,32px)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#FEED01]/10 blur-[60px]"
              />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#F1F3F9] text-[20px] shadow-[inset_0_2px_3px_rgba(0,0,0,0.1)] sm:h-12 sm:w-12 xl:h-[52px] xl:w-[52px]">
                👋
              </span>
              <h4 className="relative mt-4 text-[clamp(18px,5vw,20px)] font-semibold leading-[1.4] xl:text-[clamp(18px,1.25vw,21px)]">
                Still have questions?
              </h4>
              <p className="relative mt-2 text-[14px] leading-[1.65] text-white/80 sm:text-[15px]">
                Have questions about our services or process? We're always happy to guide you.
              </p>
              <a
                href="#about-contact"
                className={`group relative mt-6 flex min-h-[48px] items-center justify-between no-underline sm:mt-7 lg:mt-[clamp(22px,2.6vw,42px)] ${FOCUS}`}
              >
                <span className="text-[15px] font-semibold transition-colors group-hover:text-[#FEED01]">
                  Contact Us
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#FEED01] text-black transition-transform duration-300 will-change-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 xl:h-[46px] xl:w-[46px]">
                  <svg
                    viewBox="0 0 18 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-[18px] w-[18px]"
                  >
                    <path d="M5 13L13 5M6.5 5H13v6.5" />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          {/* Right: numbered accordion, text-only answers */}
          <div className="flex flex-col gap-2.5 sm:gap-3 xl:gap-[clamp(10px,0.9vw,16px)]">
            {FAQS.map(([q, a], i) => {
              const isOpen = open === i;
              const panelId = `about-faq-panel-${i}`;
              const buttonId = `about-faq-button-${i}`;
              return (
                <div
                  key={q}
                  className={`overflow-hidden rounded-[clamp(16px,1.5vw,22px)] text-black transition-[background-color,box-shadow] duration-300 ${
                    isOpen
                      ? 'bg-white shadow-[0_12px_40px_rgba(254,237,1,0.08)]'
                      : 'bg-white/95 hover:bg-white'
                  }`}
                >
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className={`flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-4 py-4 text-left sm:gap-5 sm:px-6 sm:py-5 lg:px-[clamp(20px,2.4vw,42px)] lg:py-[clamp(18px,1.9vw,30px)] ${FOCUS} focus-visible:-outline-offset-4`}
                    >
                      <span className="flex min-w-0 items-baseline gap-3 text-[clamp(15px,4.2vw,17px)] font-medium leading-[1.45] sm:text-[clamp(15px,2.1vw,18px)] lg:text-[clamp(15px,1.3vw,21px)]">
                        <span aria-hidden="true" className="shrink-0 text-[0.85em] font-semibold tabular-nums text-black">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{q}</span>
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-[#FEED01] transition-transform duration-300 sm:h-10 sm:w-10 xl:h-[42px] xl:w-[42px] ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      >
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          aria-hidden="true"
                          className="h-[45%] w-[45%]"
                        >
                          {isOpen ? <path d="M4 10h12" /> : <path d="M10 4v12M4 10h12" />}
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p
                        className={`m-0 px-4 pb-5 text-[14.5px] leading-[1.7] text-[#555] transition-opacity duration-300 sm:px-6 sm:pb-6 sm:text-[15px] lg:px-[clamp(20px,2.4vw,42px)] lg:pb-[clamp(22px,2.4vw,40px)] lg:text-[clamp(14px,1.05vw,17px)] ${
                          isOpen ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        {a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}