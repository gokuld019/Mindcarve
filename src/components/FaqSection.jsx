"use client";

import { useState } from "react";

const FAQS = [
  {
    id: "presence",
    question: "What Services Can Help A Business Build A Strong Market Presence?",
    answer:
      "Branding, design, websites, SEO, advertising and custom software work together to help a business get noticed, build trust and stay consistent across every channel where customers find it.",
  },
  {
    id: "branding",
    question: "How can creative design and branding make a business more memorable?",
    answer:
      "Creative design and branding give a business a clear identity through visuals, messaging and collateral, helping customers recognise, remember and trust it.",
  },
  {
    id: "digital",
    question: "How Can Businesses Attract More Customers Through Digital Platforms?",
    answer:
      "SEO, social media marketing and online advertising help businesses reach potential customers across relevant digital channels. The right strategy improves visibility, encourages engagement and creates opportunities to generate enquiries.",
  },
  {
    id: "software",
    question: "What Role Do Websites And Custom Software Play In Business Growth?",
    answer:
      "Websites and custom software give customers a place to discover and engage with your business, while simplifying workflows, improving efficiency and supporting day-to-day operations as you grow.",
  },
  {
    id: "integrated",
    question: "How can an integrated creative and marketing strategy improve business results?",
    answer:
      "An integrated strategy keeps branding, design, digital marketing and technology working towards the same goals, so every channel supports the others and delivers a consistent message and stronger results.",
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState("digital");

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="mx-auto max-w-[1728px] px-[clamp(20px,5.2vw,90px)] pb-[clamp(50px,5vw,90px)]"
    >
      {/* Top divider */}
      <div className="border-t-[1.32px] border-[#272726] pt-[clamp(28px,3.4vw,60px)]" />

      {/* Main 2-column layout */}
      <div className="grid grid-cols-[minmax(0,0.47fr)_minmax(0,1fr)] items-stretch gap-[clamp(20px,3.1vw,54px)] max-[900px]:grid-cols-1 max-[900px]:gap-10">
        {/* Left Column: Title + Still Have Questions Card */}
        <div className="flex flex-col justify-between gap-12">
          <h2 className="font-rethink text-[clamp(26px,2.7vw,48px)] font-bold leading-[1.4] text-white">
            Have Questions?
            <br />
            We&apos;re Here To Help
          </h2>

          <div className="flex w-full max-w-[485px] flex-col rounded-[clamp(18px,2vw,32px)] border border-[#FEED01] bg-black px-[clamp(16px,1.6vw,28px)] pb-[clamp(16px,1.6vw,28px)] pt-[clamp(14px,1.4vw,24px)]">
            <div className="grid h-[clamp(30px,3.3vw,50px)] w-[clamp(30px,3.3vw,50px)] place-items-center rounded-full bg-[#F1F3F9] text-[clamp(13px,1.2vw,20px)] shadow-[inset_0_2px_3px_rgba(0,0,0,0.1)]">
              <span role="img" aria-label="Wave">
                👋
              </span>
            </div>

            <h3 className="mt-[clamp(12px,1.2vw,20px)] text-[clamp(14px,1.25vw,21px)] font-semibold leading-[1.4] text-white">
              Still have questions?
            </h3>

            <p className="mt-[clamp(6px,0.6vw,10px)] text-[clamp(10px,0.9vw,15px)] font-normal leading-[1.6] text-white/90">
              Whether it&apos;s about the program, accommodation, or anything in
              between — we&apos;re happy to help.
            </p>

            <a
              href="#contact"
              className="group mt-[clamp(18px,2.2vw,38px)] flex items-center justify-between"
            >
              <span className="text-[clamp(10px,0.9vw,15px)] font-semibold text-white transition-colors group-hover:text-[#FEED01]">
                Contact Us
              </span>
              <span className="grid h-[clamp(28px,2.9vw,46px)] w-[clamp(28px,2.9vw,46px)] place-items-center rounded-full bg-[#FEED01] text-black transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <svg
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                  className="h-[40%] w-[40%]"
                >
                  <path d="M5 13L13 5M6.5 5H13v6.5" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* Right Column: Accordion List */}
        <div className="flex flex-col gap-[clamp(6px,0.7vw,12px)]">
          {FAQS.map((item, index) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-[clamp(12px,1.3vw,22px)] bg-white text-black"
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-[clamp(16px,2.5vw,42px)] py-[clamp(14px,1.8vw,30px)] text-left"
                >
                  <span className="text-[clamp(12px,1.05vw,18px)] font-medium leading-[1.45] text-black">
                    <span className="mr-[0.55em]">{index + 1}.</span>
                    {item.question}
                  </span>

                  <span className="grid h-[clamp(24px,2.5vw,40px)] w-[clamp(24px,2.5vw,40px)] shrink-0 place-items-center rounded-full bg-black text-[#FEED01]">
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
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

                {/* Smooth open/close */}
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-[clamp(16px,2.5vw,42px)] pb-[clamp(16px,2vw,34px)] text-[clamp(11px,0.9vw,15px)] font-normal leading-[1.75] text-[#404040]">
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