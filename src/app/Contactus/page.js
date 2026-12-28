"use client";

import { useState } from "react";
import { FOOTER_SERVICES } from "@/data/landingData";

/* ------------------------------------------------------------------ */
/* Responsive map (design is unchanged, only sizing/stacking adapts)   */
/*   < 640px        phones            single column, compact controls  */
/*   640 - 1180px   large phones, tablets (portrait + landscape),      */
/*                  small laptops     single column, 2-col form fields */
/*   1181px +       laptops, desktops two-column layout (original)     */
/*   1728px +       content stops growing and stays centered           */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Safe label helper — turns a string OR a { label, href } object      */
/* into a plain string so React never receives a raw object as a child */
/* ------------------------------------------------------------------ */
const toLabel = (v) =>
  v == null ? "" : typeof v === "object" ? v.label ?? v.name ?? "" : String(v);

/* ------------------------------------------------------------------ */
/* Small icon helpers                                                  */
/* ------------------------------------------------------------------ */
const Chevron = ({ className = "h-4 w-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const PhoneIcon = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" fill="#FEED01" className={className} aria-hidden="true">
    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z" />
  </svg>
);

const MailIcon = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" fill="#FEED01" className={className} aria-hidden="true">
    <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

const PinIcon = ({ className = "h-5 w-5", fill = "#FEED01" }) => (
  <svg viewBox="0 0 24 24" fill={fill} className={className} aria-hidden="true">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
  </svg>
);

const ArrowUpRight = ({ className = "h-5 w-5", color = "#FEED01" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.2"
    className={className}
    aria-hidden="true"
  >
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

const PlusIcon = ({ className = "h-6 w-6", color = "#FEED01" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.2"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Contact form card                                                   */
/* ------------------------------------------------------------------ */
// 16px text on phones stops iOS Safari from zooming into the field.
const inputBase =
  "w-full rounded-[16.5px] border-[1.4px] border-[#E4E4E7] bg-white px-4 py-[14px] font-outfit text-[16px] text-black placeholder:text-[#6B7280] outline-none transition-colors focus:border-black sm:px-[22px] sm:py-[18px] sm:text-[17px]";

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  source: "LinkedIn",
  service: "",
  message: "",
};

function Field({ label, required, children }) {
  return (
    <label className="flex min-w-0 flex-col gap-[11px]">
      <span className="font-outfit text-[15px] font-medium text-black sm:text-[16px]">
        {label}
        {required && <span className="text-[#ED2224]"> *</span>}
      </span>
      {children}
    </label>
  );
}

function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // TODO: replace with your real endpoint
      const res = await fetch("/api/contactus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm(EMPTY_FORM);
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="relative w-full rounded-[24px] border border-[#272736] bg-white p-[clamp(20px,3.1vw,54px)]">
      <h2 className="font-rethink text-[clamp(32px,3.7vw,64px)] font-bold leading-[1.08] text-black">
        Got Ideas?
        <br />
        Let&rsquo;s team up.
      </h2>
      <p className="mt-4 max-w-[620px] font-outfit text-[16px] leading-[1.43] text-[#9CA3AF] sm:mt-6 sm:text-[18px]">
        Fill out the form below and we will tailor our response with case
        studies and timelines.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5 sm:mt-10 sm:gap-6">
        <div className="grid grid-cols-2 gap-x-7 gap-y-5 max-[640px]:grid-cols-1 sm:gap-y-6">
          <Field label="First Name" required>
            <input
              name="firstName"
              value={form.firstName}
              onChange={update}
              required
              autoComplete="given-name"
              placeholder="e.g. Alex"
              className={inputBase}
            />
          </Field>
          <Field label="Last Name">
            <input
              name="lastName"
              value={form.lastName}
              onChange={update}
              autoComplete="family-name"
              placeholder="e.g. Smith"
              className={inputBase}
            />
          </Field>
          <Field label="E-Mail Id" required>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              required
              autoComplete="email"
              inputMode="email"
              placeholder="you@company.com"
              className={inputBase}
            />
          </Field>
          <Field label="Phone Number" required>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={update}
              required
              autoComplete="tel"
              inputMode="tel"
              placeholder="+91 XXXXX XXXXX"
              className={inputBase}
            />
          </Field>
          <Field label="Company Name" required>
            <input
              name="company"
              value={form.company}
              onChange={update}
              required
              autoComplete="organization"
              placeholder="e.g. Acme Inc."
              className={inputBase}
            />
          </Field>
          <Field label="How Did You Hear About Us">
            <div className="relative">
              <select
                name="source"
                value={form.source}
                onChange={update}
                className={`${inputBase} cursor-pointer appearance-none pr-12 sm:pr-14`}
              >
                {["LinkedIn", "Google", "Instagram", "Facebook", "Referral", "Other"].map(
                  (o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  )
                )}
              </select>
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-black sm:right-5">
                <Chevron className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
            </div>
          </Field>
        </div>

        <Field label="Select Services" required>
          <div className="relative">
            <select
              name="service"
              value={form.service}
              onChange={update}
              required
              className={`${inputBase} cursor-pointer appearance-none pr-12 sm:pr-14 ${
                form.service ? "" : "text-[#6B7280]"
              }`}
            >
              <option value="" disabled>
                Select a service you need...
              </option>
              {FOOTER_SERVICES.map((s, i) => {
                /* FOOTER_SERVICES may contain plain strings OR { label, href }
                   objects. Flatten safely so React never gets an object child. */
                const label = toLabel(s);
                const value =
                  typeof s === "object" && s !== null
                    ? s.href || s.label || String(i)
                    : s;
                return (
                  <option key={`${value}-${i}`} value={value} className="text-black">
                    {label}
                  </option>
                );
              })}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-black sm:right-5">
              <Chevron className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
          </div>
        </Field>

        <Field label="Your Query / Project Scope">
          <textarea
            name="message"
            value={form.message}
            onChange={update}
            rows={4}
            placeholder="Tell us about your project goals, deliverables, timeline, or inquiry..."
            className={`${inputBase} min-h-[130px] resize-y sm:min-h-[150px]`}
          />
        </Field>

        {/* reCAPTCHA placeholder: swap with your real reCAPTCHA component */}
        <div className="inline-flex w-full items-center overflow-hidden rounded-[3px] border border-[#D1D5DB] bg-[#F9F9F9] shadow-sm">
          <span className="bg-black px-[14px] py-3 font-sans text-[11px] font-medium tracking-[0.28px] text-white">
            protected by reCAPTCHA
          </span>
          <span className="ml-auto border-l border-[#E5E7EB] bg-white px-3 py-2">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#303030" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 12a8 8 0 01-14 5.3M4 12a8 8 0 0114-5.3" />
              <path d="M18 3v4h-4M6 21v-4h4" />
            </svg>
          </span>
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className="grid h-[56px] w-[56px] shrink-0 place-items-center rounded-full border border-white bg-black shadow-sm sm:h-[69px] sm:w-[69px]">
            <PlusIcon className="h-6 w-6 sm:h-7 sm:w-7" />
          </span>
          <button
            type="submit"
            disabled={status === "sending"}
            className="h-[60px] min-w-0 flex-1 rounded-full bg-[#FEED01] px-4 font-outfit text-[16px] font-medium text-black shadow-sm transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:h-[75px] sm:text-[19px]"
          >
            {status === "sending" ? "Sending..." : "Send Us A Message"}
          </button>
        </div>

        <div aria-live="polite" role="status">
          {status === "sent" && (
            <p className="font-outfit text-[16px] text-green-600">
              Thanks! We&rsquo;ll get back to you shortly.
            </p>
          )}
          {status === "error" && (
            <p className="font-outfit text-[16px] text-[#ED2224]">
              Something went wrong. Please try again.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Get In Touch section                                                */
/* ------------------------------------------------------------------ */
function GetInTouch() {
  return (
    <section className="relative overflow-hidden bg-black pb-[clamp(40px,5vw,80px)] text-white">
      {/* soft dark glow behind the content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[5%] top-[200px] h-[358px] w-[110%] opacity-70 blur-[50px]"
        style={{
          background:
            "linear-gradient(118deg, #2D2E30 0%, #171718 4%, #060606 75%, black 100%)",
        }}
      />

      <div className="relative mx-auto max-w-[1728px] px-[clamp(16px,4.6vw,80px)] pt-[clamp(110px,11vw,190px)]">
        {/* single column up to 1180px, original two columns (548 : 936) from 1181px */}
        <div className="grid grid-cols-1 justify-between gap-[clamp(32px,4vw,80px)] min-[1181px]:grid-cols-[minmax(0,548fr)_minmax(0,936fr)]">
          {/* Left column */}
          <div className="flex min-w-0 flex-col">
            <h1 className="font-rethink text-[clamp(34px,2.2vw+22px,60px)] font-bold capitalize leading-[1.03] text-white">
              Let&apos;s Get In Touch
            </h1>
            <p className="mt-4 max-w-[548px] font-outfit text-[clamp(16px,0.4vw+14px,20px)] leading-[1.43] text-[#9CA3AF] sm:mt-6">
              Have something exciting in mind? We&apos;re all ears! Share your
              ideas, challenges or ambitions, and let&apos;s discover what we
              can create together.
            </p>

            <div className="mt-[clamp(28px,3.4vw,58px)] flex w-full max-w-[470px] flex-col gap-4 sm:gap-5">
              <div className="flex items-center gap-4 rounded-[16px] border border-[#272736] bg-[#111118] p-4 sm:p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px] border border-[#272736] bg-[#1A1A24]">
                  <PhoneIcon />
                </span>
                <div className="flex min-w-0 flex-col gap-[1.5px]">
                  <span className="font-outfit text-[12px] font-semibold uppercase tracking-[0.05em] text-[#9CA3AF]">
                    Phone Number
                  </span>
                  <a
                    href="tel:+917305940914"
                    className="break-words font-outfit text-[17px] font-semibold leading-[28px] text-white transition-colors hover:text-[#FEED01] sm:text-[18px]"
                  >
                    +91 7305 940 914
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-[16px] border border-[#272736] bg-[#111118] p-4 sm:p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px] border border-[#272736] bg-[#1A1A24]">
                  <MailIcon />
                </span>
                <div className="flex min-w-0 flex-col gap-[1.5px]">
                  <span className="font-outfit text-[12px] font-semibold uppercase tracking-[0.05em] text-[#9CA3AF]">
                    Direct Inquiries
                  </span>
                  <a
                    href="mailto:info@mindcarve.in"
                    className="break-words font-outfit text-[17px] font-semibold leading-[28px] text-white transition-colors hover:text-[#FEED01] sm:text-[18px]"
                  >
                    info@mindcarve.in
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[16px] border border-[#272736] bg-[#111118]/60 p-4 sm:p-5">
                <span className="h-[10px] w-[10px] rounded-full bg-[#34A853]" />
                <span className="font-outfit text-[14px] font-medium text-[#D1D5DB]">
                  Office Hours:
                </span>
                <span className="font-outfit text-[14px] font-medium text-[#9CA3AF]">
                  Mon - Sat: 10:00 AM - 7:00 PM IST
                </span>
              </div>
            </div>

            {/* HEAD OFFICE: label, name, then pin + address side by side.
                The pin sits in its own column, so every address line starts
                at the same left edge (hanging indent). */}
            <div className="mt-[clamp(28px,3.4vw,56px)] flex flex-col gap-3">
              <div className="flex flex-col gap-[5px]">
                <span className="font-outfit text-[clamp(16px,1.3vw,22.5px)] font-semibold uppercase tracking-[0.043em] text-[#FFE600]">
                  Head Office
                </span>
                <span className="pt-3 font-outfit text-[clamp(20px,1.45vw,25px)] font-bold leading-[1.55] text-white">
                  Mind Carve
                </span>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                {/* box is exactly one text line tall, so the pin centres on line 1 */}
                <span className="flex h-[1.63em] shrink-0 items-center text-[clamp(16px,1.3vw,22.5px)]">
                  <PinIcon className="h-[21px] w-[21px]" />
                </span>
                <p className="max-w-[470px] font-outfit text-[clamp(16px,1.3vw,22.5px)] leading-[1.63] text-[#D1D5DB]">
                  3rd Floor, KAVERI COMPLEX, 308,
                  <br className="max-[480px]:hidden" />{" "}
                  Nungambakkam High Rd, Subba Road Avenue,
                  <br className="max-[480px]:hidden" />{" "}
                  Nungambakkam, Chennai, Tamil Nadu 600034
                </p>
              </div>
            </div>

            <div className="mt-[clamp(28px,3.4vw,54px)] w-full max-w-[548px] border-t-[1.7px] border-[#272736] pt-[clamp(24px,3vw,54px)]">
              <a
                href="https://maps.google.com/?q=Mind+Carve+Kaveri+Complex+Nungambakkam+Chennai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-[20px] border-[1.7px] border-[#272736] bg-[#171722] p-5 transition-colors hover:border-[#FEED01] sm:p-6"
              >
                <span className="font-jakarta text-[18px] font-bold text-white sm:text-[20px]">
                  Open in Google Maps
                </span>
                <ArrowUpRight className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" />
              </a>
            </div>
          </div>

          {/* Right column: form */}
          <div className="relative min-w-0">
            <span className="absolute -top-[18px] right-4 z-10 inline-flex h-[35px] items-center rounded-full bg-[#FFE600] px-3 font-outfit text-[13px] font-medium text-black shadow-sm sm:text-[14px] min-[1181px]:right-0">
              PROJECT INQUIRY
            </span>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Find Us Here                                                        */
/* ------------------------------------------------------------------ */
function FindUs() {
  return (
    <section className="overflow-hidden bg-black py-[clamp(40px,5vw,90px)] text-white">
      <div className="mx-auto grid max-w-[1728px] grid-cols-1 items-center justify-between gap-[clamp(24px,4vw,80px)] px-[clamp(16px,4.6vw,80px)] min-[1181px]:grid-cols-[minmax(0,541fr)_minmax(0,1053fr)]">
        {/* Left: heading + text */}
        <div className="flex flex-col gap-5 sm:gap-8">
          <h2 className="font-outfit text-[clamp(38px,4.5vw,77px)] leading-[0.88]">
            <span className="font-light text-white">Find Us </span>
            <span className="font-semibold text-[#FEED01]">Here</span>
          </h2>
          <p className="max-w-[541px] font-outfit text-[clamp(16px,1.4vw,24px)] font-light leading-[1.64] text-white">
            Great ideas begin here. Visit our space and explore the creative
            energy.
          </p>
        </div>

        {/* Right: image + info card overlay */}
        <div className="relative w-full">
          <img
            src="/location.png"
            alt="Mind Carve location"
            loading="lazy"
            decoding="async"
            className="block h-auto w-full select-none object-contain"
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default function ContactPage() {
  return (
    <main id="top" className="overflow-x-clip bg-black">
      <GetInTouch />
      <FindUs />
    </main>
  );
}