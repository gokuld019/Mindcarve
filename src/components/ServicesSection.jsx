"use client";

import { useState } from "react";
import { SERVICES } from "@/data/landingData";
import ServiceCard from "@/components/ServiceCard";
import ServicesIntro from "@/components/ServicesIntro";
import WhatWeDo from "@/components/WhatWeDo";

const ROW1_SERVICES = SERVICES.filter((service) => service.row === 1);
const ROW2_SERVICES = SERVICES.filter((service) => service.row === 2);

export default function ServicesSection({
  fxEnabled,
  landedMap,
  flashingMap,
  activeServiceId,
  cardRefs,
  onRegisterCard,
  onRegisterSlot,
}) {
  const [hoveredServiceId, setHoveredServiceId] = useState(null);

  const handleSelectService = (id) => {
    const cardEl = cardRefs.current[id];
    if (!cardEl) return;
    const r = cardEl.getBoundingClientRect();
    window.scrollTo({
      top: window.scrollY + r.top + r.height / 2 - window.innerHeight * 0.55,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="services"
      className="mx-auto max-w-[1728px] px-[clamp(20px,4.6vw,80px)] pb-[clamp(60px,6vw,110px)] pt-[clamp(40px,4vw,64px)]"
    >
      <div className="grid grid-cols-[1fr_1fr_1fr_1.42fr] items-start gap-[22px] max-[1100px]:grid-cols-3 max-[720px]:grid-cols-2 max-[720px]:gap-[14px]">
        {ROW1_SERVICES.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            fxEnabled={fxEnabled}
            isLanded={Boolean(landedMap[service.id])}
            isFlashing={Boolean(flashingMap[service.id])}
            isHighlighted={hoveredServiceId === service.id}
            onRegisterCard={onRegisterCard}
            onRegisterSlot={onRegisterSlot}
          />
        ))}

        <WhatWeDo
          services={SERVICES}
          activeServiceId={activeServiceId}
          onHoverStart={setHoveredServiceId}
          onHoverEnd={() => setHoveredServiceId(null)}
          onSelectService={handleSelectService}
        />
      </div>

      <div className="mt-[clamp(50px,4.8vw,82px)] grid grid-cols-[1.5fr_1fr_1fr_1fr] items-stretch gap-x-[28px] max-[1100px]:grid-cols-3 max-[1100px]:gap-y-[30px] max-[720px]:grid-cols-2 max-[720px]:gap-[14px]">
        <ServicesIntro />

        {ROW2_SERVICES.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            fxEnabled={fxEnabled}
            isLanded={Boolean(landedMap[service.id])}
            isFlashing={Boolean(flashingMap[service.id])}
            isHighlighted={hoveredServiceId === service.id}
            onRegisterCard={onRegisterCard}
            onRegisterSlot={onRegisterSlot}
          />
        ))}
      </div>
    </section>
  );
}
