"use client";

import { useState } from "react";
import { TESTIMONIALS } from "@/data/landingData";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const next = () => {
    setActiveIndex((i) => (i + 1) % TESTIMONIALS.length);
  };

  const ordered = [
    ...TESTIMONIALS.slice(activeIndex),
    ...TESTIMONIALS.slice(0, activeIndex),
  ];

  return (
    <section
      id="testimonials"
      className="mx-auto max-w-[1728px] overflow-hidden px-[clamp(20px,4.6vw,80px)] pb-15"
    >
      {/* Top divider & section eyebrow */}
      <div className="border-t-[1.32px] border-[#272726] pt-7">
        {/* <span className="text-[20px] font-normal text-white">Testimonial</span> */}
      </div>

      {/* Heading + Trusted by 500+ badge */}
      <div className="mt-[clamp(36px,4vw,64px)] flex flex-wrap items-center justify-between gap-6">
        <h2 className="font-rethink text-[clamp(32px,3vw,52px)] font-bold uppercase leading-[1.2] text-white">
          What Our <span className="text-[#FEED01]">Clients</span> Say
        </h2>

        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            {["AM", "KS", "PN"].map((initials, idx) => (
              <span
                key={initials}
                className={`grid h-[45px] w-[45px] place-items-center rounded-full border-2 border-white text-[13px] font-semibold text-black shadow-sm ${
                  idx === 0
                    ? "bg-[#FEED01]"
                    : idx === 1
                      ? "bg-[#E5E5E5]"
                      : "bg-[#CBD5E1]"
                }`}
              >
                {initials}
              </span>
            ))}
          </div>

          <div className="flex flex-col">
            <span className="text-[14px] font-normal text-white">
              Trusted by
            </span>
            <span className="text-[16px] font-medium text-white">
              <span className="text-[#FEED01]">500+</span> globally clients
            </span>
          </div>
        </div>
      </div>

      {/* Testimonial Cards Grid */}
      <div className="mt-[clamp(40px,4vw,64px)] grid grid-cols-2 gap-8 max-[1024px]:grid-cols-1">
        {ordered.slice(0, 2).map((item, idx) => (
          <article
            key={item.id}
            className={`flex min-h-[440px] flex-col justify-between rounded-tr-[56px] border-r-[1.2px] border-t-[1.2px] pb-6 pr-8 pt-8 transition-colors duration-300 max-[720px]:min-h-[360px] max-[720px]:rounded-tr-[36px] max-[720px]:pr-5 ${
              idx === 0 ? "border-[#FEED01]" : "border-white/75"
            }`}
          >
            <div>
              {/* 5 Golden Stars */}
              <div className="flex items-center gap-1.5" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <svg
                    key={star}
                    viewBox="0 0 24 24"
                    className="h-[27px] w-[27px]"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id={`starGrad-${item.id}-${star}`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#FEED01" />
                        <stop offset="100%" stopColor="#FFAA00" />
                      </linearGradient>
                    </defs>
                    <path
                      fill={`url(#starGrad-${item.id}-${star})`}
                      d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"
                    />
                  </svg>
                ))}
              </div>

              {/* Impactful • Strategic */}
              <div className="mt-7 flex flex-wrap items-center gap-4 text-[clamp(26px,2.45vw,42px)] font-medium leading-[1.1] text-white">
                <span>{item.keywords[0]}</span>
                <span className="h-3 w-3 rounded-full bg-[#FEED01]" />
                <span>{item.keywords[1]}</span>
              </div>

              {/* Quote */}
              <blockquote className="mt-8 max-w-[640px] text-[clamp(18px,1.5vw,26px)] font-light leading-[1.5] text-[#B3B3B3]">
                <span className="font-semibold text-[#B3B3B3]">“</span>
                {item.quote}
                <span className="font-semibold text-[#B3B3B3]">”</span>
              </blockquote>
            </div>

            {/* Author */}
            <div className="mt-10 flex items-center gap-5">
              <div className="grid h-[70px] w-[70px] shrink-0 place-items-center rounded-full border border-white bg-gradient-to-br from-[#2B2B2B] to-[#121212] text-[20px] font-semibold text-[#FEED01]">
                {item.initials}
              </div>
              <div>
                <div className="text-[21px] font-semibold leading-[1.3] text-[#FEED01]">
                  {item.author}
                </div>
                <div className="text-[20px] font-normal leading-[1.3] text-[#B3B3B3]">
                  {item.role}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Carousel Arrow Controls */}
      <div className="mt-12 flex items-center justify-end gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous testimonial"
          className="grid h-[63px] w-[63px] cursor-pointer place-items-center rounded-full bg-[#FEED01] text-black transition-transform duration-200 hover:scale-105 max-[720px]:h-[50px] max-[720px]:w-[50px]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
            className="h-6 w-6"
          >
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          className="grid h-[63px] w-[63px] cursor-pointer place-items-center rounded-full bg-[#FEED01] text-black transition-transform duration-200 hover:scale-105 max-[720px]:h-[50px] max-[720px]:w-[50px]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
            className="h-6 w-6"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}