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

// "Our Company" dropdown items. Numbers are generated automatically (01, 02, ...).
// Change the hrefs here if your route folders are named differently.
// NOTE: folder names are case-sensitive on Vercel. "/Carrers" and "/blogs" must match your app/ folders exactly.
const COMPANY = [
  { label: "Career", href: "/Careers" },
  // { label: "Technologies", href: "/Technology" },
  { label: "Blogs", href: "/blogs" },
].map((c, i) => ({ ...c, no: String(i + 1).padStart(2, "0") }));

// Every nav item that has a dropdown panel, keyed by its label in NAV_LINKS
const MENUS = {
  Services: { items: SERVICES, footer: { label: "Services", href: "/Services" } },
  "Our Company": { items: COMPANY, footer: { label: "Our Company" } },
};

// Shared header heights (the mobile drawer uses the same values for its top padding)
const HEADER_H = "h-[64px] sm:h-[72px] lg:h-[84px] 2xl:h-[96px]";
const DRAWER_PT = "pt-[64px] sm:pt-[72px]";

// Links like "#about" or "/#about" point to a section, not a separate page
const isSectionLink = (href) => Boolean(href && href.includes("#"));

// "Services" stays highlighted on /Services and every /Services/<slug> page.
// "Our Company" stays highlighted on any of its dropdown pages.
// "About Us" stays highlighted on any /about... page, or after clicking its section link.
function isItemActive(item, pathname, sectionLabel) {
  const path = pathname.toLowerCase();

  // A clicked section link wins, so "Home" and "About Us" are never both active
  if (sectionLabel) return item.label === sectionLabel;

  if (item.label === "Our Company") {
    return COMPANY.some((c) => {
      const base = c.href.toLowerCase();
      return path === base || path.startsWith(`${base}/`);
    });
  }
  if (item.label.toLowerCase().startsWith("about") && path.startsWith("/about")) {
    return true;
  }
  if (item.href === "/") return pathname === "/";
  if (item.href?.toLowerCase() === "/services") {
    return path === "/services" || path.startsWith("/services/");
  }
  if (!item.href || isSectionLink(item.href)) return false;
  return path === item.href.toLowerCase().replace(/\/$/, "");
}

