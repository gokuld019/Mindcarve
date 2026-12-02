import Image from "next/image";

export default function CtaBannerSection() {
  return (
    <section className="mx-auto max-w-[1728px] px-[clamp(20px,4.6vw,80px)]">
      <div className="border-t-[1.32px] border-[#272726] pt-[clamp(24px,3.2vw,60px)] pb-[clamp(24px,3.2vw,60px)]">
        {/* Panel with the background image */}
        <div className="relative flex min-h-[clamp(460px,42vw,720px)] items-center justify-center overflow-hidden bg-black px-6 py-[clamp(56px,6vw,100px)]">
          <Image
            src="/cta-bg.png"
            alt=""
            fill
            sizes="(max-width: 1728px) 100vw, 1568px"
            className="object-cover"
            aria-hidden="true"
            priority={false}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Yellow pill eyebrow */}
            <span className="inline-flex items-center justify-center rounded-full bg-[#FEED01] px-[18px] py-[6px] text-[16px] font-medium text-black">
              Change starts here!
            </span>

            {/* Big Headline */}
            <h2 className="font-rethink mt-6 max-w-[748px] text-[clamp(34px,3.55vw,61px)] font-bold leading-[1.08] text-white">
              Let&apos;s Make <span className="text-[#FEED01]">Your Brand</span>{" "}
              Hard To Ignore
            </h2>

            {/* Subcopy */}
            <p className="mt-7 max-w-[658px] text-[clamp(16px,1.18vw,20px)] font-normal leading-[1.7] text-[#989898]">
              From the way your brand speaks to the way people experience it,
              let&apos;s create work that gives people something worth noticing.
            </p>

            {/* Action Buttons */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <a href="/Contactus" className="group inline-flex items-center gap-1">
                <span className="grid h-[46px] w-[46px] place-items-center rounded-full bg-[#FEED01] transition-transform duration-300 group-hover:rotate-90">
                  <svg
                    viewBox="0 0 22 22"
                    fill="none"
                    stroke="#000"
                    strokeWidth="1.8"
                    aria-hidden="true"
                    className="h-5 w-5"
                  >
                    <path d="M11 3v16M3 11h16" />
                  </svg>
                </span>
                <span className="inline-flex h-[46px] items-center rounded-full border border-white bg-black px-6 text-[16px] font-medium text-white transition-colors duration-200 group-hover:bg-white group-hover:text-black">
                  Start your Free Project
                </span>
              </a>

              <a
                href="https://wa.me/917305940914"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[54px] items-center justify-center gap-2.5 rounded-full bg-white px-[30px] text-[15.5px] font-semibold text-[#34A853] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(52,168,83,0.22)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="#34A853"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 005.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92a11.86 11.86 0 00-3.47-8.42zm-8.46 18.33h-.01a9.89 9.89 0 01-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.85 9.85 0 01-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 012.89 7c0 5.45-4.44 9.88-9.89 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                </svg>
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}