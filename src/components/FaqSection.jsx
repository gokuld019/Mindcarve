"use client";

import { useState } from "react";
import Link from "next/link";

const FAQS = [
  {
    id: "presence",
    question: "What services can help a business build a strong market presence?",
    answer:
      "Creative works, branding, SEO, development, marketing and advertising each play an important role in business growth. Mindcarve brings these services together to help businesses build their identity, strengthen their digital presence and reach the right audience.",
  },
  {
    id: "branding",
    question: "How can creative design and branding make a business more memorable?",
    answer:
      "Creative design captures attention, while branding builds recognition and trust. From visual identity and graphic design to videos and digital creatives, these elements help businesses communicate consistently and leave a lasting impression.",
  },
  {
    id: "digital",
    question: "How can businesses attract more customers through digital platforms?",
    answer:
      "SEO, social media marketing and online advertising help businesses reach potential customers across relevant digital channels. The right strategy improves visibility, encourages engagement and creates opportunities to generate enquiries.",
  },
  {
    id: "software",
    question: "What role do websites and custom software play in business growth?",
    answer:
      "Websites, e-commerce platforms, mobile applications and custom software help businesses establish their digital presence, improve customer experiences and simplify everyday operations through practical technology solutions.",
  },
  {
    id: "integrated",
    question: "How can an integrated creative and marketing strategy improve business results?",
    answer:
      "When creative communication, branding, SEO, marketing and advertising work towards the same business goals, they create a more consistent customer experience. Mindcarve focuses on connecting these efforts to strengthen brand recognition, audience engagement and business growth.",
  },
];

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEED01]";

export default function FaqSection() {
  const [openId, setOpenId] = useState("digital");

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative isolate mx-auto max-w-[1728px] px-[clamp(16px,5.2vw,90px)] pb-[clamp(48px,5vw,90px)]"
    >
      {/* Top divider */}
      <div className="border-t-[1.32px] border-[#272726] pt-[clamp(28px,3.4vw,60px)]" />

      {/* Main layout: stacked below 1024px, 2 columns from 1024px */}
      <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.47fr)_minmax(0,1fr)] lg:items-stretch lg:gap-[clamp(28px,3.1vw,54px)]">
        {/* Left column: title + "Still have questions" card */}
        <div className="flex flex-col justify-between gap-8 lg:gap-12">
          <h2 className="font-rethink text-[clamp(26px,7.4vw,34px)] font-bold leading-[1.25] tracking-[-0.01em] text-white sm:text-[clamp(30px,4.6vw,40px)] lg:text-[clamp(28px,2.7vw,40px)] lg:leading-[1.35] 2xl:text-[48px]">
            Have Questions?
            <br />
            <span className="text-[#FEED01]">We&apos;re Here To Help</span>
          </h2>

          <div className="relative flex w-full max-w-[485px] flex-col overflow-hidden rounded-[clamp(20px,2vw,32px)] border border-[#FEED01]/80 bg-gradient-to-br from-[#16160a] to-black p-5 sm:p-6 lg:p-[clamp(20px,1.8vw,30px)]">
            {/* soft glow inside the card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#FEED01]/10 blur-[60px]"
            />

            <div className="relative grid h-11 w-11 place-items-center rounded-full bg-[#F1F3F9] text-[20px] shadow-[inset_0_2px_3px_rgba(0,0,0,0.1)] sm:h-12 sm:w-12 xl:h-[50px] xl:w-[50px]">
              <span role="img" aria-label="Wave">
                👋
              </span>
            </div>

            <h3 className="relative mt-4 text-[clamp(18px,5vw,20px)] font-semibold leading-[1.35] text-white xl:text-[clamp(18px,1.25vw,21px)]">
              Still have questions?
            </h3>

            <p className="relative mt-2 text-[14px] font-normal leading-[1.6] text-white/80 sm:text-[15px] xl:text-[clamp(14px,0.9vw,15px)]">
              Whether it&apos;s about the program, accommodation, or anything in
              between — we&apos;re happy to help.
            </p>

            <Link
              href="/Contactus"
              className={`group relative mt-6 flex min-h-[48px] items-center justify-between no-underline sm:mt-7 lg:mt-[clamp(22px,2.2vw,38px)] ${FOCUS}`}
            >
              <span className="text-[15px] font-semibold text-white transition-colors group-hover:text-[#FEED01]">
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
            </Link>
          </div>
        </div>

        {/* Right column: accordion */}
        <div className="flex flex-col gap-2.5 sm:gap-3 xl:gap-[clamp(10px,0.8vw,14px)]">
          {FAQS.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-[clamp(16px,1.4vw,22px)] text-black transition-[background-color,box-shadow] duration-300 ${
                  isOpen
                    ? "bg-white shadow-[0_12px_40px_rgba(254,237,1,0.08)]"
                    : "bg-white/95 hover:bg-white"
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={`flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-4 py-4 text-left sm:gap-5 sm:px-6 sm:py-5 lg:px-[clamp(20px,2.2vw,40px)] lg:py-[clamp(18px,1.8vw,30px)] ${FOCUS} focus-visible:-outline-offset-4`}
                  >
                    <span className="flex min-w-0 items-baseline gap-3 text-[clamp(15px,4.2vw,17px)] font-medium leading-[1.45] text-black sm:text-[clamp(15px,2.1vw,17px)] lg:text-[clamp(15px,1.15vw,18px)]">
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-[0.85em] font-semibold tabular-nums text-black/40"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{item.question}</span>
                    </span>

                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-black text-[#FEED01] transition-transform duration-300 sm:h-10 sm:w-10 ${
                        isOpen ? "rotate-180" : "rotate-0"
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
                        {isOpen ? (
                          <path d="M4 10h12" />
                        ) : (
                          <path d="M10 4v12M4 10h12" />
                        )}
                      </svg>
                    </span>
                  </button>
                </h3>

                {/* Smooth open/close */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`m-0 px-4 pb-5 text-[14.5px] font-normal leading-[1.75] text-[#404040] transition-opacity duration-300 sm:px-6 sm:pb-6 sm:text-[15px] lg:px-[clamp(20px,2.2vw,40px)] lg:pb-[clamp(20px,2vw,34px)] lg:text-[clamp(14px,0.95vw,16px)] ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom divider */}
      <div className="mt-[clamp(28px,3.4vw,60px)] border-t-[1.32px] border-[#272726]" />
    </section>
  );
}