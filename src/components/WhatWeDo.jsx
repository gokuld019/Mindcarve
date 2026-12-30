"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* "Creative Works" -> "creative-works", "SEO" -> "seo" */
const slugify = (text = "") =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/* Service title -> URL slug. To change a URL, edit the value on the right.
   It must match the key in src/data/servicesData.js (and SERVICE_SLUGS). */
const SLUGS = {
  branding: "branding-agency-chennai",
  marketing: "marketing-agency-chennai",
  seo: "seo-agency-chennai",
  "creative-works": "creative-agency-chennai",
  development: "web-development-chennai",
  advertising: "advertising-agency-chennai",
};

const getSlug = (service) =>
  SLUGS[slugify(service.title)] || service.slug || slugify(service.title);

/* Remembers the clicked service while you move between pages (resets on refresh) */
let lastClickedId = null;

export default function WhatWeDo({
  services,
  activeServiceId,
  onHoverStart,
  onHoverEnd,
  onSelectService, // optional: still called on click, if you pass it
}) {
  const pathname = usePathname();
  const [clickedId, setClickedId] = useState(() => lastClickedId);

  /* Priority: the service page you are on -> the one you clicked -> the parent's value */
  const pageService = services.find((s) =>
    pathname?.split("/").includes(getSlug(s))
  );
  const currentId = pageService?.id ?? clickedId ?? activeServiceId;

  const handleClick = (id) => {
    lastClickedId = id;
    setClickedId(id);
    onSelectService?.(id);
  };

  return (
    /* max-sm:hidden -> hidden on phones (below 640px) only */
    <aside className="pl-[clamp(10px,3.6vw,64px)] max-sm:hidden max-[1100px]:col-span-full max-[1100px]:mt-6 max-[1100px]:max-w-[640px] max-[1100px]:pl-0 sm:max-[1100px]:mt-8">
      <h2 className="flex items-center gap-3 border-b-[1.5px] border-[#555] pb-4 text-[clamp(20px,1.5vw,26px)] font-medium text-[#FEED01] sm:gap-[18px] sm:pb-[22px]">
        What We Do
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          className="h-4 w-4 shrink-0"
        >
          <path d="M4 2h5v11" />
          <path d="M5.5 10.5L9 14l3.5-3.5" />
        </svg>
      </h2>

      <ol id="wwd" className="m-0 mt-2 list-none p-0 sm:mt-4">
        {services.map((service) => {
          const active = currentId === service.id;
          return (
            <li
              key={service.id}
              data-s={service.id}
              onMouseEnter={() => onHoverStart?.(service.id)}
              onMouseLeave={() => onHoverEnd?.()}
            >
              <Link
                href={`/Services/${getSlug(service)}`}
                onClick={() => handleClick(service.id)}
                aria-current={active ? "true" : undefined}
                className={`group flex min-h-[48px] items-center gap-3 py-2.5 pr-2 text-[clamp(17px,4.4vw,19px)] font-light no-underline transition-colors duration-[250ms] hover:text-[#FEED01] focus-visible:text-[#FEED01] focus-visible:outline-none sm:gap-4 sm:py-[11px] sm:pr-3 min-[1101px]:text-[clamp(18px,1.36vw,23.5px)] ${
                  active ? "text-[#FEED01]" : "text-white"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-[7px] w-[7px] flex-none rounded-full bg-[#FEED01] transition-transform duration-300 ${
                    active ? "scale-125" : "group-hover:scale-125"
                  }`}
                />
                <span className="min-w-0 flex-1 truncate">{service.title}</span>
                <span className="ml-auto shrink-0 text-[0.85em] font-light tabular-nums opacity-80">
                  {service.number}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      {/* FIX: was href="/contact" (a page that does not exist -> 404).
          Now points to the real contact page, /Contactus.
          The + circle keeps its smooth 90deg rotation AND fades yellow -> white on hover.
          The pill fades white -> yellow. All transitions run at 300ms. */}
      <Link
        href="/Contactus"
        className="group mt-[clamp(24px,3vw,50px)] flex w-fit items-center no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEED01] gap-2"
      >
        <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-[#FEED01] transition-[transform,translate,scale,rotate,background-color] duration-300 will-change-transform group-hover:rotate-90 group-hover:bg-white sm:h-[56px] sm:w-[56px] min-[1101px]:h-[60px] min-[1101px]:w-[60px]">
          <svg
            viewBox="0 0 22 22"
            fill="none"
            stroke="#000"
            strokeWidth="1.6"
            aria-hidden="true"
            className="h-5 w-5 sm:h-[22px] sm:w-[22px]"
          >
            <path d="M11 3v16M3 11h16" />
          </svg>
        </span>
        <span className="flex h-[46px] items-center whitespace-nowrap rounded-full bg-white px-4 text-[15px] font-medium text-black transition-colors duration-300 group-hover:bg-[#FEED01] sm:h-[50px] sm:px-[18px] sm:text-[16px] min-[1101px]:h-[54px] min-[1101px]:text-[17px]">
          Start your Project
        </span>
      </Link>
    </aside>
  );
}