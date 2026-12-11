// app/privacy-policy/page.js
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

/* paragraphs with a small gap on < lg screens (same as terms page) */
function P({ children, className = "" }) {
  return <p className={`mt-2 first:mt-0 lg:mt-0 ${className}`}>{children}</p>;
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
const GlobeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
    <circle cx="12" cy="12" r="9" stroke="#FEED01" strokeWidth="1.8" />
    <path
      d="M3 12h18M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9Z"
      stroke="#FEED01"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

/* ---------- page ---------- */
export const metadata = {
  title: "Privacy Policy | Mind Carve",
  description:
    "Learn how Mind Carve collects, uses, stores and protects your personal and business information.",
};

export default function PrivacyPolicyPage() {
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
            Privacy <Y>Policy</Y>
          </h1>

          <p className="mt-[clamp(8px,0.7vw,12px)] max-w-[780px] font-normal text-[#B3B3B3] text-[clamp(15px,1.27vw,22px)] leading-[1.5]">
            Last Updated: 3 December 2026
          </p>
        </header>

        {/* ---------- BANNER CARD ---------- */}
        <div className="relative mt-[clamp(40px,6.8vw,118px)] overflow-hidden rounded-[clamp(16px,1.4vw,24px)] border border-[#262633] bg-[#101016] p-[clamp(12px,3.76vw,65px)]">
          <div className="pointer-events-none absolute -top-[10%] right-[-4%] h-[clamp(200px,30vw,514px)] w-[clamp(200px,30vw,514px)] rounded-full bg-[rgba(255,230,0,0.10)] blur-[100px]" />
          <div className="pointer-events-none absolute bottom-[-10%] left-[-7%] h-[clamp(200px,30vw,514px)] w-[clamp(200px,30vw,514px)] rounded-full bg-[rgba(59,130,246,0.05)] blur-[100px]" />
          <img
            src="/privacy-policy.png"
            alt="Mind Carve privacy policy"
            className="relative aspect-[1438/810] w-full rounded-[clamp(10px,1vw,18px)] object-cover"
          />
        </div>

        {/* divider */}
        <hr className="my-[clamp(28px,3.5vw,60px)] border-0 border-t border-[#272726]" />

        {/* ---------- POLICY CARDS ---------- */}
        <div className="flex flex-col gap-[clamp(16px,3.3vw,57px)]">
          <Card title="Introduction">
            <P>
              At Mind Carve, we respect your privacy and are committed to
              protecting the personal and business information you share with
              us. This Privacy Policy explains how we collect, use, store and
              protect information when you visit our website, submit an enquiry
              or engage our services.
            </P>
            <P>
              By using our website or services, you agree to the practices
              described in this policy.
            </P>
          </Card>

          <Card title="Definitions">
            <P>
              <Y>Company</Y> – &quot;Mind Carve&quot;, &quot;we&quot;,
              &quot;us&quot; or &quot;our&quot; refers to Mind Carve and its
              authorised representatives.
            </P>
            <P>
              <Y>User</Y> – &quot;User&quot;, &quot;you&quot; or &quot;your&quot;
              refers to any individual, business or organisation accessing our
              website or engaging our services.
            </P>
            <P>
              <Y>Platform</Y> – &quot;Website&quot; or &quot;Platform&quot;
              refers to mindcarve.in and associated digital platforms.
            </P>
            <P>
              <Y>Services</Y> – &quot;Services&quot; refers to branding,
              creative advertising, marketing strategy, digital marketing, SEO,
              social media marketing, website design and development, and other
              creative solutions offered by Mind Carve.
            </P>
          </Card>

          <Card title="Information We Collect">
            <P>
              We may collect personal and business information when you contact
              us, submit an enquiry, request a proposal or engage our services.
            </P>
            <P>This information may include:</P>
            <List
              items={[
                "Name, email address and contact number.",
                "Company name, business details and designation.",
                "Project requirements, preferences and business objectives.",
                "Website and social media account information shared for project execution.",
                "Billing details and transaction-related information.",
                "Communication, feedback and information shared through enquiry forms, emails or other channels.",
              ]}
            />
            <P>
              We may also collect technical information such as IP address,
              browser type, device information, pages visited and website usage
              data.
            </P>
          </Card>

          <Card title="How We Use Your Information">
            <P>The information collected may be used to:</P>
            <List
              items={[
                "Respond to enquiries and business requests.",
                "Understand your requirements and prepare project proposals.",
                "Provide and manage our creative and marketing services.",
                "Communicate project updates, approvals and deliverables.",
                "Process payments and maintain business records.",
                "Improve our website, services and user experience.",
                "Share relevant service updates and business communications.",
                "Analyse website performance and visitor behaviour.",
                "Comply with applicable legal and regulatory requirements.",
              ]}
            />
          </Card>

          <Card title="Consent">
            <P>
              By submitting your information through our website or
              communicating with Mind Carve, you consent to the collection and
              use of your information for the purposes described in this Privacy
              Policy.
            </P>
            <P>
              You may withdraw your consent or request changes to your
              information by contacting us. However, certain information may
              need to be retained to fulfil contractual, legal or business
              obligations.
            </P>
          </Card>

          <Card title="Cookies & Tracking Technologies">
            <P>
              Our website may use cookies and similar technologies to improve
              browsing experiences, understand visitor behaviour and analyse
              website performance.
            </P>
            <P>
              We may use third-party tools such as Google Analytics, Google Ads
              and other marketing platforms to understand website traffic and
              measure campaign performance, where configured.
            </P>
            <P>
              These tools may collect information such as IP address, device
              details, browser information, pages visited and interactions with
              the website.
            </P>
            <P>
              You can manage or disable cookies through your browser settings.
              However, certain website features may not function as intended.
            </P>
          </Card>

          <Card title="Log Data">
            <P>
              When you visit our website, certain information may automatically
              be collected by our servers. This may include your IP address,
              browser type, operating system, access times, pages visited and
              referring website.
            </P>
            <P>
              We use this information to monitor website performance, identify
              technical issues, understand visitor activity and improve our
              digital services.
            </P>
          </Card>

          <Card title="Information Sharing & Third-Party Services">
            <P>Mind Carve does not sell personal information to third parties.</P>
            <P>
              We may share relevant information with trusted service providers
              who assist us in operating our website, managing projects,
              processing payments, analysing performance or delivering our
              services.
            </P>
            <P>
              This may include hosting providers, analytics tools, advertising
              platforms, software providers and other project-related partners.
            </P>
            <P>
              Information may also be disclosed where required by law or
              necessary to protect our legal rights and business interests.
            </P>
          </Card>

          <Card title="Confidentiality & Data Security">
            <P>
              We take reasonable administrative and technical measures to
              protect the information shared with us against unauthorised
              access, misuse, loss or disclosure.
            </P>
            <P>
              Client information, project details, business strategies and other
              confidential materials are handled with appropriate care and used
              for the agreed professional purposes.
            </P>
            <P>
              However, no online transmission or electronic storage method can
              be guaranteed to be completely secure.
            </P>
          </Card>

          <Card title="Updating or Removing Personal Information">
            <P>
              If you wish to update, correct or request the removal of your
              personal information, you may contact us through our official
              email address.
            </P>
            <P>
              We will make reasonable efforts to address your request, subject
              to applicable legal, contractual and record-retention
              requirements.
            </P>
          </Card>

          <Card title="Third-Party Links">
            <P>
              Our website may contain links to external websites, social media
              platforms or third-party services. Mind Carve is not responsible
              for the privacy practices, content or security of these external
              platforms.
            </P>
            <P>
              We recommend reviewing their respective privacy policies before
              sharing personal information.
            </P>
          </Card>

          <Card title="Data Retention">
            <P>
              We retain personal and business information only for as long as
              necessary to fulfil the purposes outlined in this policy, complete
              project obligations, maintain business records or comply with
              applicable laws.
            </P>
            <P>
              Certain information may be retained for a longer period where
              legally required.
            </P>
          </Card>

          <Card title="Changes to This Privacy Policy">
            <P>
              Mind Carve reserves the right to update this Privacy Policy
              whenever necessary. Any changes will be published on this page
              with the revised date.
            </P>
            <P>
              We encourage visitors and clients to review this page
              periodically to stay informed about how their information is
              handled.
            </P>
          </Card>

          <Card title="Jurisdiction">
            <P>
              This Privacy Policy is governed by the laws of India. Any disputes
              arising in connection with this policy shall be subject to the
              jurisdiction of the competent courts at{" "}
              <strong className="font-bold">[City, Tamil Nadu, India]</strong>.
            </P>
          </Card>
        </div>

        {/* divider */}
        <hr className="my-[clamp(28px,3.5vw,60px)] border-0 border-t border-[#272726]" />

        {/* ---------- CONTACT INFORMATION ---------- */}
        <section className="relative overflow-hidden rounded-[clamp(20px,2vw,34.59px)] border border-[rgba(255,230,0,0.3)] bg-[linear-gradient(90deg,#14141C_0%,#1A1A24_50%,#121218_100%)] p-[clamp(22px,4vw,69px)] shadow-[0_36px_72px_-17px_rgba(0,0,0,0.25)]">
          <div className="pointer-events-none absolute -right-[8%] top-[10%] h-[clamp(220px,26.7vw,461px)] w-[clamp(220px,26.7vw,461px)] rounded-full bg-[rgba(255,230,0,0.15)] blur-[90px]" />

          <div className="relative grid gap-[clamp(28px,4vw,64px)] md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h2 className="font-semibold leading-[1.1] text-[clamp(28px,3.01vw,52px)]">
                Contact <Y>Information</Y>
              </h2>
              <p className="mt-[clamp(10px,0.7vw,12px)] max-w-[830px] text-[#D1D5DB] text-[clamp(15px,1.39vw,24px)] leading-[1.45]">
                For questions, concerns or requests regarding this Privacy
                Policy, please contact us.
              </p>
              <p className="mt-[clamp(10px,0.7vw,12px)] max-w-[830px] text-[#D1D5DB] text-[clamp(15px,1.39vw,24px)] leading-[1.45]">
                By using our website or services, you acknowledge that you have
                read and understood this Privacy Policy.
              </p>
            </div>

            <div>
              <h3 className="mb-[clamp(14px,1.2vw,20px)] font-semibold text-[#FEED01] text-[clamp(20px,1.79vw,30.86px)]">
                Mind Carve
              </h3>
              <ul className="space-y-[clamp(12px,1vw,18px)] text-white text-[clamp(15px,1.2vw,20.75px)] leading-[1.6]">
                <li className="flex items-center gap-3">
                  <GlobeIcon />
                  <a
                    href="https://mindcarve.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all hover:text-[#FEED01]"
                  >
                    https://mindcarve.in/
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MailIcon />
                  <a href="mailto:info@mindcarve.in" className="break-all hover:text-[#FEED01]">
                    info@mindcarve.in
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <PinIcon />
                  <span>
                    308, 3rd Floor, Kaveri Complex, Sterling Road, Nungambakkam,
                    Chennai 600034.
                  </span>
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