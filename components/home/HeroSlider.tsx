"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GoldButton } from "@/components/ui/GoldButton";

type Slide = {
  image: string;
  alt: string;
  eyebrow: string;
  headline: string;
  sub: string;
  ctaLabel: string;
  ctaHref: string;
};

const slides: Slide[] = [
  {
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=80",
    alt: "Sports car at dusk",
    eyebrow: "No Banks. No Credit Checks.",
    headline: "Drive Off Today.",
    sub: "Buy Here, Pay Here. We finance everyone — your job is your credit.",
    ctaLabel: "View Inventory",
    ctaHref: "/inventory",
  },
  {
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=2000&q=80",
    alt: "Classic American sedan",
    eyebrow: "Quality Pre-Owned",
    headline: "Trucks. SUVs. Sedans.",
    sub: "Hand-picked, road-ready inventory under one roof in Mission, TX.",
    ctaLabel: "Shop By Price",
    ctaHref: "/inventory",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=2000&q=80",
    alt: "Modern truck on open road",
    eyebrow: "Get Approved in Minutes",
    headline: "Easy Online Credit.",
    sub: "Two-minute application. Same-day approvals. Drive off the lot today.",
    ctaLabel: "Apply Online",
    ctaHref: "/apply",
  },
];

const AUTOPLAY_MS = 6000;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setTimeout(next, AUTOPLAY_MS);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [index, paused, next]);

  const slide = slides[index];

  return (
    <section
      className="relative w-full h-[70vh] min-h-[480px] max-h-[760px] overflow-hidden bg-bg"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Hero promotions"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg/85 via-bg/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={`text-${index}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="max-w-2xl"
          >
            <p className="text-gold font-display uppercase tracking-[0.25em] text-xs sm:text-sm mb-4">
              {slide.eyebrow}
            </p>
            <h1 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-7xl leading-[0.95] tracking-tight">
              {slide.headline}
            </h1>
            <p className="mt-5 text-text-muted text-base sm:text-lg max-w-xl">
              {slide.sub}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <GoldButton href={slide.ctaHref} size="lg">
                {slide.ctaLabel}
              </GoldButton>
              <GoldButton href="/apply" variant="outline" size="lg">
                Apply Online
              </GoldButton>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={prev}
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 items-center justify-center bg-bg/60 backdrop-blur border border-border-dark text-text hover:text-gold hover:border-gold transition-colors rounded-full"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={next}
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 items-center justify-center bg-bg/60 backdrop-blur border border-border-dark text-text hover:text-gold hover:border-gold transition-colors rounded-full"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={`h-1.5 transition-all rounded-full ${
              i === index ? "w-8 bg-gold" : "w-4 bg-text/30 hover:bg-text/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
