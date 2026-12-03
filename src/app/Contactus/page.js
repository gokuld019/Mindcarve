"use client";

import { useState } from "react";
import { FOOTER_SERVICES } from "@/data/landingData";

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

/* ------------------------------------------------------------------ */
/* Contact form card                                                   */
/* ------------------------------------------------------------------ */
const inputBase =
  "w-full rounded-[16.5px] border-[1.4px] border-[#E4E4E7] bg-white px-[22px] py-[18px] font-outfit text-[17px] text-black placeholder:text-[#6B7280] outline-none transition-colors focus:border-black";

function Field({ label, required, children }) {
  return (
    <label className="flex flex-col gap-[11px]">
      <span className="font-outfit text-[16px] font-medium text-black">
        {label}
        {required && <span className="text-[#ED2224]"> *</span>}
      </span>
      {children}
    </label>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    source: "LinkedIn",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // TODO: replace with your real endpoint
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        source: "LinkedIn",
        service: "",
        message: "",
      });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="relative w-full rounded-[24px] border border-[#272736] bg-white p-[clamp(24px,3.1vw,54px)]">
      <h2 className="font-rethink text-[clamp(36px,3.7vw,64px)] font-bold leading-[1.08] text-black">
        Got Ideas?
        <br />
        Let&rsquo;s team up.
      </h2>
      <p className="mt-6 max-w-[620px] font-outfit text-[18px] leading-[1.43] text-[#9CA3AF]">
        Fill out the form below and we will tailor our response with case
        studies and timelines.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-x-7 gap-y-6 max-[640px]:grid-cols-1">
          <Field label="First Name" required>
            <input
              name="firstName"
              value={form.firstName}
              onChange={update}
              required
              placeholder="e.g. Alex"
              className={inputBase}
            />
          </Field>
          <Field label="Last Name">
            <input
              name="lastName"
              value={form.lastName}
              onChange={update}
              placeholder="e.g. Smith"
              className={inputBase}
            />
          </Field>
          <Field label="Email Id" required>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              required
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
              placeholder="e.g. Acme Inc."
              className={inputBase}
            />
          </Field>
          <Field label="How Did you here About Us">
            <select
              name="source"
              value={form.source}
              onChange={update}
              className={inputBase}
            >
              {["LinkedIn", "Google", "Instagram", "Facebook", "Referral", "Other"].map(
                (o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                )
              )}
            </select>
          </Field>
        </div>

        <Field label="Select Services" required>
          <div className="relative">
            <select
              name="service"
              value={form.service}
              onChange={update}
              required
              className={`${inputBase} appearance-none pr-14 ${
                form.service ? "" : "text-[#6B7280]"
              }`}
            >
              <option value="" disabled>
                Select a service you need...
              </option>
              {FOOTER_SERVICES.map((s) => (
                <option key={s} value={s} className="text-black">
                  {s}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-black">
              <Chevron className="h-6 w-6" />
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
            className={`${inputBase} min-h-[150px] resize-y`}
          />
        </Field>

        {/* reCAPTCHA placeholder: swap with your real reCAPTCHA component */}
        <div className="inline-flex w-full items-center overflow-hidden rounded-[3px] border border-[#D1D5DB] bg-[#F9F9F9] shadow-sm">
          <span className="bg-black px-[14px] py-3 font-sans text-[11px] font-medium tracking-[0.28px] text-white">
            protected by reCAPTCHA
          </span>
          <span className="border-l border-[#E5E7EB] bg-white px-3 py-2">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="#303030" aria-hidden="true">
              <path d="M12 1L4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-4z" />
            </svg>
          </span>
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className="grid h-[69px] w-[69px] shrink-0 place-items-center rounded-full border border-white bg-black shadow-sm">
            <ArrowUpRight className="h-6 w-6" />
          </span>
          <button
            type="submit"
            disabled={status === "sending"}
            className="h-[75px] flex-1 rounded-full bg-[#FEED01] font-outfit text-[19px] font-medium text-black shadow-sm transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send Us A Message"}
          </button>
        </div>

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
      </form>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Get In Touch section                                                */
/* ------------------------------------------------------------------ */
function GetInTouch() {
  return (
    <section className="relative overflow-hidden bg-black pb-[clamp(48px,5vw,80px)] text-white">
      {/* soft dark glow behind the content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[5%] top-[200px] h-[358px] w-[110%] opacity-70 blur-[50px]"
        style={{
          background:
            "linear-gradient(118deg, #2D2E30 0%, #171718 4%, #060606 75%, black 100%)",
        }}
      />

      <div className="relative mx-auto max-w-[1728px] px-[clamp(20px,4.6vw,80px)] pt-[clamp(140px,11vw,190px)]">
        <div className="grid grid-cols-[minmax(0,548px)_minmax(0,936px)] justify-between gap-[clamp(32px,4vw,80px)] max-[1180px]:grid-cols-1">
          {/* Left column */}
          <div className="flex flex-col">
            <span className="font-outfit text-[18px] font-semibold uppercase leading-[1.15] text-[#FFE600]">
              Connect Directly
            </span>
            <h1 className="mt-6 font-rethink text-[clamp(40px,3.5vw,60px)] font-bold capitalize leading-[1.03] text-white">
              Let&apos;s Get In Touch
            </h1>
            <p className="mt-6 max-w-[548px] font-outfit text-[20px] leading-[1.43] text-[#9CA3AF]">
              Have something exciting in mind? We&apos;re all ears! Share your
              ideas, challenges or ambitions, and let&apos;s discover what we
              can create together.
            </p>

            <div className="mt-[clamp(32px,3.4vw,58px)] flex max-w-[470px] flex-col gap-5">
              <div className="flex items-center gap-4 rounded-[16px] border border-[#272736] bg-[#111118] p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px] border border-[#272736] bg-[#1A1A24]">
                  <PhoneIcon />
                </span>
                <div className="flex flex-col gap-[1.5px]">
                  <span className="font-outfit text-[12px] font-semibold uppercase tracking-[0.05em] text-[#9CA3AF]">
                    Phone Number
                  </span>
                  <a
                    href="tel:+917305940914"
                    className="font-outfit text-[18px] font-semibold leading-[28px] text-white transition-colors hover:text-[#FEED01]"
                  >
                    +91 7305 940 914
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-[16px] border border-[#272736] bg-[#111118] p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px] border border-[#272736] bg-[#1A1A24]">
                  <MailIcon />
                </span>
                <div className="flex flex-col gap-[1.5px]">
                  <span className="font-outfit text-[12px] font-semibold uppercase tracking-[0.05em] text-[#9CA3AF]">
                    Direct Inquiries
                  </span>
                  <a
                    href="mailto:info@mindcarve.in"
                    className="font-outfit text-[18px] font-semibold leading-[28px] text-white transition-colors hover:text-[#FEED01]"
                  >
                    info@mindcarve.in
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 rounded-[16px] border border-[#272736] bg-[#111118]/60 p-5">
                <span className="h-[10px] w-[10px] rounded-full bg-[#34A853]" />
                <span className="font-outfit text-[14px] font-medium text-[#D1D5DB]">
                  Office Hours:
                </span>
                <span className="font-outfit text-[14px] font-medium text-[#9CA3AF]">
                  Mon - Sat: 10:00 AM - 7:00 PM IST
                </span>
              </div>
            </div>

            <div className="mt-[clamp(32px,3.4vw,56px)] flex flex-col gap-3">
              <div className="flex flex-col gap-[5px]">
                <span className="font-outfit text-[clamp(18px,1.3vw,22.5px)] font-semibold uppercase tracking-[0.043em] text-[#FFE600]">
                  Head Office
                </span>
                <span className="pt-3 font-outfit text-[clamp(20px,1.45vw,25px)] font-bold leading-[1.55] text-white">
                  MindCarve
                </span>
              </div>
              <PinIcon className="h-[21px] w-[21px]" />
              <p className="max-w-[470px] font-outfit text-[clamp(17px,1.3vw,22.5px)] leading-[1.63] text-[#D1D5DB]">
                3rd Floor, KAVERI COMPLEX, 308,
                <br />
                Nungambakkam High Rd, Subba Road Avenue,
                <br />
                Nungambakkam, Chennai, Tamil Nadu 600034
              </p>
            </div>

            <div className="mt-[clamp(32px,3.4vw,54px)] max-w-[548px] border-t-[1.7px] border-[#272736] pt-[clamp(24px,3vw,54px)]">
              <a
                href="https://maps.google.com/?q=Mind+Carve+Kaveri+Complex+Nungambakkam+Chennai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-[20px] border-[1.7px] border-[#272736] bg-[#171722] p-6 transition-colors hover:border-[#FEED01]"
              >
                <span className="font-jakarta text-[20px] font-bold text-white">
                  Open in Google Maps
                </span>
                <ArrowUpRight className="h-8 w-8" />
              </a>
            </div>
          </div>

          {/* Right column: form */}
          <div className="relative">
            <span className="absolute -top-[18px] right-0 z-10 inline-flex h-[35px] items-center rounded-full bg-[#FFE600] px-3 font-outfit text-[14px] font-medium text-black shadow-sm max-[1180px]:right-4">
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
    <section className="overflow-hidden bg-black py-[clamp(48px,5vw,90px)] text-white">
      <div className="mx-auto grid max-w-[1728px] grid-cols-[minmax(0,541px)_minmax(0,1053px)] items-center justify-between gap-[clamp(24px,4vw,80px)] px-[clamp(20px,4.6vw,80px)] max-[1180px]:grid-cols-1">
        {/* Left: heading + text */}
        <div className="flex flex-col gap-8">
          <h2 className="font-outfit text-[clamp(44px,4.5vw,77px)] leading-[0.88]">
            <span className="font-light text-white">Find Us </span>
            <span className="font-semibold text-[#FEED01]">Here</span>
          </h2>
          <p className="max-w-[541px] font-outfit text-[clamp(18px,1.4vw,24px)] font-light leading-[1.64] text-white">
            Great ideas begin here. Visit our space and explore the creative
            energy.
          </p>
        </div>

        {/* Right: image + info card overlay */}
        <div className="relative w-full">
          <img
            src="/location.png"
            alt="Mind Carve location"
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
    <main id="top" className="bg-black">
      <GetInTouch />
      <FindUs />
    </main>
  );
}