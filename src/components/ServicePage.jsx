"use client";

import { useState } from "react";

/* ---------- Page template ----------
   All content comes from the `data` prop (see src/data/servicesData.js).
   The design/CSS is identical for every service page.
*/


/* ---------- Icons for the "Why choose us" cards ----------
   Each card picks its icon from `v.icon` (optional field in servicesData),
   otherwise it is matched from the card title, so every service gets
   a related icon without touching the data file. */

const VICONS = {
  compass: (<><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></>),
  network: (<><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6" /></>),
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  layers: (<><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></>),
  search: (<><circle cx="11" cy="11" r="7" /><path d="M21 21l-5-5M8 13v-2M11 13V8M14 13v-3" /></>),
  cart: (<><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M3 4h3l2.5 11h9.5l2-8H7" /></>),
  chart: <path d="M3 20h18M6 20v-7M11 20V5M16 20v-9" />,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  shield: (<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></>),
  trend: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  code: (<><path d="M8 7l-5 5 5 5" /><path d="M16 7l5 5-5 5" /><path d="M14 4l-4 16" /></>),
  target: (<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>),
  megaphone: (<><path d="M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1z" /><path d="M15 9a4 4 0 010 6" /><path d="M18 6.5a8 8 0 010 11" /></>),
  play: (<><circle cx="12" cy="12" r="9" /><path d="M10 8.5l5 3.5-5 3.5z" /></>),
  users: (<><circle cx="9" cy="8" r="3.5" /><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" /><path d="M16 4.5a3.5 3.5 0 010 7M18 14c2.5.6 4 2.5 4 6" /></>),
  pin: (<><path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>),
  globe: (<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  pen: (<><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.6 7.6" /><circle cx="11" cy="11" r="1.5" /></>),
  bulb: (<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z" /></>),
  spark: <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" />,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
};

// order matters: more specific topics first
const ICON_RULES = [
  [/integrat|collaborat|unified|end-to-end|all-in-one|one roof/, "network"],
  [/seo|search|keyword|rank|organic|visibility/, "search"],
  [/strateg|plan|research|roadmap|consult|insight/, "compass"],
  [/communicat|messag|content|copy|voice|email/, "chat"],
  [/collateral|print|stationery|brochure|packag|catalog/, "layers"],
  [/commerce|shop|store|sales|checkout/, "cart"],
  [/analytic|report|data|track|measur|roi|result|conversion/, "chart"],
  [/speed|fast|load|optimi[sz]/, "bolt"],
  [/secur|maintenance|support|reliab|trust|quality/, "shield"],
  [/scal|growth|evolution|long-term/, "trend"],
  [/code|develop|software|\bweb|\bapps?\b|responsive|\bcms\b|\bapi\b|technology|tech\b/, "code"],
  [/\bads?\b|advertis|campaign|reach|audience|target|ppc|media buy/, "target"],
  [/market|promot|lead|funnel|outreach|brand awareness/, "megaphone"],
  [/video|motion|film|animat|reel|edit/, "play"],
  [/social|communit|influenc/, "users"],
  [/local|chennai|location|\bmap/, "pin"],
  [/global|worldwide|international/, "globe"],
  [/time|turnaround|deadline|deliver/, "clock"],
  [/identity|logo|visual|design|brand|creative|\bui\b|\bux\b|graphic|illustrat|typograph|colou?r/, "pen"],
  [/idea|innovat|concept|inspir/, "bulb"],
];
const ICON_FALLBACK = ["spark", "star", "bulb", "trend", "shield", "globe"];

function pickIcon(v, i) {
  if (v.icon && VICONS[v.icon]) return v.icon;
  const text = `${v.title || ""} ${v.tag || ""}`.toLowerCase();
  for (const [re, name] of ICON_RULES) if (re.test(text)) return name;
  return ICON_FALLBACK[i % ICON_FALLBACK.length];
}

function VIcon({ name, size = 28, color = "#FFE600", sw = 1.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {VICONS[name]}
    </svg>
  );
}

export default function ServicePage({ data }) {
  const { hero, services, partners, stats, process, values, cta, faqs } = data;

  const [step, setStep] = useState(1);
  const [faq, setFaq] = useState(2);

  return (
    <>
      <style>{css}</style>
      <main className="mc">
        {/* Hero */}
        <section className="wrap hero">
          <span className="pill">
            <b />
            {hero.pill}
          </span>
          <h1>
            <em>{hero.highlight}</em> {hero.rest}
          </h1>
          <div className="hero-row">
            <p className="hero-p">{hero.text}</p>
            <div className="hero-btns">
              <a href="/contact" className="lets">
                <span className="dot" />
                <span className="ring">Let’s Connect</span>
              </a>
              <a href="/portfolio" className="btn-d">
                Explore Our Works <i className="arrow" />
              </a>
            </div>
          </div>
        </section>

        {/* Service marquee */}
        <section className="marq">
          <div className="track">
            {[...services.items, ...services.items].map(([t, d, img], i) => (
              <article className="mcard" key={i} style={{ marginTop: i % 2 ? 67 : 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${services.folder}/${img}`} alt={t} loading="lazy" />
                <div className="shade" />
                <div className="cap">
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Partners / stats */}
        <section className="wrap partners">
          <h2>
            Trusted by our <em>Partners</em>
          </h2>
          <p className="sub">{partners}</p>
          <div className="stats">
            {stats.map(([n, l]) => (
              <div key={l} className="stat">
                <strong>
                  <em>{n.replace("+", "")}</em>+
                </strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="process">
          <div className="wrap">
            <div className="head dark-text">
              <span className="eyebrow dark">{process.eyebrow}</span>
              <h2>
                {process.before} <em>{process.highlight}</em>
              </h2>
              <p>{process.text}</p>
            </div>
            <div className="proc-grid">
              <ol className="steps">
                {process.steps.map((s, i) => (
                  <li key={s.title} className={step === i ? "act" : ""}>
                    <button onClick={() => setStep(i)} aria-expanded={step === i}>
                      <span className="num">{i + 1}</span>
                      <span className="st">
                        <b>{s.title}</b>
                        {step === i && <small>{s.text}</small>}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              <div className="proc-media">
                {process.steps.map((s, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={s.title}
                    src={s.img}
                    alt={step === i ? s.title : ""}
                    aria-hidden={step !== i}
                    className={step === i ? "on" : ""}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why choose us */}
        <section className="wrap why">
          <span className="eyebrow y">Our Value</span>
          <h2>
            Why <em>Choose</em> Us?
          </h2>
          <p className="sub c">
            {values.intro.before}
            <b>{values.intro.bold}</b>
            {values.intro.after}
          </p>
          <div className="bento">
            {values.items.map((v, idx) => (
              <div
                key={v.title}
                className={`vcard ${v.highlight ? "hl" : ""} ${v.wide ? "wide" : ""} ${
                  v.center ? "ctr" : ""
                }`}
              >
                {v.center ? (
                  <>
                    <div className="bigicon"><VIcon name={pickIcon(v, idx)} size={40} color="#000" sw={1.7} /></div>
                    <h3 className="inter">{v.title}</h3>
                    <p>{v.text}</p>
                    <span className="wpill">{v.pill}</span>
                  </>
                ) : (
                  <>
                    <div>
                      <div className="icon"><VIcon name={pickIcon(v, idx)} /></div>
                      <h3>{v.title}</h3>
                      <p>{v.text}</p>
                    </div>
                    <div className="foot">
                      <span>{v.tag}</span>
                      {v.right && <span className="r">{v.right}</span>}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="wrap cta">
          <span className="chip">Change starts here!</span>
          <h2>
            {cta.before}
            <em>{cta.highlight}</em>
            {cta.after}
          </h2>
          <p>{cta.text}</p>
          <div className="cta-btns">
            <a href="/contact" className="lets">
              <span className="dot" />
              <span className="ring">Contact Us</span>
            </a>
            <a
              href="https://wa.me/917305940914"
              target="_blank"
              rel="noreferrer"
              className="btn-w"
            >
              WhatsApp Us
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#34A853" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 21l1.6-4.6A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1z" />
                <path d="M9 9c0 3 3 6 6 6l1.2-1.4-2-1-1 .6c-.8-.4-1.6-1.2-2-2l.6-1-1-2z" />
              </svg>
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="wrap faq">
          <div className="faq-l">
            <h2>
              Have Questions?
              <br />
              We’re Here To Help
            </h2>
            <div className="ask">
              <div className="wave">👋</div>
              <h4>Still have questions?</h4>
              <p>
                Whether it's about the program, accommodation, or anything in between —
                we're happy to help.
              </p>
              <a href="/contact" className="ask-row">
                Contact Us <i className="go" />
              </a>
            </div>
          </div>
          <div className="faq-r">
            {faqs.map((f, i) => {
              const open = faq === i;
              return (
                <div key={f.q} className={`item ${open ? "open" : ""}`}>
                  <button onClick={() => setFaq(open ? -1 : i)} aria-expanded={open}>
                    <span>{f.q}</span>
                    <i className="tg">{open ? "−" : "+"}</i>
                  </button>
                  {open && (
                    <div className="ans">
                      <p>{f.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
}

/* ---------- Styles ---------- */

const css = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Rethink+Sans:wght@400;600;700&family=Inter:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;700&display=swap');

.mc{--y:#FEED01;--y2:#FFE600;--card:#111217;--line:#242634;--mut:#A3A3A3;--bh:56px;
  background:#000;color:#fff;font-family:'Outfit',sans-serif;overflow-x:hidden}
.mc *{box-sizing:border-box;margin:0;padding:0}
.mc a{color:inherit;text-decoration:none}
.mc button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-align:left}
.mc h1,.mc h2{font-family:'Rethink Sans',sans-serif;font-weight:700}
.mc em{font-style:normal;color:var(--y)}
.mc h1,.mc h2,.mc h3{text-wrap:balance}
.mc p,.mc small{text-wrap:pretty}
.wrap{max-width:1728px;margin:0 auto;padding:0 80px}

/* shared */
.mc .btn-d{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:var(--bh);background:var(--card);border:1px solid var(--line);color:#D1D5DB;
  border-radius:60px;padding:0 33px;font-weight:600;font-size:18px;line-height:1;white-space:nowrap}
.mc .btn-w{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:var(--bh);background:#fff;color:#34A853;border-radius:60px;padding:0 30px;font-weight:600;font-size:16px;line-height:1;white-space:nowrap}
.arrow{width:10px;height:10px;border-top:2px solid var(--y);border-right:2px solid var(--y);transform:rotate(45deg)}
.lets{display:inline-flex;align-items:center;gap:8px}
.lets .dot{flex:none;width:var(--bh);height:var(--bh);border-radius:50%;background:var(--y);position:relative}
.lets .dot:after{content:"";position:absolute;inset:0;margin:auto;width:10px;height:10px;border-top:2px solid #000;border-right:2px solid #000;transform:rotate(45deg) translate(-2px,2px)}
.lets .ring{display:inline-flex;align-items:center;height:var(--bh);border:1px solid #fff;border-radius:60px;padding:0 26px;font-size:18px;font-weight:500;line-height:1;white-space:nowrap}
.eyebrow{display:block;font-size:18px;font-weight:600;text-transform:uppercase}
.eyebrow.y{color:var(--y2)}
.eyebrow.dark{color:#000}
.sub{color:var(--mut);font-size:22px;font-weight:300;line-height:1.6}
.sub.c{text-align:center;max-width:718px;margin:16px auto 0}
.sub b{font-weight:700}

/* hero */
.hero{padding-top:clamp(150px,11vw,200px);position:relative}
.hero:before{content:"";position:absolute;left:-90px;right:-90px;top:-10px;height:358px;
  background:linear-gradient(118deg,#2D2E30 0%,#171718 4%,#060606 75%,#000 100%);filter:blur(50px);z-index:0}
.hero>*{position:relative;z-index:1}
.pill{display:inline-flex;align-items:center;gap:11px;height:30px;padding:0 16px;border-radius:999px;
  background:rgba(255,255,255,.04);outline:1px solid rgba(255,255,255,.1);font-weight:600;font-size:16px;text-transform:uppercase;letter-spacing:1.2px}
.pill b{width:8px;height:8px;border-radius:50%;background:var(--y2)}
.hero h1{font-size:clamp(40px,4.05vw,70px);line-height:1.15;margin-top:16px;max-width:900px}
.hero-row{display:grid;grid-template-columns:auto minmax(0,720px);justify-content:space-between;align-items:center;gap:40px;margin-top:48px}
.hero-p{margin:0;text-align:left;color:var(--mut);font-size:clamp(17px,1.15vw,22px);line-height:1.65}
.hero-btns{display:flex;gap:16px;flex-wrap:wrap;align-items:center;order:-1}

/* marquee */
.marq{overflow:hidden;padding:60px 0 20px}
.track{display:flex;gap:48px;width:max-content;animation:mq 60s linear infinite}
.mcard{position:relative;width:435px;height:320px;flex:none;border-radius:20px;overflow:hidden}
.mcard img{width:100%;height:100%;object-fit:cover;display:block}
.shade{position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.8),transparent 60%)}
.cap{position:absolute;left:0;right:0;bottom:24px;text-align:center;padding:0 40px}
.cap p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.cap h3{font-size:24px;font-weight:600}
.cap p{font-size:16px;margin-top:6px}
@keyframes mq{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.track{animation:none}}

/* partners */
.partners{text-align:center;padding-top:100px}
.partners h2{font-size:70px;font-weight:400}
.partners h2 em{font-weight:700}
.partners .sub{font-size:26px;margin-top:10px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:40px;margin-top:100px;text-align:left;align-items:start}
.stat{padding-left:24px;border-left:1px solid;border-image:linear-gradient(180deg,#fff,var(--y)) 1}
.stat:first-child{border:0;padding-left:0}
.stat strong{display:block;font-size:70px;font-weight:600;line-height:104px}
.stat span{font-size:32px}

/* process */
.process{background:#fff;color:#000;margin-top:140px;padding:60px 0 80px}
.head{text-align:center}
.head h2{font-size:76px;font-weight:400;line-height:74px;max-width:902px;margin:8px auto 0}
.head h2 em{font-weight:700}
.head p{color:#303030;font-size:22px;font-weight:300;max-width:763px;margin:28px auto 0}
.proc-grid{display:grid;grid-template-columns:1fr 752px;gap:60px;margin-top:60px;align-items:start}
.steps{list-style:none;max-width:656px}
.steps li{border-bottom:1px solid #E1E1E1}
.steps li button{width:100%;display:flex;align-items:flex-start;gap:24px;padding:36px 0}
.num{flex:none;width:58px;height:58px;border-radius:50%;border:1px solid var(--y);display:grid;place-items:center;font-family:'Rethink Sans',sans-serif;font-size:26px}
.st b{display:block;font-size:36px;font-weight:600;font-family:'Rethink Sans',sans-serif;line-height:58px}
.st small{display:block;font-size:20px;line-height:1.5;color:rgba(179,179,179,.9);margin-top:8px;max-width:444px}
.steps li.act{background:linear-gradient(90deg,#1F1D00,#000);border-left:3px solid var(--y);border-radius:0 24px 24px 0;border-bottom-color:transparent;margin:0 0 -1px}
.steps li.act button{padding:36px 25px;color:#fff}
.steps li.act .st b{font-family:'Outfit',sans-serif;font-weight:400}
.proc-media{position:relative;width:100%;aspect-ratio:752/727;border-radius:29px;overflow:hidden;background:#111217}
.proc-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .5s ease}
.proc-media img.on{opacity:1}
@media (prefers-reduced-motion:reduce){.proc-media img{transition:none}}

/* why */
.why{padding-top:60px}
.why .eyebrow{text-align:center}
.why h2{text-align:center;font-size:64px;font-weight:600;line-height:62px;margin-top:6px}
.bento{display:grid;grid-template-columns:repeat(3,1fr);gap:31px;margin-top:60px}
.vcard{background:var(--card);border:1px solid var(--line);border-radius:31px;padding:41px;min-height:382px;
  display:flex;flex-direction:column;justify-content:space-between}
.vcard.hl{background:linear-gradient(147deg,#111217,#161720);border-color:rgba(255,230,0,.3)}
.vcard.wide{grid-column:2 / span 2;background:linear-gradient(90deg,#111217,#0B0C10 50%,#161720)}
.vcard:nth-child(4){grid-column:1;grid-row:2}
.vcard.wide{grid-row:2}
.vcard.ctr{align-items:center;justify-content:center;text-align:center}
.icon{width:62px;height:62px;border-radius:15px;background:rgba(255,230,0,.1);border:1px solid var(--y2);margin-bottom:30px;display:grid;place-items:center}
.vcard h3{font-size:26px;font-weight:600;text-transform:uppercase;line-height:36px}
.vcard h3.inter{font-family:'Inter',sans-serif;font-size:23px;text-transform:none;font-weight:700}
.vcard p{margin-top:14px;font-size:18px;line-height:29px;color:#9CA3AF}
.vcard.hl p{color:#D1D5DB}
.vcard.wide p{max-width:867px}
.foot{display:flex;justify-content:space-between;align-items:center;padding-top:30px;font-family:'Inter',sans-serif;font-size:15px;font-weight:600;text-transform:uppercase;letter-spacing:.8px;color:#6B7280}
.vcard.hl .foot,.foot .r{color:var(--y2)}
.foot .r{font-family:'Outfit',sans-serif;font-size:18px}
.bigicon{width:83px;height:83px;border-radius:21px;background:var(--y2);box-shadow:0 0 52px -13px rgba(255,230,0,.5);margin-bottom:20px;display:grid;place-items:center}
.wpill{margin-top:20px;background:#fff;color:#000;border-radius:999px;padding:5px 15px;font-size:16px}

/* cta: everything centred; heading wide enough for two balanced lines */
.cta{display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:110px;margin-top:110px;border-top:1px solid #272726}
.chip{display:inline-block;background:var(--y);color:#000;border-radius:999px;padding:6px 17px;font-size:16px;font-weight:500}
.cta h2{font-size:61px;line-height:65px;width:100%;max-width:980px;margin:18px auto 0;text-align:center;text-wrap:balance}
.cta p{color:#989898;font-size:20px;line-height:34px;width:100%;max-width:658px;margin:30px auto 0;text-align:center}
.cta-btns{display:flex;gap:14px;justify-content:center;align-items:center;flex-wrap:wrap;margin-top:40px;width:100%}
.cta{--bh:52px}
.cta .lets .ring{font-size:16px;padding:0 24px}

/* faq */
.faq{display:grid;grid-template-columns:495px 1fr;gap:42px;padding-top:80px;margin-top:100px;border-top:1px solid #272726;padding-bottom:100px;border-bottom:1px solid #272726}
.faq h2{font-size:52px;line-height:76px}
.ask{margin-top:40px;max-width:482px;border:1px solid var(--y);border-radius:35px;padding:35px;background:#000}
.wave{width:57px;height:57px;border-radius:50%;background:#F1F3F9;display:grid;place-items:center;font-size:22px}
.ask h4{font-size:22px;font-weight:600;margin-top:24px}
.ask p{font-size:15px;line-height:25px;margin-top:12px}
.ask-row{display:flex;justify-content:space-between;align-items:center;margin-top:30px;font-size:15px;font-weight:600}
.go{width:48px;height:48px;border-radius:50%;background:var(--y);position:relative}
.go:after{content:"";position:absolute;inset:0;margin:auto;width:9px;height:9px;border-top:2px solid #000;border-right:2px solid #000;transform:rotate(45deg) translate(-2px,2px)}
.faq-r{display:flex;flex-direction:column;gap:16px}
.item{background:#fff;color:#000;border:1px solid rgba(235,235,235,.8);border-radius:21px;overflow:hidden}
.item.open{box-shadow:0 1px 3px rgba(0,0,0,.05)}
.item button{width:100%;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:26px 37px;font-size:22px;font-weight:500;line-height:1.4}
.tg{flex:none;width:42px;height:42px;border-radius:50%;background:#000;color:var(--y);display:grid;place-items:center;font-style:normal;font-size:24px}
.ans{padding:10px 37px 37px}
.ans p{color:#404040;font-size:19px;line-height:32px}

/* breakpoints */
@media (max-width:1100px){
  .wrap{padding:0 32px}
  .hero h1{max-width:none}
  .hero-row{grid-template-columns:1fr;align-items:start}
  .hero-p{margin:0}
  .hero-btns{order:0}
  .stats{grid-template-columns:repeat(2,1fr)}
  .proc-grid,.faq{grid-template-columns:1fr}
  .head h2{font-size:56px;line-height:58px}
  .bento{grid-template-columns:1fr 1fr}
  .vcard.wide,.vcard:nth-child(4){grid-column:auto;grid-row:auto}
  .vcard.wide{grid-column:1 / -1}
}
@media (max-width:640px){
  .wrap{padding:0 20px}
  .hero{padding-top:128px}
  .partners h2{font-size:40px}
  .partners .sub,.stat span{font-size:18px}
  .stat strong{font-size:48px;line-height:64px}
  .head h2,.why h2,.cta h2,.faq h2{font-size:36px;line-height:42px}
  .head p,.sub,.hero-p{font-size:17px;line-height:28px}
  .mcard{width:300px;height:230px}
  .st b{font-size:26px}
  .bento{grid-template-columns:1fr}
  .vcard.wide{grid-column:auto}
  .vcard{padding:28px;min-height:0}
  .item button{padding:20px;font-size:18px}
  .ans{padding:6px 20px 24px}
}
`;