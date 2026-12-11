import Link from "next/link";
import { SERVICES_DATA, SERVICE_SLUGS } from "@/data/servicesData";

export const metadata = {
  title: "Our Services | Mind Carve",
  description:
    "Branding, marketing, SEO, creative works, development and advertising from one integrated team in Chennai.",
};

export default function ServicesIndex() {
  return (
    <main className="min-h-screen bg-black px-6 pb-24 pt-[clamp(150px,11vw,200px)] text-white">
      <div className="mx-auto max-w-[1100px]">
        <h1 className="font-['Rethink_Sans',sans-serif] text-5xl font-bold [text-wrap:balance] max-[640px]:text-4xl">
          Our <span className="text-[#FEED01]">Services</span>
        </h1>
        <p className="mt-4 max-w-[640px] text-lg text-[#A3A3A3] [text-wrap:pretty]">
          Six services, one integrated team. Pick the one you need or combine them.
        </p>

        <ul className="mt-12 grid list-none gap-4 p-0 sm:grid-cols-2">
          {SERVICE_SLUGS.map((slug, i) => {
            const s = SERVICES_DATA[slug];
            return (
              <li key={slug}>
                <Link
                  href={`/Services/${slug}`}
                  className="flex h-full flex-col items-start rounded-[24px] border border-white/10 bg-[#111217] p-8 text-left transition-colors duration-200 hover:border-[#FEED01]"
                >
                  <span className="text-sm text-[#FEED01]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-2 text-2xl font-semibold [text-wrap:balance]">{s.label}</h2>
                  <p className="mt-3 line-clamp-4 text-[#A3A3A3] [text-wrap:pretty]">{s.hero.text}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}