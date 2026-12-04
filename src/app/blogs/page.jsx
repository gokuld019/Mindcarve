"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Outfit, Rethink_Sans, Plus_Jakarta_Sans } from "next/font/google";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-outfit" });
const rethink = Rethink_Sans({ subsets: ["latin"], weight: ["400", "700"], variable: "--f-rethink" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "700", "800"], variable: "--f-jakarta" });

const PER_PAGE = 6;

const FILTERS = ["Brand Strategy", "Conversion & UX", "Performance Marketing", "Web Design", "Content Strategy"];

const FEATURED = {
  slug: "brand-not-representing-business",
  badge: "★ Featured Long-Form Read",
  before: "When Your Brand Does Not Represent the Quality of Your",
  highlight: "Business ?",
  read: "12 min read",
  published: "Published January 2026",
  image: "https://placehold.co/1568x720",
};

const POSTS = [
  {
    slug: "brand-not-representing-business",
    label: "Brand Evolution",
    date: "June 9, 2026",
    read: "4 min read",
    title: "When Your Brand Does Not Represent the Quality of Your Business ?",
    text: "Discover how evolving your brand identity, visual consistency and messaging can align your brand with your business growth and market position.",
    categories: ["Brand Strategy"],
    image: "https://placehold.co/430x242",
  },
  {
    slug: "website-drives-customers-away",
    label: "User Experience",
    date: "June 9, 2026",
    read: "5 min read",
    title: "A Website Can Look Great but Still Drive Customers Away",
    text: "Discover how poor navigation, unclear messaging and weak user experience can drive visitors away, even from visually attractive websites, and learn how to create a website that keeps users engaged.",
    categories: ["Conversion & UX", "Web Design"],
    image: "https://placehold.co/453x255",
  },
  {
    slug: "traffic-but-no-enquiries",
    label: "Lead Conversion",
    date: "June 9, 2026",
    read: "4 min read",
    title: "Your Website Gets Traffic, But Where Are the Enquiries?",
    text: "Discover why website visitors aren't converting into enquiries and how better design, user experience and clear calls to action can turn traffic into valuable business leads.",
    categories: ["Conversion & UX", "Web Design"],
    image: "https://placehold.co/430x242",
  },
  {
    slug: "customers-can-find-you",
    label: "Digital Visibility",
    date: "June 9, 2026",
    read: "5 min read",
    title: "Your Customers Are Looking for You. Can They Find You?",
    text: "Discover why having a website isn't enough and how search visibility, relevant content and brand discoverability help the right customers find your business when they are searching.",
    categories: ["Performance Marketing"],
    image: "https://placehold.co/454x255",
  },
  {
    slug: "marketing-activity-business-success",
    label: "Strategic Marketing",
    date: "May 28, 2026",
    read: "6 min read",
    title: "When Marketing Activity Doesn't Translate Into Business Success",
    text: "Understand why marketing activity doesn't always deliver business results and how strategic planning, clear objectives and meaningful performance metrics can turn marketing efforts into measurable business growth.",
    categories: ["Performance Marketing"],
    image: "https://placehold.co/458x258",
  },
  {
    slug: "good-looking-content-not-enough",
    label: "Content Strategy",
    date: "June 9, 2026",
    read: "5 min read",
    title: "Good-Looking Content Isn't Enough to Make People Remember Your Brand",
    text: "Discover how strategic storytelling, consistent brand identity and meaningful content help businesses move beyond likes and views to build lasting brand recognition and audience connections.",
    categories: ["Content Strategy"],
    image: "https://placehold.co/453x255",
  },
];

/* ---------- icons ---------- */
const Svg = ({ size, color = "currentColor", sw = 2, children, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const Arrow = ({ size = 24, color = "#000", sw = 2 }) => (
  <Svg size={size} color={color} sw={sw}><path d="M5 12h14m0 0l-6-6m6 6l-6 6" /></Svg>
);
const Chevron = ({ dir = "right", size = 22, color = "#fff" }) => (
  <Svg size={size} color={color} sw={2}><path d={dir === "right" ? "M9 6l6 6-6 6" : "M15 6l-6 6 6 6"} /></Svg>
);
const SearchIcon = () => (
  <Svg size={21} color="#94A3B8" sw={1.8}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.5-4.5" /></Svg>
);
const BookmarkIcon = ({ size = 18, filled = false }) => (
  <Svg size={size} color="#FEED01" sw={1.8} fill={filled ? "#FEED01" : "none"}><path d="M6 3h12v18l-6-4-6 4z" /></Svg>
);
const ShareIcon = () => (
  <Svg size={18} color="#FEED01" sw={1.8}>
    <circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" />
    <path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6" />
  </Svg>
);

function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, 2, 3, total, current - 1, current, current + 1]);
  const pages = [...set].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  pages.forEach((p, i) => {
    if (i && p - pages[i - 1] > 1) out.push("gap" + p);
    out.push(p);
  });
  return out;
}

