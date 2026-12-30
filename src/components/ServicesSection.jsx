"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { SERVICES } from "@/data/landingData";
import ServiceCard from "@/components/ServiceCard";
import ServicesIntro from "@/components/ServicesIntro";
import WhatWeDo from "@/components/WhatWeDo";

const ROW1_SERVICES = SERVICES.filter((service) => service.row === 1);
const ROW2_SERVICES = SERVICES.filter((service) => service.row === 2);

/* Page link for each service (key = service id in landingData) */
const SERVICE_LINKS = {
  "Branding": "/Services/branding-agency-chennai/",
  "Marketing": "/Services/marketing-agency-chennai/",
  "SEO": "/Services/seo-agency-chennai/",
  "Creative Works": "/Services/creative-agency-chennai/",
  "Development": "/Services/web-development-chennai/",
  "Advertising": "/Services/advertising-agency-chennai/",
};

/* Same breakpoint as the 2-column phone layout below */
const PHONE_QUERY = "(max-width: 720px)";

export default function ServicesSection({
  fxEnabled,
  landedMap,
  flashingMap,
  activeServiceId,
  cardRefs,
  onRegisterCard,
  onRegisterSlot,
}) {
  const router = useRouter();
  const [hoveredServiceId, setHoveredServiceId] = useState(null);

  const handleHoverEnd = useCallback(() => setHoveredServiceId(null), []);

  const handleSelectService = useCallback(
    (id) => {
      const cardEl = cardRefs.current[id];
      if (!cardEl) return;
      const r = cardEl.getBoundingClientRect();
      window.scrollTo({
        top: window.scrollY + r.top + r.height / 2 - window.innerHeight * 0.55,
        behavior: "smooth",
      });
    },
    [cardRefs]
  );

  /* Phones only: tapping a card opens its page. Larger screens do nothing here. */
  const handleCardTap = useCallback(
    (id) => {
      const href = SERVICE_LINKS[id];
      if (href && window.matchMedia(PHONE_QUERY).matches) router.push(href);
    },
    [router]
  );

  /* The wrapper uses `contents`, so it adds no box and the grid layout is unchanged */
  const renderCard = (service) => (
    <div
      key={service.id}
      className="contents max-[720px]:cursor-pointer"
      onClick={() => handleCardTap(service.id)}
    >
      <ServiceCard
        service={service}
        fxEnabled={fxEnabled}
        isLanded={Boolean(landedMap[service.id])}
        isFlashing={Boolean(flashingMap[service.id])}
        isHighlighted={hoveredServiceId === service.id}
        onRegisterCard={onRegisterCard}
        onRegisterSlot={onRegisterSlot}
      />
    </div>
  );

  return (
    <section
      id="services"
      className="mx-auto max-w-[1728px] px-[clamp(16px,4.6vw,80px)] pb-[clamp(48px,6vw,110px)] pt-[clamp(32px,4vw,64px)]"
    >
      {/*
        Phones (<=720px): this wrapper becomes ONE 2-column grid and the two row
        wrappers below use `contents`, so all 6 cards flow together as 3 rows of 2.
        Order on phones: intro -> 6 cards -> "What We Do" list.
        Above 720px nothing changes: two separate rows as before.
      */}
      <div className="max-[720px]:grid max-[720px]:grid-cols-2 max-[720px]:items-stretch max-[720px]:gap-3">
        {/* ROW 1 */}
        <div className="grid grid-cols-[1fr_1fr_1fr_1.42fr] items-start gap-[clamp(14px,1.3vw,22px)] max-[1100px]:grid-cols-3 max-[1100px]:gap-4 max-[720px]:contents">
          {ROW1_SERVICES.map(renderCard)}

          <div className="max-[1100px]:col-span-full max-[720px]:order-last max-[720px]:mt-6">
            <WhatWeDo
              services={SERVICES}
              activeServiceId={activeServiceId}
              onHoverStart={setHoveredServiceId}
              onHoverEnd={handleHoverEnd}
              onSelectService={handleSelectService}
            />
          </div>
        </div>

        {/* ROW 2 */}
        <div className="mt-[clamp(40px,4.8vw,82px)] grid grid-cols-[1.5fr_1fr_1fr_1fr] items-stretch gap-x-[clamp(16px,1.6vw,28px)] max-[1100px]:grid-cols-3 max-[1100px]:gap-x-4 max-[1100px]:gap-y-[30px] max-[720px]:contents">
          <div className="flex max-[1100px]:col-span-full max-[720px]:order-first max-[720px]:mb-4">
            <ServicesIntro />
          </div>

          {ROW2_SERVICES.map(renderCard)}
        </div>
      </div>
    </section>
  );
}