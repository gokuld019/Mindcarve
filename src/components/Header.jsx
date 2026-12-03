"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/data/landingData";
import { SERVICES_DATA, SERVICE_SLUGS } from "@/data/servicesData";

// Services dropdown items come from servicesData.js, so links always match the real pages
const SERVICES = SERVICE_SLUGS.map((slug, i) => ({
  no: String(i + 1).padStart(2, "0"),
  label: SERVICES_DATA[slug].label,
  href: `/Services/${slug}`,
}));

// "Our Company" dropdown items. Change the hrefs here if your route folders are named differently.
const COMPANY = [
  { no: "01", label: "Career", href: "/Carrers" },
  { no: "02", label: "Technologies", href: "/Technology" },
  { no: "03", label: "Blogs", href: "/blogs" },
];

// Every nav item that has a dropdown panel, keyed by its label in NAV_LINKS
const MENUS = {
  Services: { items: SERVICES, footer: { label: "Services", href: "/Services" } },
  "Our Company": { items: COMPANY, footer: { label: "Our Company" } },
};

function MenuPanel({ menu, open }) {
  const { footer } = menu;

  // Footer shows only the label (square icon and dash removed)
  const footerInner = (
    <span className="text-[15px] font-bold uppercase leading-[15px]">{footer.label}</span>
  );

  const footerClass =
    "mt-[clamp(16px,3vw,32px)] flex items-center justify-center px-5 py-4 text-black no-underline";

  return (
    <div
      role="menu"
      aria-hidden={!open}
      className={`absolute left-1/2 top-[calc(100%+4px)] w-[min(1094px,calc(100vw-40px))] -translate-x-1/2 transition-[opacity,transform] duration-300 max-[1100px]:hidden ${
        open
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0"
      }`}
    >
      <div className="relative overflow-hidden rounded-[17px] bg-white px-[clamp(20px,6.7vw,73px)] pb-0 pt-[4px] font-['Rethink_Sans',sans-serif] shadow-[0_30px_80px_rgba(0,0,0,0.35)] outline outline-2 -outline-offset-2 outline-white/10">
        {/* top glow line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-1 w-[389px] max-w-full -translate-x-1/2"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,230,0,0) 0%, #FFE600 50%, rgba(255,230,0,0) 100%)",
          }}
        />

        <ul className="m-0 flex list-none flex-col p-0 pt-[12px]">
          {menu.items.map((s, i) => (
            <li
              key={s.no}
              className={`p-[2.5px] ${i !== 0 ? "border-t border-black/10" : ""}`}
            >
              <Link
                href={s.href}
                role="menuitem"
                tabIndex={open ? 0 : -1}
                className="group flex items-center justify-between rounded-[3px] px-5 py-4 text-[17.5px] leading-[26px] text-black transition-colors duration-200 hover:bg-[#FEED01] hover:shadow-[inset_0_0_0_1.25px_#FFF9AD] hover:font-medium focus-visible:bg-[#FEED01] focus-visible:outline-none"
              >
                <span className="flex items-center gap-[clamp(14px,2vw,26px)]">
                  <span>{s.no}</span>
                  <span>{s.label}</span>
                </span>
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-8 w-8 transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path d="M8 16h15M17 10l6 6-6 6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>

        {/* footer row */}
        {footer.href ? (
          <Link href={footer.href} tabIndex={open ? 0 : -1} className={footerClass}>
            {footerInner}
          </Link>
        ) : (
          <div className={footerClass}>{footerInner}</div>
        )}
      </div>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // label of the open menu, or null
  const headerRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on route change
  useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  // Close on outside click / Escape
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  return (
    <header
      id="hdr"
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-[60] transition-[background-color,backdrop-filter] duration-[350ms] ${
        scrolled || openMenu ? "bg-black/72 backdrop-blur-[10px]" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[100px] max-w-[1728px] items-center justify-between px-[clamp(20px,4.6vw,80px)] max-[720px]:h-[76px]">
        {/* LEFT: logo */}
        <Link href="/" aria-label="mindcarve home" className="shrink-0">
          <img
            src="/assets/logo.png"
            alt="mindcarve — Integrated Branding & Communication Agency"
            className="block h-[37px] w-auto max-w-none max-[720px]:h-[30px]"
          />
        </Link>

        {/* RIGHT: nav links + Get Started grouped together */}
        <div className="flex items-center gap-[clamp(16px,1.6vw,22px)]">
          <ul className="m-0 flex list-none items-center gap-[clamp(18px,2vw,28px)] p-0 text-[15px] font-normal max-[1100px]:hidden">
            {NAV_LINKS.map((item) => {
              const path = pathname.toLowerCase();
              const isThisOpen = openMenu === item.label;

              // "Services" stays highlighted on /Services and every /Services/<slug> page.
              // "Our Company" stays highlighted on any of its dropdown pages.
              const isActive =
                item.label === "Our Company"
                  ? COMPANY.some((c) => {
                      const base = c.href.toLowerCase();
                      return path === base || path.startsWith(`${base}/`);
                    })
                  : item.href === "/"
                  ? pathname === "/"
                  : item.href.toLowerCase() === "/services"
                  ? path === "/services" || path.startsWith("/services/")
                  : item.href !== "#" &&
                    !item.href.startsWith("/#") &&
                    path === item.href.toLowerCase();

              const chevron = (
                <svg
                  viewBox="0 0 10 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                  className={`h-[10px] w-[10px] transition-transform duration-200 ${
                    isThisOpen ? "rotate-180" : ""
                  }`}
                >
                  <path d="M2 3.5l3 3 3-3" />
                </svg>
              );

              if (item.hasDropdown) {
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={isThisOpen}
                      onClick={() =>
                        setOpenMenu((v) => (v === item.label ? null : item.label))
                      }
                      className={`inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border-0 bg-transparent p-0 text-[15px] opacity-95 transition-colors duration-200 hover:text-[#FEED01] ${
                        isThisOpen || isActive ? "text-[#FEED01]" : "text-white"
                      }`}
                    >
                      {item.label}
                      {chevron}
                    </button>
                  </li>
                );
              }

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-2 whitespace-nowrap opacity-95 transition-colors duration-200 hover:text-[#FEED01] ${
                      isActive ? "text-[#FEED01]" : "text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/Contactus"
            className="inline-flex h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#FEED01] px-[25px] text-[15px] font-medium text-black transition-[transform,box-shadow] duration-200 hover:-translate-y-px hover:shadow-[0_8px_30px_rgba(254,237,1,0.25)] max-[720px]:h-[40px] max-[720px]:px-[18px] max-[720px]:text-[14px]"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Dropdown panels (Services, Our Company) */}
      {Object.entries(MENUS).map(([label, menu]) => (
        <MenuPanel key={label} menu={menu} open={openMenu === label} />
      ))}
    </header>
  );
}