/* ---------- About Us button (exact copy of "Discover Our Story") ----------
   yellow + circle: rotates 90deg and fades yellow -> white on hover
   white pill: fades white -> yellow on hover */
function AboutBtn({ href, as: Tag = "a", className = "", children }) {
  return (
    <Tag
      href={href}
      className={`group inline-flex items-center no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEED01] ${className}`}
    >
      <span className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-full bg-[#FEED01] transition-[transform,translate,scale,rotate,background-color] duration-300 will-change-transform group-hover:rotate-90 group-hover:bg-white xl:h-[46px] xl:w-[46px]">
        <svg viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" aria-hidden="true" className="h-[18px] w-[18px]">
          <path d="M12 4v16M4 12h16" />
        </svg>
      </span>
      <span className="inline-flex h-[44px] items-center whitespace-nowrap rounded-full bg-white px-5 text-[14px] font-medium text-black transition-colors duration-300 group-hover:bg-[#FEED01] sm:text-[15px] xl:h-[46px] xl:px-6 xl:text-[16px]">
        {children}
      </span>
    </Tag>
  );
}

/* ---------- shared Tailwind class strings ---------- */
const WRAP = "mx-auto max-w-[1728px] px-20 max-[1100px]:px-8 max-[640px]:px-4";
const Y = "text-[#FEED01]";
const OUT = "outline outline-[1.29px] -outline-offset-[1.29px] outline-[#23232F]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#FEED01]";

export default function BlogPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(null);
  const [page, setPage] = useState(1);
  const [saved, setSaved] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSTS.filter((p) => {
      if (filter && !p.categories.includes(filter)) return false;
      if (!q) return true;
      return `${p.title} ${p.text} ${p.label}`.toLowerCase().includes(q);
    });
  }, [query, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const from = filtered.length ? (page - 1) * PER_PAGE + 1 : 0;
  const to = Math.min(page * PER_PAGE, filtered.length);

  const applyFilter = (f) => {
    setFilter(f);
    setPage(1);
  };

  const goTo = (p) => {
    setPage(p);
    document.getElementById("articles")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onShare = async () => {
    const url = `${window.location.origin}/blogs/${FEATURED.slug}`;
    try {
      if (navigator.share) await navigator.share({ title: "Mind Carve", url });
      else await navigator.clipboard.writeText(url);
    } catch {
      /* user cancelled */
    }
  };

  return (
    <main
      className={`${outfit.variable} ${rethink.variable} ${jakarta.variable} overflow-x-hidden bg-black pb-[clamp(60px,6vw,100px)] font-[family-name:var(--f-outfit)] text-white`}
    >
      {/* HERO + FEATURED */}
      <section className="relative">
        <div className="absolute inset-x-0 top-0 h-[60.4vw] min-h-[560px] overflow-hidden">
          <Image className="object-cover opacity-[.35]" src="https://placehold.co/1872x1070" alt="" fill priority sizes="100vw" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.2),#000_95%)]" />
        </div>

        <div className={`${WRAP} relative pt-[clamp(150px,13.4vw,232px)] max-[640px]:pt-32`}>
          <span className="inline-flex items-center gap-[10.8px] rounded-full bg-white/[.04] px-[16.2px] py-[5.4px] text-[18px] font-semibold uppercase leading-4 tracking-[.6px] outline outline-[1.35px] -outline-offset-[1.35px] outline-white/10 max-[640px]:text-[13px]">
            <i className="h-2 w-2 rounded-full bg-[#FFE600]" />
            Branding · Design · Digital Insights
          </span>

          <h1 className="mt-[14px] font-[family-name:var(--f-rethink)] text-[clamp(40px,4.4vw,76px)] font-bold leading-[1.3]">
            Shaping Tomorrow’s <span className={Y}>Brands</span>
          </h1>

          <p className="mt-4 max-w-[672px] text-[clamp(17px,1.27vw,22px)] leading-[1.5] text-[#B3B3B3]">
            Explore expert insights, creative strategies, and the latest digital trends to help your business build stronger brands and grow online.
          </p>

          <AboutBtn href="#articles" className="mt-[27px]">
            Discover More
          </AboutBtn>

          {/* Featured article */}
          <article className="relative mt-[clamp(60px,7.2vw,125px)] flex min-h-[720px] flex-col justify-between overflow-hidden rounded-[18px] p-[52px] max-[1100px]:min-h-[620px] max-[1100px]:p-8 max-[640px]:min-h-[560px] max-[640px]:p-5">
            <Image className="object-cover" src={FEATURED.image} alt="" fill sizes="(max-width: 1728px) 100vw, 1568px" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.8)_0%,rgba(0,0,0,.3)_59%,rgba(0,0,0,0)_100%)]" />

            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <span className="mt-2 rounded-full bg-white px-[12.62px] py-1 text-[13.5px] font-semibold uppercase leading-[16.83px] tracking-[.63px] text-black outline outline-1 -outline-offset-1 outline-[#FFE600]/30">
                {FEATURED.badge}
              </span>
              <div className="flex items-center gap-[11.22px]">
                <button
                  type="button"
                  onClick={() => setSaved((s) => !s)}
                  aria-pressed={saved}
                  className={`flex cursor-pointer items-center gap-2 rounded-[11.22px] bg-[#0D0D12] px-[16.83px] py-[8.42px] text-[16px] leading-[22.44px] text-white outline outline-[1.4px] -outline-offset-[1.4px] outline-[#23232F] ${FOCUS}`}
                >
                  <BookmarkIcon filled={saved} />
                  {saved ? "Saved" : "Bookmark"}
                </button>
                <button
                  type="button"
                  onClick={onShare}
                  className={`flex cursor-pointer items-center gap-2 rounded-[11.22px] bg-[#0D0D12] px-[16.83px] py-[8.42px] text-[16.83px] leading-[22.44px] text-white outline outline-[1.4px] -outline-offset-[1.4px] outline-[#23232F] ${FOCUS}`}
                >
                  <ShareIcon />
                  Share
                </button>
              </div>
            </div>

            <div className="relative">
              <h2 className="max-w-[727px] font-[family-name:var(--f-rethink)] text-[clamp(28px,2.66vw,46px)] font-normal leading-[1.13]">
                {FEATURED.before} <b className={`font-bold ${Y}`}>{FEATURED.highlight}</b>
              </h2>

              <div className="mt-[22px] flex flex-wrap items-center justify-between gap-6 border-t border-[#272726] pt-[22px]">
                <div className="flex flex-wrap items-center gap-x-[33px] gap-y-2 text-[clamp(16px,1.27vw,22px)]">
                  <span className={`flex items-center gap-[5px] text-[clamp(15px,1.13vw,19.58px)] font-medium ${Y}`}>
                    <BookmarkIcon size={14} />
                    Recommended Read
                  </span>
                  <span className="text-[20px] leading-none">•</span>
                  <span>{FEATURED.read}</span>
                  <span className="text-[20px] leading-none">•</span>
                  <span>{FEATURED.published}</span>
                </div>

                <AboutBtn as={Link} href={`/blogs/${FEATURED.slug}`}>
                  Read Full Article
                </AboutBtn>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ARTICLES */}
      <section id="articles" className={`${WRAP} scroll-mt-[120px]`}>
        <div className="mt-[clamp(56px,5.8vw,100px)] flex items-end justify-between gap-6 border-b-[1.29px] border-[#23232F] pb-[41px] max-[900px]:flex-col max-[900px]:items-start">
          <div className="flex flex-col gap-[10.32px]">
            <div className="text-[16.83px] font-bold uppercase leading-[20.63px] tracking-[1.55px] text-[#FFE600]">Blog and Articles</div>
            <h2 className="max-w-[736px] font-[family-name:var(--f-rethink)] text-[clamp(34px,3.58vw,61.89px)] font-normal leading-none max-[640px]:leading-[1.1]">
              Latest <span className="text-[#FFE600]">insights</span> and trends
            </h2>
          </div>

          <div className="relative w-[412.63px] max-[900px]:w-full">
            <span className="pointer-events-none absolute left-[20.63px] top-1/2 -translate-y-1/2"><SearchIcon /></span>
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search articles, topics..."
              aria-label="Search articles"
              className="w-full rounded-full bg-[#14141C] py-[14.18px] pl-[56.74px] pr-[20.63px] text-[18.05px] text-white outline outline-[1.29px] -outline-offset-[1.29px] outline-[#23232F] placeholder:text-white focus:outline-2 focus:-outline-offset-2 focus:outline-[#FEED01]"
            />
          </div>
        </div>

        {/* filter chips */}
        <div className="mt-[44px] flex flex-wrap items-center gap-[10.32px]">
          <button
            type="button"
            onClick={() => applyFilter(null)}
            className={`cursor-pointer rounded-full px-[25.79px] py-[12.89px] text-[18px] leading-[25.79px] ${FOCUS} ${
              filter === null
                ? "bg-[#FFE600] font-bold text-black shadow-[0_1.3px_2.6px_rgba(0,0,0,.05)]"
                : `bg-[#14141C] font-medium text-[#CBD5E1] ${OUT}`
            }`}
          >
            All Articles ({POSTS.length})
          </button>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => applyFilter(f)}
              className={`cursor-pointer rounded-full px-[25.79px] py-[12.89px] text-[18px] leading-[25.79px] ${FOCUS} ${
                filter === f
                  ? "bg-[#FFE600] font-bold text-black shadow-[0_1.3px_2.6px_rgba(0,0,0,.05)]"
                  : `bg-[#14141C] font-medium text-[#CBD5E1] ${OUT}`
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* grid */}
        <div className="mt-[44px] grid grid-cols-3 gap-x-[41px] gap-y-[17px] max-[1100px]:grid-cols-2 max-[1100px]:gap-y-6 max-[640px]:grid-cols-1">
          {visible.length === 0 && (
            <p className="col-span-full py-[60px] text-center text-[20px] text-[#94A3B8]">No articles match your search.</p>
          )}
          {visible.map((p) => (
            <article key={p.slug} className={`flex h-full flex-col justify-between overflow-hidden rounded-[20.63px] bg-[#0D0D12] ${OUT}`}>
              <div className="flex flex-col gap-[15.47px] px-[31px] pb-[62px] pt-[31px]">
                <div className={`relative h-[247.58px] overflow-hidden rounded-[15.47px] bg-[#14141C] ${OUT}`}>
                  <Image className="object-cover" src={p.image} alt={p.title} fill sizes="(max-width: 640px) 100vw, 430px" />
                  <div className="absolute inset-0 opacity-60 bg-[linear-gradient(162deg,rgba(255,230,0,.1)_0%,rgba(255,230,0,0)_50%,rgba(255,230,0,0)_100%)]" />
                  <span className="absolute bottom-[10px] left-[16.77px] flex items-center gap-2 text-[16px] font-medium leading-[21.28px] text-[#94A3B8]">
                    <i className="h-[10.32px] w-[10.32px] rounded-full bg-[#FFE600]" />
                    {p.label}
                  </span>
                </div>

                <div className="flex items-center gap-[10.32px] pt-[10px] text-[16px] font-medium leading-[20.63px] text-[#FEED01]">
                  <span>{p.date}</span>
                  <span className="font-[family-name:var(--f-jakarta)] text-[15.47px] text-[#94A3B8]">•</span>
                  <span>{p.read}</span>
                </div>

                <h3 className="text-[25.79px] font-medium leading-[35.46px]">{p.title}</h3>
                <p className="font-[family-name:var(--f-jakarta)] text-[18.05px] font-normal leading-[29.34px] text-[#94A3B8]">{p.text}</p>
              </div>

              <div className="flex justify-end px-[31px] pb-[31px]">
                <Link
                  href={`/blogs/${p.slug}`}
                  className="inline-flex items-center gap-[10.32px] rounded-full px-[25.79px] py-[10.32px] text-[16px] font-medium leading-[20.63px] text-white no-underline outline outline-1 -outline-offset-1 outline-[#FEED01] transition-colors duration-200 hover:bg-[#FEED01] hover:text-black"
                >
                  Read Article
                  <Arrow size={14} color="currentColor" sw={2} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* pagination */}
        <nav
          aria-label="Pagination"
          className="mt-[60px] flex flex-wrap items-center justify-between gap-4 border-t-[1.29px] border-[#23232F] pt-[41px]"
        >
          <p className="text-[15px] font-medium leading-[20.63px]">
            Showing <span className={Y}>{from} - {to}</span> of {filtered.length} published articles
          </p>
          <div className="flex items-center gap-[10.32px]">
            <button
              type="button"
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => goTo(page - 1)}
              className={`flex h-[51.58px] w-[51.58px] cursor-pointer items-center justify-center rounded-full bg-[#14141C] disabled:cursor-not-allowed disabled:opacity-40 ${OUT} ${FOCUS}`}
            >
              <Chevron dir="left" color="#94A3B8" />
            </button>
            {pageList(page, totalPages).map((p) =>
              typeof p === "string" ? (
                <span key={p} className="px-1 text-[#94A3B8]">…</span>
              ) : (
                <button
                  key={p}
                  type="button"
                  aria-current={p === page ? "page" : undefined}
                  onClick={() => goTo(p)}
                  className={`h-[41.63px] min-w-[41.63px] cursor-pointer rounded-full px-[10px] text-[16px] leading-[20.63px] ${FOCUS} ${
                    p === page ? "bg-[#FFE600] font-bold text-black" : "bg-transparent font-semibold text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {p}
                </button>
              )
            )}
            <button
              type="button"
              aria-label="Next page"
              disabled={page === totalPages}
              onClick={() => goTo(page + 1)}
              className={`flex h-[51.58px] w-[51.58px] cursor-pointer items-center justify-center rounded-full bg-[#14141C] disabled:cursor-not-allowed disabled:opacity-40 ${OUT} ${FOCUS}`}
            >
              <Chevron dir="right" color="#fff" />
            </button>
          </div>
        </nav>
      </section>
    </main>
  );
}