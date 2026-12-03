"use client";

export default function WhatWeDo({
  services,
  activeServiceId,
  onHoverStart,
  onHoverEnd,
  onSelectService,
}) {
  return (
    <aside className="pl-[clamp(10px,3.6vw,64px)] max-[1100px]:col-span-full max-[1100px]:mt-[30px] max-[1100px]:max-w-[560px] max-[1100px]:pl-0">
      <h2 className="flex items-center gap-[18px] border-b-[1.5px] border-[#555] pb-[22px] text-[clamp(20px,1.5vw,26px)] font-medium text-[#FEED01]">
        What We Do{" "}
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          className="h-4 w-4"
        >
          <path d="M4 2h5v11" />
          <path d="M5.5 10.5L9 14l3.5-3.5" />
        </svg>
      </h2>

      <ol id="wwd" className="mt-4 list-none">
        {services.map((service) => (
          <li
            key={service.id}
            data-s={service.id}
            onMouseEnter={() => onHoverStart(service.id)}
            onMouseLeave={onHoverEnd}
          >
            <a
              href={`#service-${service.id}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectService(service.id);
              }}
              className={`flex items-center gap-4 py-[11px] pr-3 text-[clamp(18px,1.36vw,23.5px)] font-light transition-colors duration-[250ms] hover:text-[#FEED01] ${
                activeServiceId === service.id ? "text-[#FEED01]" : "text-white"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-[7px] w-[7px] flex-none rounded-full bg-[#FEED01]"
              />
              {service.title}
              <span className="ml-auto font-light">{service.number}</span>
            </a>
          </li>
        ))}
      </ol>

      <a
        href="#contact"
        className="group mt-[clamp(28px,3vw,50px)] flex items-center"
      >
        <span className="grid h-[60px] w-[60px] place-items-center rounded-full bg-[#FEED01] transition-transform duration-300 group-hover:rotate-90">
          <svg
            viewBox="0 0 22 22"
            fill="none"
            stroke="#000"
            strokeWidth="1.6"
            aria-hidden="true"
            className="h-[22px] w-[22px]"
          >
            <path d="M11 3v16M3 11h16" />
          </svg>
        </span>
        <span className="flex h-[54px] items-center rounded-full bg-white px-[18px] text-[17px] font-medium text-black">
          Start your Project
        </span>
      </a>
    </aside>
  );
}
