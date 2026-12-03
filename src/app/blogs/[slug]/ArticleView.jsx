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
  <Svg size={24} color="#FEED01"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></Svg>
);
const CheckIcon = () => (
  <Svg size={34} color="#FEED01" sw={1.8}><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.7 2.7L16 9.5" /></Svg>
);
const Plus = () => <Svg size={20} color="#FEED01"><path d="M12 5v14M5 12h14" /></Svg>;
const Minus = () => <Svg size={20} color="#FEED01"><path d="M5 12h14" /></Svg>;

/* ---------- shared classes ---------- */
const WRAP = "mx-auto max-w-[1728px] px-20 max-[1100px]:px-8 max-[640px]:px-4";
const Y = "text-[#FEED01]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#FEED01]";
const BODY = "text-[clamp(18px,1.27vw,22px)] font-light leading-[1.82] text-[#9CA3AF]";

/* ---------- article blocks ---------- */
function Block({ block }) {
  switch (block.type) {
    case "point":
      return (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-[18px]">
            <span className="shrink-0"><CheckIcon /></span>
            <h3 className="text-[clamp(21px,1.62vw,28px)] font-medium leading-[1.5]">{block.title}</h3>
          </div>
          <p className={BODY}>{block.text}</p>
        </div>
      );
    case "quote":
      return (
        <blockquote className="rounded-r-[17px] border-l-[6px] border-[#FEED01] bg-[#FFFDDD] p-[clamp(20px,2vw,35px)] text-[clamp(18px,1.4vw,24px)] font-medium leading-[1.9] text-black">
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
    <div className="rounded-[20.91px] bg-white outline outline-[1.31px] -outline-offset-[1.31px] outline-[#EBEBEB]/60">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        id={`${id}-btn`}
        className={`flex w-full cursor-pointer items-center justify-between gap-6 rounded-[20.91px] px-[36px] py-[26px] text-left max-[640px]:px-5 ${FOCUS}`}
      >
        <span className="text-[clamp(18px,1.27vw,22px)] font-medium capitalize leading-[1.5] text-black">{faq.q}</span>
        <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-black">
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
          <div className="flex items-center gap-[31px] px-[36px] pb-[36px] pt-[10px] max-[900px]:flex-col max-[900px]:items-start max-[640px]:px-5">
            {faq.image && (
              <div className="relative h-[196px] w-[340px] shrink-0 overflow-hidden rounded-[20px] max-[900px]:w-full">
                <Image className="object-cover" src={faq.image} alt="" fill sizes="340px" />
              </div>
            )}
            <p className="text-[19px] leading-[1.68] text-[#404040]">{faq.a}</p>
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
      className={`${outfit.variable} ${rethink.variable} ${jakarta.variable} overflow-x-hidden bg-black pb-[clamp(60px,6vw,100px)] font-[family-name:var(--f-outfit)] text-white`}
    >
      {/* HERO + COVER CARD */}
      <section className="relative">
        <div className="absolute inset-x-0 top-0 h-[60.4vw] min-h-[560px] overflow-hidden">
          <Image className="object-cover opacity-[.35]" src={article.heroImage} alt="" fill priority sizes="100vw" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.2),#000_95%)]" />
        </div>

        <div className={`${WRAP} relative pt-[clamp(130px,9.8vw,170px)]`}>
          <Link href="/blogs" className={`mb-6 inline-flex items-center gap-2 text-[16px] text-[#B3B3B3] no-underline hover:text-white ${FOCUS}`}>
            <span className="rotate-180"><Arrow size={16} color="currentColor" /></span>
            Back to all articles
          </Link>

          <div>
            <span className="inline-flex items-center gap-[10.8px] rounded-full bg-white/[.04] px-[16.2px] py-[5.4px] text-[18px] font-semibold uppercase leading-4 tracking-[.6px] outline outline-[1.35px] -outline-offset-[1.35px] outline-white/10 max-[640px]:text-[13px]">
              <i className="h-2 w-2 rounded-full bg-[#FFE600]" />
              {article.badge}
            </span>
          </div>

          <h1 className="mt-6 max-w-[972px] font-[family-name:var(--f-rethink)] text-[clamp(34px,4.05vw,70px)] font-normal leading-[1.29]">
            {article.title} <b className={`font-bold ${Y}`}>{article.accent}</b>
          </h1>

          {/* cover card */}
          <article className="relative mt-[clamp(40px,4vw,70px)] overflow-hidden rounded-[24px] bg-[#101016] p-[65px] outline outline-1 -outline-offset-1 outline-[#262633] max-[1100px]:p-8 max-[640px]:p-4">
            <div className="pointer-events-none absolute -right-[60px] -top-[170px] h-[514px] w-[514px] rounded-full bg-[#FFE600]/10 blur-[103px]" />
            <div className="pointer-events-none absolute -bottom-[100px] -left-[127px] h-[514px] w-[514px] rounded-full bg-[#3B82F6]/5 blur-[103px]" />

            <div className="relative flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-[22px]">
                <span className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#FFE600] text-[22px] font-semibold text-black">
                  {article.author.initials}
                </span>
                <span className="text-[clamp(17px,1.27vw,22px)] font-semibold">{article.author.name}</span>
              </div>

              <div className="flex items-center gap-[11.6px]">
                <button
                  type="button"
                  onClick={() => setSaved((s) => !s)}
                  aria-pressed={saved}
                  className={`flex cursor-pointer items-center gap-2 rounded-[11.64px] bg-black px-[17.46px] py-[8.73px] text-[16px] text-white ${FOCUS}`}
                >
                  <BookmarkIcon filled={saved} />
                  {saved ? "Saved" : "Bookmark"}
                </button>
                <button
                  type="button"
                  onClick={onShare}
                  className={`flex cursor-pointer items-center gap-2 rounded-[11.64px] bg-black px-[17.46px] py-[8.73px] text-[16px] text-white ${FOCUS}`}
                >
                  <ShareIcon />
                  Share
                </button>
              </div>
            </div>

            <div className="relative mt-[27px] aspect-[1438/810] overflow-hidden rounded-[18px]">
              <Image className="object-cover" src={article.coverImage} alt={`${article.title} ${article.accent}`} fill priority sizes="(max-width: 1728px) 90vw, 1438px" />
            </div>

            <div className="relative mt-[22px] flex flex-wrap items-center justify-between gap-3 text-[clamp(16px,1.16vw,20px)] text-[#A2A2A2]">
              <p>{article.summary}</p>
              <p>{article.meta}</p>
            </div>
          </article>
        </div>
      </section>

      {/* ARTICLE BODY */}
      <section className={`${WRAP} mt-[clamp(40px,3.5vw,60px)] border-t-[1.32px] border-[#272726] pt-[clamp(40px,3.5vw,60px)]`}>
        <div className="grid grid-cols-[484px_minmax(0,1fr)] items-start gap-[clamp(40px,3.2vw,54px)] max-[1200px]:grid-cols-[320px_minmax(0,1fr)] max-[1000px]:grid-cols-1">
          {/* Quick navigation */}
          <aside
            aria-label="Quick navigation"
            className="sticky top-[110px] flex flex-col gap-3 rounded-[43px] bg-[#131517] px-9 py-11 outline outline-[1.79px] -outline-offset-[1.79px] outline-white/[.04] shadow-[0_45px_90px_-21px_rgba(0,0,0,.25)] max-[1000px]:static max-[640px]:px-5 max-[640px]:py-6"
          >
            <div className="flex items-center gap-3 border-b border-[#FEED01] pb-[23px]">
              <ListIcon />
              <span className="text-[18px] font-semibold uppercase leading-[28.82px] tracking-[1px]">Quick Navigation</span>
            </div>

            <nav className="flex flex-col gap-3">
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
                    className={`relative rounded-[21.5px] py-[22px] pl-7 pr-9 text-[clamp(17px,1.16vw,20px)] leading-[1.44] no-underline transition-colors ${FOCUS} ${
                      on
                        ? "bg-[#1B1E22] font-medium text-[#FEED01] shadow-[0_0_36px_rgba(0,0,0,.5)] outline outline-[1.79px] -outline-offset-[1.79px] outline-[#3E454E]/80"
                        : "font-normal text-white hover:text-[#FEED01]"
                    }`}
                  >
                    {on && <span className="absolute left-[19px] top-1/2 h-9 w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FEED01]" />}
                    {s.title} {s.accent}
                  </a>
                );
              })}
            </nav>
          </aside>

          {/* Content */}
          <div className="flex flex-col gap-[40px]">
            <div className="flex flex-col gap-4 rounded-[23px] bg-[#FFFDDC]/10 px-[clamp(20px,2.3vw,40px)] py-[clamp(24px,2.2vw,38px)] text-[clamp(18px,1.27vw,22px)] leading-[1.82] outline outline-[1.44px] -outline-offset-[1.44px] outline-[#FEED01]">
              {introParas.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>

            {article.sections.map((s) => (
              <section key={s.id} id={s.id} className="flex scroll-mt-[110px] flex-col gap-[22px] pt-[23px]">
                <h2 className="font-[family-name:var(--f-rethink)] text-[clamp(26px,2.08vw,36px)] font-semibold leading-[1.46]">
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
        <section className={`${WRAP} mt-[clamp(50px,4vw,70px)] border-t-[1.32px] border-[#272726] pt-[clamp(40px,3.5vw,61px)]`}>
          <div className="grid grid-cols-[484px_minmax(0,1fr)] items-start gap-[clamp(40px,3.2vw,54px)] max-[1200px]:grid-cols-[320px_minmax(0,1fr)] max-[1000px]:grid-cols-1">
            <div className="flex flex-col gap-[clamp(40px,4vw,70px)]">
              <h2 className="font-[family-name:var(--f-rethink)] text-[clamp(32px,3vw,52px)] font-bold leading-[1.46]">
                Have Questions?
                <br />
                We’re Here To Help
              </h2>

              <div className="flex max-w-[484px] flex-col gap-3 rounded-[35px] bg-black px-[35px] pb-[35px] pt-[23px] shadow-[0_4px_4px_rgba(0,0,0,.25)] outline outline-[1.09px] -outline-offset-[1.09px] outline-[#FEED01]">
                <span className="flex h-[57px] w-[57px] items-center justify-center rounded-full bg-[#F1F3F9] text-[26px] shadow-[inset_0_4px_4px_rgba(0,0,0,.1)]" aria-hidden="true">
                  👋
                </span>
                <h3 className="pt-3 text-[21.8px] font-semibold leading-[30px]">Still have questions?</h3>
                <p className="text-[15.3px] leading-[1.62]">
                  Whether it’s about branding, web design or your next project, we’re happy to help.
                </p>
                <Link href="/contact" className={`mt-6 flex items-center justify-between no-underline ${FOCUS}`}>
                  <span className="text-[15.3px] font-semibold">Contact Us</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FEED01] shadow-[0_4px_6px_-1px_rgba(0,0,0,.1)]">
                    <Arrow size={18} />
                  </span>
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-4">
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