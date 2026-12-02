"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import RecentWorksSection from "@/components/RecentWorksSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaBannerSection from "@/components/CtaBannerSection";
import FaqSection from "@/components/FaqSection";
import CarveAnimationController from "@/components/CarveAnimationController";

export default function LandingPage() {
  const [fxEnabled, setFxEnabled] = useState(false);
  const [settled, setSettled] = useState(false);
  const [landedMap, setLandedMap] = useState({});
  const [flashingMap, setFlashingMap] = useState({});
  const [activeServiceId, setActiveServiceId] = useState(null);

  const stoneWrapRef = useRef(null);
  const stoneInnerRef = useRef(null);
  const cracksRef = useRef(null);
  const glowRef = useRef(null);
  const cueRef = useRef(null);
  const cardRefs = useRef({});
  const slotRefs = useRef({});
  const flashTimersRef = useRef({});

  const registerCard = useCallback((id, el) => {
    if (el) {
      cardRefs.current[id] = el;
    } else {
      delete cardRefs.current[id];
    }
  }, []);

  const registerSlot = useCallback((id, el) => {
    if (el) {
      slotRefs.current[id] = el;
    } else {
      delete slotRefs.current[id];
    }
  }, []);

  const handleCardLandChange = useCallback((id, landed, shouldFlash) => {
    setLandedMap((prev) =>
      prev[id] === landed ? prev : { ...prev, [id]: landed }
    );

    if (shouldFlash) {
      setFlashingMap((prev) => ({ ...prev, [id]: true }));
      clearTimeout(flashTimersRef.current[id]);
      flashTimersRef.current[id] = setTimeout(() => {
        setFlashingMap((prev) => ({ ...prev, [id]: false }));
      }, 900);
      setActiveServiceId(id);
    } else if (!landed) {
      setActiveServiceId((prev) => (prev === id ? null : prev));
    }
  }, []);

  const handleSettled = useCallback(() => {
    setSettled(true);
  }, []);

  useEffect(() => {
    const timers = flashTimersRef.current;
    return () => {
      Object.values(timers).forEach((timerId) => clearTimeout(timerId));
    };
  }, []);

  return (
    <>
      <main>
        {/* First three sections (unchanged) */}
        <HeroSection
          settled={settled}
          stoneWrapRef={stoneWrapRef}
          stoneInnerRef={stoneInnerRef}
          cracksRef={cracksRef}
          glowRef={glowRef}
          cueRef={cueRef}
        />
        <ServicesSection
          fxEnabled={fxEnabled}
          landedMap={landedMap}
          flashingMap={flashingMap}
          activeServiceId={activeServiceId}
          cardRefs={cardRefs}
          onRegisterCard={registerCard}
          onRegisterSlot={registerSlot}
        />

        {/* Remaining sections from Figma */}
        <AboutSection />
        <RecentWorksSection />
        <ProcessSection />
        <TestimonialsSection />
        <CtaBannerSection />
        <FaqSection />
      </main>
      <CarveAnimationController
        stoneWrapRef={stoneWrapRef}
        stoneInnerRef={stoneInnerRef}
        cracksRef={cracksRef}
        glowRef={glowRef}
        cueRef={cueRef}
        slotRefs={slotRefs}
        onFxReady={setFxEnabled}
        onCardLandChange={handleCardLandChange}
        onSettled={handleSettled}
      />
    </>
  );
}
