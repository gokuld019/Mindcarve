"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Outfit, Rethink_Sans, Plus_Jakarta_Sans } from "next/font/google";

const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--f-outfit" });
const rethink = Rethink_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--f-rethink" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "700", "800"], variable: "--f-jakarta" });

/* ---------- icons ---------- */
const Svg = ({ size, color = "currentColor", sw = 2, fill = "none", children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const Arrow = ({ size = 22, color = "#000" }) => (
  <Svg size={size} color={color}><path d="M5 12h14m0 0l-6-6m6 6l-6 6" /></Svg>
);
const BookmarkIcon = ({ size = 20, filled = false }) => (
  <Svg size={size} color="#FEED01" sw={1.8} fill={filled ? "#FEED01" : "none"}><path d="M6 3h12v18l-6-4-6 4z" /></Svg>
);
const ShareIcon = () => (
  <Svg size={18} color="#FEED01" sw={1.8}>
    <circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" />
    <path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6" />
  </Svg>
);
const ListIcon = () => (
  <Svg size={22} color="#FEED01"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></Svg>
);
const CheckIcon = () => (
  <Svg size={34} color="#FEED01" sw={1.8}><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.7 2.7L16 9.5" /></Svg>
);
const Plus = () => <Svg size={20} color="#FEED01"><path d="M12 5v14M5 12h14" /></Svg>;
const Minus = () => <Svg size={20} color="#FEED01"><path d="M5 12h14" /></Svg>;

/* ============================================================
   Responsive system (mobile-first Tailwind, fluid clamp() sizes)
   ------------------------------------------------------------
   Phones     < 640     : 16:10 cover, quick-nav = swipeable chips, 1 column
   Tablets    640-1023  : 16:9 cover, quick-nav chips, FAQ image beside text
   Laptops    1024-1439 : quick-nav sidebar 300 -> 360px, 16:9 cover
   Desktops   1440+     : 484px sidebar, max content 1760px
   (clamp() uses `_` for spaces so Tailwind v3 and v4 both parse it)
   ============================================================ */
const WRAP = "mx-auto w-full max-w-[1760px] px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-16 min-[1700px]:px-20";
const Y = "text-[#FEED01]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#FEED01]";
const BODY = "text-[clamp(16px,15px_+_.45vw,22px)] font-light leading-[1.78] text-[#9CA3AF] [text-wrap:pretty]";
const TWO_COL = "grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[360px_minmax(0,1fr)] min-[1440px]:grid-cols-[484px_minmax(0,1fr)] min-[1440px]:gap-[54px]";

/* ---------- article blocks ---------- */
function Block({ block }) {
  switch (block.type) {
    case "point":
      return (
        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="flex items-center gap-3 sm:gap-[18px]">
            <span className="shrink-0 [&_svg]:h-7 [&_svg]:w-7 sm:[&_svg]:h-[34px] sm:[&_svg]:w-[34px]"><CheckIcon /></span>
            <h3 className="text-[clamp(19px,17px_+_.7vw,28px)] font-medium leading-[1.4]">{block.title}</h3>
          </div>
          <p className={BODY}>{block.text}</p>
        </div>
      );
    case "quote":
      return (
        <blockquote className="rounded-r-[14px] border-l-[5px] bg-[#FFFDDD] p-5 text-[clamp(16px,15px_+_.5vw,24px)] font-medium leading-[1.8] text-black [text-wrap:pretty] border-[#FEED01] sm:rounded-r-[17px] sm:border-l-[6px] sm:p-[clamp(20px,2vw,35px)]">
          {block.text}
        </blockquote>
      );
    case "brand":
      return (
        <p className={BODY}>
          <span className={`font-medium ${Y}`}>{block.name}</span> {block.text}
        </p>
      );
    default:
      return <p className={BODY}>{block.text}</p>;
  }
}

/* ---------- FAQ ---------- */
function Faq({ faq, open, onToggle, id }) {
  return (
    <div className="rounded-[clamp(16px,1.5vw,21px)] bg-white outline outline-1 -outline-offset-1 outline-[#EBEBEB]/60 transition-shadow duration-300 hover:shadow-[0_10px_30px_-12px_rgba(254,237,1,.25)]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        id={`${id}-btn`}
        className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-[clamp(16px,1.5vw,21px)] px-4 py-4 text-left sm:gap-6 sm:px-6 sm:py-5 lg:px-9 lg:py-[26px] ${FOCUS}`}
      >
        <span className="min-w-0 text-[clamp(16px,15px_+_.4vw,22px)] font-medium capitalize leading-[1.45] text-black">{faq.q}</span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black sm:h-[42px] sm:w-[42px]">
          {open ? <Minus /> : <Plus />}
        </span>
      </button>

      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col items-start gap-4 px-4 pb-5 pt-1 sm:px-6 sm:pb-6 md:flex-row md:items-center md:gap-[clamp(20px,2vw,31px)] lg:px-9 lg:pb-9 lg:pt-[10px]">
            {faq.image && (
              <div className="relative aspect-[340/196] w-full shrink-0 overflow-hidden rounded-[14px] sm:rounded-[20px] md:w-[clamp(220px,28vw,340px)]">
                <Image className="object-cover" src={faq.image} alt="" fill sizes="(max-width: 768px) 100vw, 340px" />
              </div>
            )}
            <p className="text-[clamp(15px,14px_+_.3vw,19px)] leading-[1.68] text-[#404040] [text-wrap:pretty]">{faq.a}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- page ---------- */
export default function ArticleView({ slug, article }) {
  const [saved, setSaved] = useState(false);
  const [active, setActive] = useState(article.sections[0]?.id);
  const [openFaq, setOpenFaq] = useState(2);

  const introParas = Array.isArray(article.intro) ? article.intro : [article.intro];
  const faqs = article.faqs ?? [];

  useEffect(() => {
    const els = article.sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [article.sections]);

  const goToSection = (id) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onShare = async () => {
    const url = `${window.location.origin}/blogs/${slug}`;
    try {
      if (navigator.share) await navigator.share({ title: `${article.title} ${article.accent}`, url });
      else await navigator.clipboard.writeText(url);
    } catch {
      /* user cancelled */
    }
  };

  return (
    <main
      className={`${outfit.variable} ${rethink.variable} ${jakarta.variable} overflow-x-hidden bg-black pb-[clamp(56px,6vw,100px)] font-[family-name:var(--f-outfit)] text-white antialiased [-webkit-text-size-adjust:100%]`}
    >
      {/* HERO + COVER CARD */}
      <section className="relative">
        <div className="absolute inset-x-0 top-0 h-[clamp(480px,60.4vw,1100px)] overflow-hidden">
          <Image className="object-cover opacity-[.35]" src={article.heroImage} alt="" fill priority sizes="100vw" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.2),#000_95%)]" />
        </div>

        <div className={`${WRAP} relative pt-[clamp(108px,9.8vw,170px)]`}>
          <Link href="/blogs" className={`mb-5 inline-flex items-center gap-2 rounded-full py-1 text-[15px] text-[#B3B3B3] no-underline transition-colors hover:text-white sm:mb-6 sm:text-[16px] ${FOCUS}`}>
            <span className="rotate-180"><Arrow size={16} color="currentColor" /></span>
            Back to all articles
          </Link>

          <div>
            <span className="inline-flex items-center gap-[10px] rounded-full bg-white/[.04] px-4 py-[5px] text-[clamp(12px,11px_+_.3vw,16px)] font-semibold uppercase leading-[1.5] tracking-[.06em] outline outline-1 -outline-offset-1 outline-white/10 backdrop-blur">
              <i className="h-2 w-2 rounded-full bg-[#FFE600]" />
              {article.badge}
            </span>
          </div>

          <h1 className="mt-5 max-w-[972px] font-[family-name:var(--f-rethink)] text-[clamp(2rem,1.1rem_+_3.2vw,4.4rem)] font-normal leading-[1.18] tracking-[-0.02em] [text-wrap:balance] sm:mt-6">
            {article.title} <b className={`font-bold ${Y}`}>{article.accent}</b>
          </h1>

          {/* cover card */}
          <article className="relative mt-[clamp(32px,4vw,70px)] overflow-hidden rounded-[clamp(18px,2vw,24px)] bg-[#101016] p-3 outline outline-1 -outline-offset-1 outline-[#262633] sm:p-5 md:p-8 lg:p-[clamp(32px,3.8vw,65px)]">
            <div className="pointer-events-none absolute -right-[60px] -top-[170px] h-[clamp(300px,36vw,514px)] w-[clamp(300px,36vw,514px)] rounded-full bg-[#FFE600]/10 blur-[103px]" />
            <div className="pointer-events-none absolute -bottom-[100px] -left-[127px] h-[clamp(300px,36vw,514px)] w-[clamp(300px,36vw,514px)] rounded-full bg-[#3B82F6]/5 blur-[103px]" />

            <div className="relative flex flex-wrap items-center justify-between gap-3 sm:gap-4">
              <div className="flex min-w-0 items-center gap-3 sm:gap-[22px]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFE600] text-[17px] font-semibold text-black sm:h-[60px] sm:w-[60px] sm:text-[22px]">
                  {article.author.initials}
                </span>
                <span className="truncate text-[clamp(16px,15px_+_.4vw,22px)] font-semibold">{article.author.name}</span>
              </div>

              <div className="flex items-center gap-2 sm:gap-[11.6px]">
                <button
                  type="button"
                  onClick={() => setSaved((s) => !s)}
                  aria-pressed={saved}
                  className={`flex h-10 cursor-pointer items-center gap-2 rounded-[11.64px] bg-black px-3 text-[14px] text-white transition-colors hover:bg-[#1a1a1a] sm:h-auto sm:px-[17.46px] sm:py-[8.73px] sm:text-[16px] ${FOCUS}`}
                >
                  <BookmarkIcon filled={saved} />
                  {saved ? "Saved" : "Bookmark"}
                </button>
                <button
                  type="button"
                  onClick={onShare}
                  className={`flex h-10 cursor-pointer items-center gap-2 rounded-[11.64px] bg-black px-3 text-[14px] text-white transition-colors hover:bg-[#1a1a1a] sm:h-auto sm:px-[17.46px] sm:py-[8.73px] sm:text-[16px] ${FOCUS}`}
                >
                  <ShareIcon />
                  Share
                </button>
              </div>
            </div>

            {/* cover image: 16:10 phone, 1438:810 (16:9) tablet and up */}
            <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-[12px] sm:mt-[27px] sm:aspect-[1438/810] sm:rounded-[18px]">
              <Image className="object-cover" src={article.coverImage} alt={`${article.title} ${article.accent}`} fill priority sizes="(max-width: 1760px) 92vw, 1438px" />
            </div>

            <div className="relative mt-4 flex flex-col gap-1 text-[clamp(14px,13px_+_.35vw,20px)] text-[#A2A2A2] sm:mt-[22px] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
              <p>{article.summary}</p>
              <p>{article.meta}</p>
            </div>
          </article>
        </div>
      </section>

      {/* ARTICLE BODY */}
      <section className={`${WRAP} mt-[clamp(36px,3.5vw,60px)] border-t border-[#272726] pt-[clamp(32px,3.5vw,60px)]`}>
        <div className={TWO_COL}>
          {/* Quick navigation: swipeable chips on phone/tablet, sticky sidebar on laptop+ */}
          <aside
            aria-label="Quick navigation"
            className="flex min-w-0 flex-col gap-3 rounded-[clamp(20px,3vw,43px)] bg-[#131517] p-4 outline outline-1 -outline-offset-1 outline-white/[.06] shadow-[0_45px_90px_-21px_rgba(0,0,0,.25)] sm:p-5 lg:sticky lg:top-[110px] lg:px-7 lg:py-9 min-[1440px]:px-9 min-[1440px]:py-11"
          >
            <div className="flex items-center gap-3 border-b border-[#FEED01] pb-3 lg:pb-[23px]">
              <ListIcon />
              <span className="text-[14px] font-semibold uppercase leading-[1.5] tracking-[.08em] sm:text-[16px] min-[1440px]:text-[18px]">Quick Navigation</span>
            </div>

            <nav className="-mx-4 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-5 sm:scroll-px-5 sm:px-5 lg:mx-0 lg:flex-col lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0">
              {article.sections.map((s) => {
                const on = active === s.id;
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      goToSection(s.id);
                    }}
                    aria-current={on ? "true" : undefined}
                    className={`relative shrink-0 snap-start whitespace-nowrap rounded-full px-4 py-[10px] text-[14px] leading-[1.4] no-underline transition-colors sm:text-[15px] lg:whitespace-normal lg:rounded-[21.5px] lg:py-[clamp(16px,1.5vw,22px)] lg:pl-7 lg:pr-6 lg:text-[clamp(16px,1.1vw,20px)] lg:leading-[1.44] ${FOCUS} ${
                      on
                        ? "bg-[#FEED01] font-medium text-black lg:bg-[#1B1E22] lg:text-[#FEED01] lg:shadow-[0_0_36px_rgba(0,0,0,.5)] lg:outline lg:outline-[1.5px] lg:-outline-offset-[1.5px] lg:outline-[#3E454E]/80"
                        : "bg-white/[.06] font-normal text-white hover:text-[#FEED01] lg:bg-transparent"
                    }`}
                  >
                    {on && <span className="absolute left-[19px] top-1/2 hidden h-9 w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FEED01] lg:block" />}
                    {s.title} {s.accent}
                  </a>
                );
              })}
            </nav>
          </aside>

          {/* Content */}
          <div className="flex min-w-0 flex-col gap-8 sm:gap-10">
            <div className="flex flex-col gap-4 rounded-[clamp(16px,1.6vw,23px)] bg-[#FFFDDC]/10 px-5 py-6 text-[clamp(16px,15px_+_.45vw,22px)] leading-[1.75] outline outline-1 -outline-offset-1 outline-[#FEED01] sm:px-[clamp(20px,2.3vw,40px)] sm:py-[clamp(24px,2.2vw,38px)] [&>p]:[text-wrap:pretty]">
              {introParas.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>

            {article.sections.map((s) => (
              <section key={s.id} id={s.id} className="flex scroll-mt-[110px] flex-col gap-5 pt-3 sm:gap-[22px] sm:pt-[23px]">
                <h2 className="font-[family-name:var(--f-rethink)] text-[clamp(1.5rem,1.2rem_+_1.2vw,2.25rem)] font-semibold leading-[1.3] tracking-[-0.01em] [text-wrap:balance]">
                  {s.title} <span className={Y}>{s.accent}</span>
                </h2>
                {s.blocks.map((b, i) => (
                  <Block key={i} block={b} />
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ (only when the article has FAQs) */}
      {faqs.length > 0 && (
        <section className={`${WRAP} mt-[clamp(48px,4vw,70px)] border-t border-[#272726] pt-[clamp(36px,3.5vw,61px)]`}>
          <div className={TWO_COL}>
            <div className="flex min-w-0 flex-col gap-8 sm:gap-10 lg:gap-[clamp(40px,4vw,70px)]">
              <h2 className="font-[family-name:var(--f-rethink)] text-[clamp(1.9rem,1.2rem_+_2.4vw,3.25rem)] font-bold leading-[1.2] tracking-[-0.02em]">
                Have Questions?
                <br />
                We’re Here To Help
              </h2>

              <div className="flex w-full max-w-[484px] flex-col gap-3 rounded-[clamp(22px,2.4vw,35px)] bg-black p-5 pt-6 shadow-[0_4px_4px_rgba(0,0,0,.25)] outline outline-1 -outline-offset-1 outline-[#FEED01] sm:p-[clamp(22px,2.4vw,35px)]">
                <span className="flex h-[57px] w-[57px] items-center justify-center rounded-full bg-[#F1F3F9] text-[26px] shadow-[inset_0_4px_4px_rgba(0,0,0,.1)]" aria-hidden="true">
                  👋
                </span>
                <h3 className="pt-3 text-[clamp(19px,18px_+_.3vw,22px)] font-semibold leading-[1.4]">Still have questions?</h3>
                <p className="text-[15px] leading-[1.62] sm:text-[15.5px]">
                  Whether it’s about branding, web design or your next project, we’re happy to help.
                </p>
                <Link href="/contact" className={`group mt-5 flex items-center justify-between no-underline sm:mt-6 ${FOCUS}`}>
                  <span className="text-[15.3px] font-semibold">Contact Us</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FEED01] shadow-[0_4px_6px_-1px_rgba(0,0,0,.1)] transition-transform duration-300 group-hover:rotate-[-45deg]">
                    <Arrow size={18} />
                  </span>
                </Link>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-3 sm:gap-4">
              {faqs.map((f, i) => (
                <Faq key={f.q} id={`faq-${i}`} faq={f} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}