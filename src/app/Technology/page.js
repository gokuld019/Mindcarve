"use client";

import { useState } from "react";
import Link from "next/link";
import { Outfit, Rethink_Sans, Plus_Jakarta_Sans } from "next/font/google";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-outfit" });
const rethink = Rethink_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-rethink" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-jakarta" });

const PLACEHOLDER_LOGO = "https://placehold.co/72x72";

// Logos live in /public/Technology. File names must match exactly (the server is case-sensitive).
const L = (file) => `/Technology/${file}`;

// Each tool: [name, description, logo URL]. Without a logo URL the placeholder is shown.
const STACKS = [
  {
    id: "strategy",
    pill: "Strategy & Branding",
    title: "Strategy & Branding",
    text: "Creative tools we use to build distinctive brand identities, develop visual concepts and create impactful brand communication.",
    rows: 3,
    tools: [
      ["Adobe Photoshop", "Image Crafting & Retouching", L("Adobe-photoshop.png")],
      ["Adobe Illustrator", "Vector Logo & Brand Systems", L("Adobe-Illustrator.png")],
      ["CorelDRAW", "Large Format & Print Precision", L("Coreldraw.png")],
      ["Adobe InDesign", "Editorial & Publication Layouts", L("Adobe-Indesign.png")],
      ["Canva Pro", "Social Assets & Rapid Collateral", L("Canva.png")],
      ["Figma", "Design Systems & Identity", L("Figma.png")],
      ["Skylum Luminar", "AI-Powered Color Grading", L("Skylum-Luminer.png")],
      ["MS Office", "Pitch Decks & Executive Docs", L("Ms-Office.png")],
      ["Blender", "3D modelling & product design", L("Blender.png")],
    ],
  },
  {
    id: "printing",
    pill: "Printing & UI Collateral",
    title: "Printing & Digital Collateral",
    text: "Design tools we use to create engaging digital assets and quality print materials that bring brand communication to life.",
    rows: 3,
    tools: [
      ["Figma", "Wireframing & UI", L("Figma.png")],
      ["Adobe XD", "Interactive Prototypes", L("Adobe-Xd.png")],
      ["Sketch", "Component Libraries", L("Sketch.png")],
      ["Adobe Photoshop", "Mockup Rendering", L("Adobe-photoshop.png")],
      ["Adobe Illustrator", "Icons & Vector Assets", L("Adobe-Illustrator.png")],
      ["InVision", "Design Collaboration", L("Invision.png")],
      ["Framer", "Interactive Web Micro-UI", L("Framer.png")],
      ["Zeplin", "Handoff Specifications", L("Zeplin.png")],
      ["LottieFiles", "Lightweight Vector Motion", L("Lottie-Files.png")],
      ["Principle", "Mobile Motion Flow", L("Principle.png")],
      ["Whimsical", "User Journey Flowcharts", L("Whimsical.png")],
    ],
  },
  {
    id: "frontend",
    pill: "Front end Development",
    title: "Front End Development",
    text: "Modern technologies we use to build responsive, intuitive and visually engaging interfaces across devices and platforms.",
    rows: 3,
    tools: [
      ["JavaScript", "Dynamic Web Interactivity", L("Javascript.png")],
      ["TypeScript", "Typed, Scalable Codebases", L("Type-Script.png")],
      ["Angular", "Enterprise Web Apps", L("Angular.png")],
      ["React JS", "Component-Driven UIs", L("React-Js.png")],
      ["Vue JS", "Progressive Interfaces", L("Vue-js.png")],
      ["Backbone JS", "Lightweight MVC Structure", L("Backbone-Js.png")],
      ["Bootstrap", "Responsive Layout Framework", L("Bootstrap.png")],
      ["HTML5", "Semantic Page Structure", L("Html5.png")],
      ["CSS3", "Modern Styling & Layout", L("Css3.png")],
      ["Tailwind CSS", "Utility-First Styling", L("Tailwindcss.png")],
      ["PHP", "Server-Rendered Pages", L("Php.png")],
    ],
  },
  {
    id: "backend",
    pill: "Back End & APIs",
    title: "Back End Development",
    text: "Reliable technologies we use to develop secure, efficient and scalable applications that support business operations.",
    rows: 2,
    tools: [
      ["Laravel", "Elegant PHP Framework", L("Laravel.png")],
      ["Node.js", "Scalable Server Runtime", L("Nodejs.png")],
      ["Express.js", "Minimal API Framework", L("Express.png")],
      ["PHP", "Server-Side Scripting", L("Php.png")],
      ["WordPress", "Content Management", L("Wordpress.png")],
      ["REST API", "Standard Service Endpoints", L("Rest-Api.png")],
      ["GraphQL", "Flexible Data Queries", L("Graphql.png")],
    ],
  },
  {
    id: "database",
    pill: "Database & Cloud",
    title: "Database Development",
    text: "Database technologies we use to organise, store and manage information with greater reliability, security and efficiency.",
    rows: 2,
    tools: [
      ["Firebase", "Realtime Cloud Database", L("Firebase.png")],
      ["PostgreSQL", "Relational Data Integrity", L("PostgreSql.png")],
      ["MongoDB", "Flexible Document Storage", L("Mongodb.png")],
      ["MySQL", "Reliable Relational Data", L("My-Sql.png")],
      ["Oracle", "Enterprise Data Management", L("Oracle.png")],
      ["SQLite", "Lightweight Embedded Storage", L("sql-Lite.png")],
      ["MS SQL Server", "Enterprise Reporting & Analytics", L("Mysql-Server.png")],
    ],
  },
  {
    id: "video",
    pill: "Video & Motion",
    title: "Video Production & Editing",
    text: "Creative tools we use to produce engaging videos, compelling visuals and dynamic motion content that tell your story.",
    rows: 3,
    tools: [
      ["Adobe Premiere Pro", "Professional Video Editing", L("Adobe-premiere-pro.png")],
      ["Adobe After Effects", "Motion Graphics & VFX", L("After-Effects.png")],
      ["Adobe Audition", "Audio Mixing & Cleanup", L("Adobe-Audition.png")],
      ["Adobe Animate", "2D Animation", L("Adobe-Animate.png")],
      ["DaVinci Resolve", "Colour Grading & Finishing", L("Davinci.png")],
      ["Adobe Photoshop", "Thumbnails & Video Stills", L("Adobe-photoshop.png")],
      ["Adobe Illustrator", "Vector Assets for Motion", L("Adobe-Illustrator.png")],
      ["Filmora", "Quick Social Edits", L("Filmora.png")],
      ["Blender", "3D modelling & product design", L("Blender.png")],
    ],
  },
];

