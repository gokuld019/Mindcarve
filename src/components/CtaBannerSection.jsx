import Image from "next/image";
import Link from "next/link";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEED01]";

export default function CtaBannerSection() {
  return (
    <section className="mx-auto max-w-[1728px] px-[clamp(16px,4.6vw,80px)]">
      <div className="border-t-[1.32px] border-[#272726] pb-[clamp(24px,3.2vw,60px)] pt-[clamp(24px,3.2vw,60px)]">
        {/* Panel with the background image */}
        <div className="relative isolate flex min-h-[clamp(420px,110vw,520px)] items-center justify-center overflow-hidden rounded-[clamp(20px,2.4vw,40px)] bg-black px-5 py-[clamp(48px,6vw,100px)] outline outline-1 -outline-offset-1 outline-white/[.08] sm:min-h-[clamp(440px,56vw,540px)] sm:px-8 lg:min-h-[clamp(460px,42vw,640px)] 2xl:min-h-[clamp(560px,38vw,720px)]">
          <Image
            src="/cta-bg.png"
            alt=""
            fill
            sizes="(max-width: 1728px) 100vw, 1568px"
            className="object-cover object-center"
            aria-hidden="true"
            priority={false}
          />

          {/* Dark overlay keeps text readable on any image and any screen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/60"
          />

          {/* Soft brand glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[clamp(240px,45vw,520px)] w-[clamp(240px,45vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FEED01]/[.07] blur-[100px]"
          />

          {/* Content */}
          <div className="relative z-10 flex w-full flex-col items-center text-center">
            {/* Yellow pill eyebrow */}
            <span className="inline-flex items-center justify-center rounded-full bg-[#FEED01] px-4 py-1.5 text-[13px] font-medium text-black sm:px-[18px] sm:text-[15px] xl:text-[16px]">
              Change starts here!
            </span>

            {/* Big headline */}
            <h2 className="font-rethink mt-5 max-w-[748px] text-[clamp(30px,8.6vw,40px)] font-bold leading-[1.1] tracking-[-0.01em] text-white sm:mt-6 sm:text-[clamp(36px,5.4vw,48px)] lg:text-[clamp(40px,3.8vw,56px)] 2xl:text-[clamp(52px,3.4vw,61px)]">
              Let&apos;s Make <span className="text-[#FEED01]">Your Brand</span>{" "}
              Hard To Ignore
            </h2>

            {/* Subcopy */}
            <p className="mt-5 max-w-[34ch] text-[clamp(15px,4.2vw,17px)] font-normal leading-[1.65] text-[#B5B5B5] sm:mt-6 sm:max-w-[56ch] sm:text-[clamp(16px,2vw,18px)] 2xl:max-w-[658px] 2xl:text-[20px]">
              From the way your brand speaks to the way people experience it,
              let&apos;s create work that gives people something worth noticing.
            </p>

            {/* Action buttons: one line on every screen.
                "max-sm:" classes style the phone version only. */}
            <div className="mt-8 flex w-full flex-col items-center gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:justify-center sm:gap-4 xl:mt-12 max-sm:max-w-[400px] max-sm:flex-row max-sm:gap-2">
              {/* Phones: solid yellow pill (+ circle hidden to save space) */}
              <Link
                href="/Contactus"
                className={`gap-2 group inline-flex w-full max-w-[340px] items-center justify-center gap-0 no-underline max-sm:h-[52px] max-sm:rounded-full max-sm:bg-[#FEED01] max-sm:p-0 max-sm:shadow-[0_10px_30px_rgba(254,237,1,0.18)] max-sm:transition-transform max-sm:active:scale-[0.98] max-sm:min-w-0 max-sm:max-w-none max-sm:flex-1 sm:w-auto sm:max-w-none ${FOCUS}`}
              >
                <span className="grid h-[48px] w-[48px] shrink-0 place-items-center rounded-full bg-[#FEED01] transition-transform duration-300 will-change-transform group-hover:rotate-90 max-sm:hidden xl:h-[50px] xl:w-[50px]">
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
                <span className="inline-flex h-[48px] flex-1 items-center justify-center whitespace-nowrap rounded-full border border-white bg-black px-6 text-[15px] font-medium text-white transition-colors duration-200 group-hover:bg-white group-hover:text-black max-sm:h-full max-sm:border-0 max-sm:bg-transparent max-sm:px-1 max-sm:text-[13px] max-[359px]:text-[11px] max-sm:font-semibold max-sm:text-black max-sm:group-hover:bg-transparent sm:flex-none xl:h-[50px] xl:text-[16px]">
                  Start your Project
                </span>
              </Link>

              {/* Phones: frosted glass pill with a green WhatsApp icon */}
              <a
                href="https://wa.me/917305940914"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-[52px] w-full max-w-[340px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-[30px] text-[15px] font-semibold text-[#34A853] no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(52,168,83,0.22)] max-sm:h-[52px] max-sm:min-w-0 max-sm:max-w-none max-sm:flex-1 max-sm:gap-1.5 max-sm:px-1 max-sm:text-[13px] max-[359px]:text-[11px] max-sm:border max-sm:border-white/20 max-sm:bg-white/[.08] max-sm:text-white max-sm:backdrop-blur-md max-sm:active:scale-[0.98] sm:w-auto sm:max-w-none xl:h-[54px] xl:text-[15.5px] ${FOCUS}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="#34A853"
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 max-sm:h-4 max-sm:w-4"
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