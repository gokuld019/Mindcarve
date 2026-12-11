// app/terms-and-conditions/page.js
// Header & footer are intentionally NOT included – render them in your layout.
// Requires the "Outfit" font (e.g. via next/font/google in app/layout.js) and Tailwind CSS.

/* eslint-disable @next/next/no-img-element */

const Y = ({ children }) => <span className="text-[#FEED01]">{children}</span>;

/* ---------- shared wrappers ---------- */
const WRAP =
  "mx-auto w-full max-w-[1728px] px-[clamp(16px,4.6vw,80px)]";

const BODY =
  "font-light text-white text-[clamp(16px,1.52vw,26.31px)] leading-[1.85] lg:leading-[2.27]";

function Card({ title, children, titleClass = "" }) {
  return (
    <section className="w-full rounded-[clamp(20px,2.04vw,35px)] border-2 border-[#FEED01] bg-[rgba(255,253,221,0.10)] px-[clamp(20px,3.56vw,62px)] py-[clamp(24px,3.4vw,59px)]">
      <h2
        className={`mb-[clamp(10px,1.2vw,20px)] font-medium leading-tight text-white text-[clamp(22px,2.2vw,38px)] ${titleClass}`}
      >
        {title}
      </h2>
      <div className={BODY}>{children}</div>
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="space-y-0">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 sm:gap-4">
          <span className="mt-[0.95em] h-[6px] w-[6px] shrink-0 rounded-full bg-[#FEED01] sm:mt-[1.05em] lg:mt-[1.2em]" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- icons (contact card) ---------- */
const PinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
    <path
      d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"
      stroke="#FEED01"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="10" r="2.6" stroke="#FEED01" strokeWidth="1.8" />
  </svg>
);
const MailIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" stroke="#FEED01" strokeWidth="1.8" />
    <path d="m3.5 7 8.5 6.5L20.5 7" stroke="#FEED01" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const PhoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
    <path
      d="M5 3.5h3.5l1.7 4.6-2.2 1.4a11 11 0 0 0 5.5 5.5l1.4-2.2 4.6 1.7V18a2.5 2.5 0 0 1-2.7 2.5C9.9 20 4 14.1 3.5 6.2A2.5 2.5 0 0 1 5 3.5Z"
      stroke="#FEED01"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

/* ---------- page ---------- */
export const metadata = {
  title: "Terms, Conditions & Regulations | Mind Carve",
  description:
    "Please read these Terms & Conditions carefully before accessing or using the Mind Carve website.",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="relative overflow-hidden bg-black font-[Outfit,sans-serif] text-white">
     

      <div className={`${WRAP} relative`}>
        {/* ---------- HERO ---------- */}
        <header className="pt-[clamp(110px,12.3vw,213px)]">
          <span className="inline-flex items-center gap-[10px] rounded-full border border-white/10 bg-white/[0.04] px-4 py-[6px]">
            <span className="h-2 w-2 rounded-full bg-[#FFE600]" />
            <span className="text-[clamp(12px,1.04vw,18px)] font-semibold uppercase leading-4 tracking-[0.6px] text-white">
              Important Information
            </span>
          </span>

          <h1 className="mt-[clamp(14px,1.2vw,20px)] font-bold leading-[1.3] text-[clamp(36px,4.4vw,76px)]">
            Terms, <Y>Conditions &amp; Regulations</Y>
          </h1>

          <p className="mt-[clamp(8px,0.7vw,12px)] max-w-[780px] font-normal text-[#B3B3B3] text-[clamp(15px,1.27vw,22px)] leading-[1.5]">
            Please read these Terms &amp; Conditions carefully before accessing or
            using the Mind Carve website.
          </p>
        </header>

        {/* ---------- BANNER CARD ---------- */}
        <div className="relative mt-[clamp(40px,6.8vw,118px)] overflow-hidden rounded-[clamp(16px,1.4vw,24px)] border border-[#262633] bg-[#101016] p-[clamp(12px,3.76vw,65px)]">
          <div className="pointer-events-none absolute -top-[10%] right-[-4%] h-[clamp(200px,30vw,514px)] w-[clamp(200px,30vw,514px)] rounded-full bg-[rgba(255,230,0,0.10)] blur-[100px]" />
          <div className="pointer-events-none absolute bottom-[-10%] left-[-7%] h-[clamp(200px,30vw,514px)] w-[clamp(200px,30vw,514px)] rounded-full bg-[rgba(59,130,246,0.05)] blur-[100px]" />
          <img
            src="/Terms-condition.png"
            alt="Mind Carve terms and conditions"
            className="relative aspect-[1438/810] w-full rounded-[clamp(10px,1vw,18px)] object-cover"
          />
        </div>

        {/* divider */}
        <hr className="my-[clamp(28px,3.5vw,60px)] border-0 border-t border-[#272726]" />

        {/* ---------- TERMS CARDS ---------- */}
        <div className="flex flex-col gap-[clamp(16px,3.3vw,57px)]">
          <Card title="Introduction">
            <p>
              Welcome to Mind Carve (&quot;Mind Carve,&quot; &quot;we,&quot;
              &quot;us,&quot; or &quot;our&quot;), a creative and marketing
              agency offering branding, advertising, digital marketing and web
              solutions.
            </p>
            <p className="mt-2 lg:mt-0">
              By accessing our website (mindcarve.in), submitting an enquiry or
              engaging our services, you (&quot;Client,&quot; &quot;Visitor&quot;
              or &quot;User&quot;) agree to these Terms &amp; Conditions. Please
              read them carefully before proceeding.
            </p>
          </Card>

          <Card title="Definitions">
            <p><Y>Agency</Y> refers to Mind Carve and its authorised representatives.</p>
            <p><Y>Client</Y> refers to any individual, business or organisation engaging our services.</p>
            <p><Y>Services</Y> refers to branding, advertising, marketing, SEO, social media marketing, website development and creative services.</p>
            <p><Y>Website</Y> refers to mindcarve.in and its associated digital platforms.</p>
            <p><Y>Deliverables</Y> refers to the creative, digital and marketing outputs agreed upon for a project.</p>
          </Card>

          <Card title="Scope of Services">
            <p>Mind Carve provides creative and marketing solutions, including:</p>
            <p><Y>Marketing Strategy</Y> – Brand positioning and marketing planning.</p>
            <p><Y>Creative Advertising</Y> – Advertising concepts and campaign development.</p>
            <p><Y>Digital Marketing</Y> – SEO, social media marketing and paid campaigns.</p>
            <p><Y>Branding</Y> – Brand identity and visual communication.</p>
            <p><Y>Website Design &amp; Development</Y> – Website creation and digital solutions.</p>
            <p><Y>Creative Works</Y> – Graphic design, content and promotional materials.</p>
            <p>All services are subject to project requirements, availability and mutual agreement.</p>
          </Card>

          <Card title="Project Enquiries & Engagement">
            <p className="text-[clamp(17px,1.74vw,30px)]">
              Submitting an enquiry through our website does not guarantee
              project acceptance. A professional engagement begins once the
              project scope, deliverables, fees and timelines are mutually
              agreed upon through a proposal, quotation or written confirmation.
            </p>
          </Card>

          <Card title="Client Responsibilities">
            <p>Clients are expected to:</p>
            <List
              items={[
                "Provide accurate business information and required materials.",
                "Share necessary website, social media and advertising account access.",
                "Provide timely feedback, approvals and project inputs.",
                "Ensure supplied content and assets are legally authorised for use.",
                "Review and approve deliverables before publication or launch.",
                "Complete payments within the agreed timelines.",
              ]}
            />
            <p>Delays in client inputs or approvals may affect project schedules.</p>
          </Card>

          <Card title="Payments & Fees">
            <p>Project fees and payment schedules will be communicated through the relevant proposal or invoice.</p>
            <List
              items={[
                "Payments must be made within the agreed period.",
                "Additional work outside the approved scope may incur extra charges.",
                "Third-party expenses, advertising budgets and software subscriptions may be charged separately.",
                "Refunds and cancellations will be handled according to the agreed project terms.",
              ]}
            />
          </Card>

          <Card title="Revisions & Approvals">
            <p>
              Revision limits will be specified in the project agreement.
              Requests involving major changes to approved concepts or creative
              direction may be treated as additional work.
            </p>
            <p className="mt-2 lg:mt-0">
              Clients are responsible for reviewing and approving final
              deliverables before publication, printing or deployment.
            </p>
          </Card>

          <Card title="Intellectual Property Rights">
            <p>
              All original content, designs, graphics, branding and materials on
              the Mind Carve website belong to Mind Carve or their respective
              owners. Unauthorised reproduction or commercial use is prohibited.
              Ownership of final project deliverables will be transferred
              according to the agreed project terms, generally after full
              payment. Mind Carve retains ownership of its existing tools,
              methods, resources and unused creative concepts.
            </p>
            <p className="mt-2 lg:mt-0">
              Third-party assets remain subject to their respective licensing
              conditions.
            </p>
          </Card>

          <Card title="Portfolio & Project Showcasing">
            <p>
              Mind Carve may display completed projects, designs, campaigns and
              other publicly released work in its portfolio, website and social
              media platforms to showcase its capabilities.
            </p>
            <p className="mt-2 lg:mt-0">
              Confidential or unpublished client materials will not be disclosed
              without appropriate permission.
            </p>
          </Card>

          <Card title="Digital Marketing Disclaimer">
            <p>
              Mind Carve provides SEO, social media marketing, advertising and
              other digital marketing services to improve online visibility and
              brand performance.
            </p>
            <p className="mt-2 lg:mt-0">
              However, we do not guarantee specific search rankings, website
              traffic, leads, conversions or sales. Results may vary depending
              on search engine algorithms, competition, audience behaviour and
              third-party platform policies.
            </p>
          </Card>

          <Card title="Third-Party Services">
            <p>
              Our services may involve external platforms, tools and
              applications, including search engines, social media networks,
              advertising platforms and hosting providers.
            </p>
            <p className="mt-2 lg:mt-0">
              Mind Carve is not responsible for third-party service
              interruptions, policy changes, account restrictions or technical
              issues beyond our control.
            </p>
          </Card>

          <Card title="Confidentiality & Data Protection">
            <p>
              Mind Carve takes reasonable steps to protect confidential business
              information shared during project engagements. Client information
              will be used for the agreed professional purposes and will not be
              disclosed without authorisation, except where required by law.
            </p>
            <p className="mt-2 lg:mt-0">
              Personal information submitted through our website will be handled
              according to our Privacy Policy.
            </p>
          </Card>

          <Card title="Website Use & Content">
            <p>
              All information on mindcarve.in is provided for general
              informational purposes. While we make reasonable efforts to
              maintain accurate and updated content, we do not guarantee
              uninterrupted website availability or error-free information.
            </p>
            <p className="mt-2 lg:mt-0">
              Users must not misuse the website, attempt unauthorised access or
              reproduce its content without permission.
            </p>
          </Card>

          <Card title="Limitation of Liability">
            <p>
              Mind Carve shall not be held responsible for indirect losses,
              business interruptions or damages arising from the use of our
              website or services, including issues caused by third-party
              platforms or circumstances beyond our reasonable control, to the
              extent permitted by applicable law.
            </p>
          </Card>

          <Card title="Governing Law & Jurisdiction">
            <p>
              These Terms &amp; Conditions are governed by the laws of India. Any
              disputes arising from these terms or our services shall be subject
              to the jurisdiction of the competent courts in{" "}
              <strong className="font-bold">[City, Tamil Nadu, India]</strong>.
            </p>
          </Card>
        </div>

        {/* divider */}
        <hr className="my-[clamp(28px,3.5vw,60px)] border-0 border-t border-[#272726]" />

        {/* ---------- AMENDMENTS & CONTACT ---------- */}
        <section className="relative overflow-hidden rounded-[clamp(20px,2vw,34.59px)] border border-[rgba(255,230,0,0.3)] bg-[linear-gradient(90deg,#14141C_0%,#1A1A24_50%,#121218_100%)] p-[clamp(22px,4vw,69px)] shadow-[0_36px_72px_-17px_rgba(0,0,0,0.25)]">
          <div className="pointer-events-none absolute -right-[8%] top-[10%] h-[clamp(220px,26.7vw,461px)] w-[clamp(220px,26.7vw,461px)] rounded-full bg-[rgba(255,230,0,0.15)] blur-[90px]" />

          <div className="relative grid gap-[clamp(28px,4vw,64px)] md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h2 className="font-semibold leading-[1.1] text-[clamp(28px,3.01vw,52px)]">
                Amendments &amp; <Y>Contact Information</Y>
              </h2>
              <p className="mt-[clamp(10px,0.7vw,12px)] max-w-[830px] text-[#D1D5DB] text-[clamp(15px,1.39vw,24px)] leading-[1.45]">
                Mind Carve reserves the right to update these Terms &amp;
                Conditions whenever necessary. Changes will be published on this
                page with the revised date.
              </p>
            </div>

            <div>
              <h3 className="mb-[clamp(14px,1.2vw,20px)] font-semibold text-[#FEED01] text-[clamp(20px,1.79vw,30.86px)]">
                Get In Touch
              </h3>
              <ul className="space-y-[clamp(12px,1vw,18px)] text-white text-[clamp(15px,1.2vw,20.75px)] leading-[1.6]">
                <li className="flex items-start gap-3">
                  <PinIcon />
                  <span>
                    308, 3rd Floor, Kaveri Complex, Sterling Road, Nungambakkam,
                    Chennai - 600034.
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <MailIcon />
                  <a href="mailto:info@mindcarve.in" className="break-all hover:text-[#FEED01]">
                    info@mindcarve.in
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <PhoneIcon />
                  <a href="tel:+917305940914" className="hover:text-[#FEED01]">
                    +91 7 305 940 914
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <div className="h-[clamp(40px,4.6vw,80px)]" />
      </div>
    </main>
  );
}