function Chevron({ open, className = "" }) {
  return (
    <svg
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-[10px] w-[10px] shrink-0 transition-transform duration-300 ${
        open ? "rotate-180" : ""
      } ${className}`}
    >
      <path d="M2 3.5l3 3 3-3" />
    </svg>
  );
}

/* Dotted-tail arrow: three dots, then a thin solid arrowhead */
function DottedArrow({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`h-[18px] w-[18px] shrink-0 ${className}`}
    >
      {/* dotted tail */}
      <g fill="currentColor">
        <circle cx="3" cy="12" r="1" />
        <circle cx="6.8" cy="12" r="1" />
        <circle cx="10.6" cy="12" r="1" />
      </g>
      {/* solid arrowhead */}
      <path
        d="M13.5 12H20.5M16.8 8.3L20.5 12L16.8 15.7"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------------- Desktop dropdown panel (lg and up) ---------------- */
function MenuPanel({ menu, open, onClose }) {
  const { footer } = menu;

  const titleClass =
    "text-[14px] font-bold uppercase leading-[18px] tracking-[.01em] text-black no-underline";

  return (
    <div
      role="menu"
      aria-hidden={!open}
      className={`absolute left-1/2 top-[calc(100%+4px)] w-[min(1094px,calc(100vw-40px))] -translate-x-1/2 transition-[opacity,transform] duration-300 max-lg:hidden ${
        open
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0"
      }`}
    >
      <div className="relative overflow-hidden rounded-[17px] bg-white font-['Rethink_Sans',sans-serif] shadow-[0_30px_80px_rgba(0,0,0,0.35)] outline outline-2 -outline-offset-2 outline-white/10">
        {/* top glow line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-1 w-[389px] max-w-full -translate-x-1/2"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,230,0,0) 0%, #FFE600 50%, rgba(255,230,0,0) 100%)",
          }}
        />

        {/* HEADER ROW: menu icon | title | close (X) button */}
        <div className="flex items-center justify-between px-[clamp(20px,5vw,54px)] pb-[clamp(16px,2.6vw,30px)] pt-[22px] text-black">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
          >
            <path d="M2 4h12M2 8h12M2 12h7" />
          </svg>

          {footer.href ? (
            <Link href={footer.href} tabIndex={open ? 0 : -1} className={titleClass}>
              {footer.label}
            </Link>
          ) : (
            <span className={titleClass}>{footer.label}</span>
          )}

          <button
            type="button"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            aria-label={`Close ${footer.label} menu`}
            className="-m-2 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-black transition-colors duration-150 hover:bg-[#FEED01] focus-visible:bg-[#FEED01] focus-visible:outline-none"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>

        {/* ITEMS */}
        <ul className="m-0 flex list-none flex-col p-0 px-[clamp(12px,2.6vw,35px)] pb-[clamp(20px,2.6vw,30px)]">
          {menu.items.map((s) => (
            <li key={s.no} className="border-b border-black/10 last:border-b-0">
              <Link
                href={s.href}
                role="menuitem"
                tabIndex={open ? 0 : -1}
                className="group flex h-[50px] items-center justify-between rounded-[3px] px-[18px] text-[16px] leading-[26px] text-black no-underline transition-colors duration-150 hover:bg-[#FEED01] hover:font-medium hover:shadow-[inset_0_0_0_1.25px_#FFF9AD] focus-visible:bg-[#FEED01] focus-visible:font-medium focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1.25px_#FFF9AD] xl:text-[17px]"
              >
                <span className="flex items-center gap-[clamp(14px,2vw,26px)] group-hover:gap-2 group-focus-visible:gap-2">
                  {/* dotted icon, only visible on hover / focus */}
                  <svg
                    viewBox="0 0 10 10"
                    fill="currentColor"
                    aria-hidden="true"
                    className="hidden h-[10px] w-[10px] shrink-0 group-hover:block group-focus-visible:block"
                  >
                    <circle cx="1.5" cy="1.5" r="1.1" />
                    <circle cx="8.5" cy="1.5" r="1.1" />
                    <circle cx="5" cy="5" r="1.1" />
                    <circle cx="1.5" cy="8.5" r="1.1" />
                    <circle cx="8.5" cy="8.5" r="1.1" />
                  </svg>
                  <span>{s.label}</span>
                </span>
                <DottedArrow />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- Mobile / tablet drawer (below lg) ---------------- */
function MobileDrawer({ open, pathname, sectionLabel, section, setSection, onNavigate }) {
  return (
    <div
      id="mobile-menu"
      aria-hidden={!open}
      /* FIX: was bg-black/95 + backdrop-blur-2xl (the hero text showed through behind "Home").
         Now a fully solid black background, so nothing from the page shows through. */
      className={`fixed inset-0 z-[55] overflow-y-auto overscroll-contain bg-black transition-[opacity,visibility] duration-300 lg:hidden ${DRAWER_PT} ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      {/* soft yellow glow, same brand feel as the page heroes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[320px] w-[320px] rounded-full bg-[#FEED01]/10 blur-[110px]"
      />

      <div
        className={`relative mx-auto flex min-h-full w-full max-w-[720px] flex-col px-[clamp(16px,5vw,40px)] pb-[max(24px,env(safe-area-inset-bottom))] pt-4 transition-transform duration-300 sm:pt-8 ${
          open ? "translate-y-0" : "-translate-y-3"
        }`}
      >
        <ul className="m-0 flex list-none flex-col p-0">
          {NAV_LINKS.map((item) => {
            const active = isItemActive(item, pathname, sectionLabel);
            const baseText =
              "text-[clamp(24px,6.4vw,32px)] font-medium leading-tight tracking-[-0.01em]";

            if (item.hasDropdown) {
              const menu = MENUS[item.label];
              const expanded = section === item.label;
              return (
                <li key={item.label} className="border-b border-white/10">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`m-sub-${item.label}`}
                    onClick={() => setSection(expanded ? null : item.label)}
                    className={`flex min-h-[64px] w-full cursor-pointer items-center justify-between border-0 bg-transparent p-0 text-left ${baseText} ${
                      expanded || active ? "text-[#FEED01]" : "text-white"
                    }`}
                  >
                    {item.label}
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15">
                      <Chevron open={expanded} />
                    </span>
                  </button>

                  <div
                    id={`m-sub-${item.label}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="m-0 flex list-none flex-col gap-1 p-0 pb-4">
                        {menu?.items.map((s) => (
                          <li key={s.no}>
                            <Link
                              href={s.href}
                              onClick={() => onNavigate(s)}
                              tabIndex={expanded ? 0 : -1}
                              className="flex min-h-[48px] items-center gap-4 rounded-xl px-3 text-[17px] text-white/75 no-underline transition-colors duration-200 active:bg-white/5 hover:text-[#FEED01]"
                            >
                              <span className="w-6 text-[13px] tabular-nums text-[#FEED01]/80">
                                {s.no}
                              </span>
                              {s.label}
                            </Link>
                          </li>
                        ))}
                        {menu?.footer?.href && (
                          <li>
                            <Link
                              href={menu.footer.href}
                              onClick={() => onNavigate(menu.footer)}
                              tabIndex={expanded ? 0 : -1}
                              className="flex min-h-[48px] items-center gap-2 rounded-xl px-3 text-[14px] font-semibold uppercase tracking-[.06em] text-[#FEED01] no-underline"
                            >
                              View all {menu.footer.label.toLowerCase()}
                              <span aria-hidden="true">→</span>
                            </Link>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            }

            return (
              <li key={item.label} className="border-b border-white/10">
                <Link
                  href={item.href}
                  onClick={() => onNavigate(item)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-[64px] items-center justify-between no-underline ${baseText} ${
                    active ? "text-[#FEED01]" : "text-white"
                  }`}
                >
                  {item.label}
                  {active && <i className="h-2 w-2 rounded-full bg-[#FEED01]" />}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto pt-8">
          <Link
            href="/Contactus"
            onClick={() => onNavigate({ href: "/Contactus" })}
            className="flex h-[54px] w-full items-center justify-center rounded-full bg-[#FEED01] text-[16px] font-semibold text-black no-underline transition-transform duration-200 active:scale-[.98]"
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Header ---------------- */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // desktop dropdown label, or null
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const [clicked, setClicked] = useState(null); // last clicked section link: { label, path }
  const headerRef = useRef(null);
  const pathname = usePathname();

  const sectionLabel = clicked && clicked.path === pathname ? clicked.label : null;

  // Remember section links (e.g. "/#about"); any other link clears it
  const selectLink = (item) => {
    if (!isSectionLink(item.href)) {
      setClicked(null);
      return;
    }
    setClicked({ label: item.label, path: item.href.split("#")[0] || pathname });
  };

  // Highlight the right item when the page is opened directly on a #section
  useEffect(() => {
    const { hash, pathname: path } = window.location;
    if (!hash) return;
    const match = NAV_LINKS.find((item) => item.href?.endsWith(hash));
    if (match) setClicked({ label: match.label, path });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
    setClicked((c) => (c && c.path === pathname ? c : null));
  }, [pathname]);

  // Desktop dropdown: close on outside click / Escape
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

  // Mobile drawer: lock page scroll, close on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Close the drawer if the screen grows to desktop (rotate tablet, resize window)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => {
      if (e.matches) {
        setMobileOpen(false);
        setMobileSection(null);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const solid = scrolled || openMenu;

  return (
    <>
      <header
        id="hdr"
        ref={headerRef}
        /* FIX: the header used to have two competing background classes while the menu was open
           (bg-black/70 and bg-black/95). Now exactly one is chosen:
           menu open -> solid black | scrolled / desktop dropdown open -> translucent blur | top of page -> transparent */
        className={`fixed inset-x-0 top-0 z-[60] transition-[background-color,backdrop-filter,border-color] duration-[350ms] ${
          mobileOpen
            ? "border-b border-white/[.08] bg-black"
            : solid
            ? "border-b border-white/[.08] bg-black/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          className={`mx-auto flex max-w-[1728px] items-center justify-between gap-4 px-[clamp(16px,4vw,80px)] ${HEADER_H}`}
        >
          {/* LEFT: logo */}
          <Link
            href="/"
            onClick={() => selectLink({ href: "/" })}
            aria-label="Mind Carve home"
            className="shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/mindcarve.png"
              alt="Mind Carve — Integrated Branding & Communication Agency"
              className="block h-[26px] w-auto max-w-none sm:h-[30px] lg:h-[33px] 2xl:h-[38px]"
            />
          </Link>

          {/* RIGHT: links + Get Started + hamburger */}
          <div className="flex items-center gap-3 sm:gap-4 lg:gap-[clamp(16px,1.6vw,26px)]">
            {/* Desktop links (lg and up) */}
            <ul className="m-0 hidden list-none items-center gap-[clamp(16px,1.9vw,34px)] p-0 text-[14px] font-normal lg:flex xl:text-[15px] 2xl:text-[16px]">
              {NAV_LINKS.map((item) => {
                const isThisOpen = openMenu === item.label;
                const isActive = isItemActive(item, pathname, sectionLabel);
                const colour = isThisOpen || isActive ? "text-[#FEED01]" : "text-white";
                const underline = `after:absolute after:-bottom-[7px] after:left-0 after:h-[2px] after:w-full after:origin-left after:rounded-full after:bg-[#FEED01] after:transition-transform after:duration-300 ${
                  isThisOpen || isActive
                    ? "after:scale-x-100"
                    : "after:scale-x-0 hover:after:scale-x-100"
                }`;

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
                        className={`relative inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border-0 bg-transparent p-0 opacity-95 transition-colors duration-200 hover:text-[#FEED01] ${colour} ${underline}`}
                      >
                        {item.label}
                        <Chevron open={isThisOpen} />
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => selectLink(item)}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative inline-flex items-center whitespace-nowrap no-underline opacity-95 transition-colors duration-200 hover:text-[#FEED01] ${colour} ${underline}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Get Started: hidden on small phones (it lives inside the drawer there) */}
            <Link
              href="/Contactus"
              onClick={() => selectLink({ href: "/Contactus" })}
              className="hidden h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#FEED01] px-[20px] text-[14px] font-medium text-black no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-px hover:shadow-[0_8px_30px_rgba(254,237,1,0.25)] sm:inline-flex lg:h-[42px] lg:px-[22px] xl:h-[46px] xl:px-[26px] xl:text-[15px] 2xl:h-[50px] 2xl:px-[30px] 2xl:text-[16px]"
            >
              Get Started
            </Link>

            {/* Hamburger (below lg) */}
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[.04] transition-colors duration-200 hover:bg-white/10 lg:hidden"
            >
              <span className="relative block h-[14px] w-[20px]">
                <span
                  className={`absolute left-0 h-[2px] w-full rounded-full bg-white transition-all duration-300 ${
                    mobileOpen ? "top-[6px] rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] h-[2px] w-full rounded-full bg-white transition-all duration-300 ${
                    mobileOpen ? "scale-x-0 opacity-0" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 h-[2px] w-full rounded-full bg-white transition-all duration-300 ${
                    mobileOpen ? "top-[6px] -rotate-45" : "top-[12px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>

        {/* Desktop dropdown panels (Services, Our Company) */}
        {Object.entries(MENUS).map(([label, menu]) => (
          <MenuPanel
            key={label}
            menu={menu}
            open={openMenu === label}
            onClose={() => setOpenMenu(null)}
          />
        ))}
      </header>

      {/* Drawer sits outside <header> on purpose: backdrop-filter on the header
          would otherwise trap a fixed child inside the header's own box. */}
      <MobileDrawer
        open={mobileOpen}
        pathname={pathname}
        sectionLabel={sectionLabel}
        section={mobileSection}
        setSection={setMobileSection}
        onNavigate={(item) => {
          selectLink(item);
          setMobileOpen(false);
        }}
      />
    </>
  );
}