function Arrow({ size = 24, color = "#000", sw = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />
    </svg>
  );
}

function Spark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" />
    </svg>
  );
}

function Whatsapp({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#34A853" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21l1.6-4.6A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1z" />
      <path d="M9 9c0 3 3 6 6 6l1.2-1.4-2-1-1 .6c-.8-.4-1.6-1.2-2-2l.6-1-1-2z" />
    </svg>
  );
}

export default function TechnologiesPage() {
  const [active, setActive] = useState(STACKS[0].id);

  return (
    <main className={`tt ${outfit.variable} ${rethink.variable} ${jakarta.variable}`}>
      <style>{`
        .tt { background:#000; color:#fff; font-family:var(--f-outfit),sans-serif; overflow-x:hidden; }
        .tt *, .tt *::before, .tt *::after { box-sizing:border-box; }
        .tt img { display:block; max-width:100%; }
        .tt .wrap { max-width:1728px; margin:0 auto; padding:0 80px; }
        .tt .y { color:#FEED01; }
        .tt .divider { border:0; border-top:1.3px solid #272726; margin:0; }

        /* buttons */
        .tt .btn-row { display:flex; flex-wrap:wrap; gap:16px; align-items:center; }
        .tt .pill-group { display:flex; align-items:center; gap:8px; }
        .tt .circle { width:52px; height:52px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .tt .btn { display:inline-flex; align-items:center; justify-content:center; gap:10px; padding:13px 26px; border-radius:999px; font:500 18px/26px var(--f-outfit),sans-serif; cursor:pointer; border:1px solid; text-decoration:none; }
        .tt .btn-outline { background:transparent; color:#fff; border-color:#fff; }
        .tt .btn-dark { background:#111217; color:#D1D5DB; border-color:#242634; font-weight:600; padding:16px 34px; }
        .tt .btn-white { background:#fff; color:#34A853; border-color:#242634; font-weight:600; font-size:15px; padding:15px 30px; }

        /* hero */
        .tt .hero { padding-top:110px; }
        .tt .badge { display:inline-flex; align-items:center; gap:10px; padding:5px 16px; border-radius:999px; background:rgba(255,255,255,.04); outline:1.35px solid rgba(255,255,255,.1); outline-offset:-1.35px; font:600 18px/16px var(--f-outfit),sans-serif; letter-spacing:1.2px; text-transform:uppercase; }
        .tt .badge i { width:8px; height:8px; border-radius:50%; background:#FFE600; }
        .tt .hero h1 { font:400 76px/1.12 var(--f-rethink),sans-serif; margin:24px 0 0; max-width:960px; }
        .tt .hero h1 b { font-weight:700; }
        .tt .hero p { font-size:22px; line-height:37.8px; color:#B3B3B3; max-width:830px; margin:26px 0 32px; }
        .tt .showcase { position:relative; max-width:1316px; margin:72px auto 0; height:619px; background:#171717; border-radius:31px; outline:1.3px solid rgba(255,255,255,.1); outline-offset:-1.3px; overflow:hidden; box-shadow:0 32px 64px -15px rgba(0,0,0,.25); }
        .tt .showcase > img { width:100%; height:100%; object-fit:cover; }
        .tt .showcase::after { content:""; position:absolute; right:-30px; bottom:-60px; width:247px; height:247px; border-radius:50%; background:rgba(255,230,0,.1); filter:blur(82px); }
        .tt .float { position:absolute; z-index:1; left:32px; bottom:32px; display:flex; align-items:center; gap:20px; padding:20px; background:rgba(10,10,12,.9); border-radius:21px; outline:1.3px solid rgba(255,255,255,.15); outline-offset:-1.3px; backdrop-filter:blur(15px); }
        .tt .float .ico { width:62px; height:62px; border-radius:15px; background:rgba(255,230,0,.15); outline:1.3px solid rgba(255,230,0,.3); outline-offset:-1.3px; display:flex; align-items:center; justify-content:center; }
        .tt .float b { display:block; font:700 17px/26px var(--f-outfit),sans-serif; letter-spacing:.45px; }
        .tt .float span { display:block; font:500 15px/21px var(--f-outfit),sans-serif; color:#FFE600; }

        /* pills */
        .tt .pills { display:flex; flex-wrap:wrap; justify-content:center; gap:20px; max-width:1100px; margin:64px auto 0; }
        .tt .pill { padding:14px 37px; border-radius:999px; background:#141416; outline:2.3px solid rgba(38,38,38,.8); outline-offset:-2.3px; color:#D4D4D4; font:500 21px/45px var(--f-outfit),sans-serif; text-decoration:none; transition:background .2s,color .2s; }
        .tt .pill.on { background:#FEED01; color:#000; outline:0; }
        .tt .pill:focus-visible { outline:2px solid #FEED01; outline-offset:2px; }

        /* stacks */
        .tt .stacks { display:flex; flex-direction:column; gap:60px; padding:80px 0; }
        .tt .stack { display:grid; grid-template-columns:301px 1fr; gap:30px; align-items:start; scroll-margin-top:120px; }
        .tt .stack.flip { grid-template-columns:1fr 301px; }
        .tt .stack.flip .label { order:2; text-align:right; }
        .tt .label { height:480px; padding:26px 21px 26px; background:#FFFDDD; color:#000; border-radius:16px; display:flex; flex-direction:column; justify-content:space-between; }
        .tt .label h2 { font:500 34px/36.6px var(--f-outfit),sans-serif; margin:0 0 56px; }
        .tt .label p { font:400 20px/26.9px var(--f-outfit),sans-serif; color:#6A6515; margin:0; }
        .tt .label small { font:600 16px/21px var(--f-outfit),sans-serif; text-transform:uppercase; }
        .tt .tools { display:grid; grid-template-columns:repeat(4,1fr); background:#fff; border-radius:16px; overflow:hidden; }
        .tt .cell { height:240px; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; color:#000; background:#F4F2E8; }
        .tt .cell:nth-child(8n+1), .tt .cell:nth-child(8n+3), .tt .cell:nth-child(8n+6), .tt .cell:nth-child(8n+8) { background:#F8F7EE; }
        .tt .cell img { width:72px; height:72px; border-radius:16px; object-fit:contain; margin-bottom:20px; }
        .tt .cell h3 { font:700 20.6px/31px var(--f-outfit),sans-serif; margin:0; }
        .tt .cell p { font:400 15.5px/20.6px var(--f-outfit),sans-serif; margin:5px 0 0; }

        /* cta */
        .tt .cta { text-align:center; padding:100px 0 120px; }
        .tt .cta .tag { display:inline-block; padding:7px 17px; border-radius:999px; background:#FEED01; color:#000; font:500 16px/20px var(--f-outfit),sans-serif; }
        .tt .cta h2 { font:700 61px/72px var(--f-rethink),sans-serif; max-width:700px; margin:20px auto 0; }
        .tt .cta p { font-size:20px; line-height:33.8px; color:#989898; max-width:706px; margin:28px auto 40px; }
        .tt .cta .btn-row { justify-content:center; }
        .tt .cta .circle { width:46px; height:46px; }
        .tt .cta .btn { font-size:16px; padding:12px 23px; }

        @media (max-width:1100px) {
          .tt .wrap { padding:0 32px; }
          .tt .hero h1 { font-size:56px; }
          .tt .stack, .tt .stack.flip { grid-template-columns:1fr; }
          .tt .stack.flip .label { order:0; text-align:left; }
          .tt .label { height:auto; gap:24px; }
          .tt .label h2 { margin-bottom:12px; }
          .tt .showcase { height:480px; }
          .tt .cta h2 { font-size:48px; line-height:56px; }
        }

        @media (max-width:640px) {
          .tt .wrap { padding:0 16px; }
          .tt .hero { padding-top:64px; }
          .tt .hero h1 { font-size:38px; }
          .tt .hero p { font-size:18px; line-height:30px; }
          .tt .showcase { height:340px; margin-top:48px; }
          .tt .float { left:12px; right:12px; bottom:12px; padding:14px; gap:14px; }
          .tt .pills { gap:10px; margin-top:40px; }
          .tt .pill { padding:6px 20px; font-size:16px; line-height:32px; }
          .tt .stacks { gap:40px; padding:56px 0; }
          .tt .tools { grid-template-columns:repeat(2,1fr); }
          .tt .cell { height:200px; padding:10px; }
          .tt .cell:nth-child(8n+1), .tt .cell:nth-child(8n+3), .tt .cell:nth-child(8n+6), .tt .cell:nth-child(8n+8) { background:#F4F2E8; }
          .tt .cell:nth-child(4n+1), .tt .cell:nth-child(4n+4) { background:#F8F7EE; }
          .tt .cell.empty { display:none; }
          .tt .cell h3 { font-size:17px; line-height:24px; }
          .tt .cell p { font-size:13.5px; line-height:18px; }
          .tt .cta { padding:64px 0 80px; }
          .tt .cta h2 { font-size:36px; line-height:44px; }
          .tt .cta p { font-size:17px; line-height:28px; }
        }
      `}</style>

      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <span className="badge"><i />Tools &amp; Technologies</span>
          <h1>Innovating with the Right <b className="y">Technology</b></h1>
          <p>
            Bring your ideas to life at Mind Carve, where creative minds think beyond the obvious. Explore possibilities and create impactful brands, campaigns and experiences.
          </p>
          <div className="btn-row">
            <div className="pill-group">
              <span className="circle" style={{ background: "#FEED01" }}><Arrow /></span>
              <Link href="/Career" className="btn btn-outline">Join Our Team</Link>
            </div>
            <a href="#stacks" className="btn btn-dark">
              Explore Culture &amp; Roles
              <Arrow size={17} color="#FEED01" sw={1.6} />
            </a>
          </div>

          <div className="showcase">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Tech1.png" alt="" />
            <div className="float">
              <span className="ico"><Spark /></span>
              <div>
                <b>Advanced Technology</b>
                <span>Passionate People</span>
              </div>
            </div>
          </div>

          <nav className="pills" aria-label="Technology stacks">
            {STACKS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`pill${active === s.id ? " on" : ""}`}
                onClick={() => setActive(s.id)}
              >
                {s.pill}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* STACKS */}
      <section id="stacks">
        <div className="wrap stacks">
          {STACKS.map((s, i) => {
            const cells = [...s.tools, ...Array(s.rows * 4 - s.tools.length).fill(null)];
            return (
              <div className={`stack${i % 2 ? " flip" : ""}`} id={s.id} key={s.id}>
                <div className="label">
                  <div>
                    <h2>{s.title}</h2>
                    <p>{s.text}</p>
                  </div>
                  <small>[ Stack {String(i + 1).padStart(2, "0")} ]</small>
                </div>
                <div className="tools">
                  {cells.map((t, k) =>
                    t ? (
                      <div className="cell" key={k}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={t[2] || PLACEHOLDER_LOGO} alt={t[0]} loading="lazy" />
                        <h3>{t[0]}</h3>
                        <p>{t[1]}</p>
                      </div>
                    ) : (
                      <div className="cell empty" key={k} aria-hidden="true" />
                    )
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="wrap"><hr className="divider" /></div>

      {/* CTA */}
      <section className="cta">
        <div className="wrap">
          <span className="tag">Change starts here!</span>
          <h2>Let&apos;s Build Something <span className="y">Smarter.</span></h2>
          <p>
            Have an idea to bring to life? Let&apos;s combine the right technology, creative thinking and expertise to build digital solutions that move your business forward.
          </p>
          <div className="btn-row">
            <div className="pill-group">
              <span className="circle" style={{ background: "#FEED01" }}><Arrow size={21} /></span>
              <Link href="/Contactus" className="btn btn-outline">Contact Us</Link>
            </div>
            <a href="https://wa.me/917305940914" target="_blank" rel="noopener noreferrer" className="btn btn-white">
              WhatsApp Us
              <Whatsapp />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}