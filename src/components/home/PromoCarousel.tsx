"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { promoSlides } from "@/lib/services";
import { useHydrated } from "@/hooks/useHydrated";

function SlideContent({ slide }: { slide: (typeof promoSlides)[number] }) {
  return (
    <>
      <p className="text-sm font-medium text-white/80">Featured</p>
      <h2 className="mt-2 max-w-xl text-2xl font-bold sm:text-3xl">{slide.title}</h2>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
        {slide.subtitle}
      </p>
      <Link
        href={slide.href}
        className="mt-6 inline-flex rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-sbi-blue-dark transition hover:bg-blue-50"
      >
        Learn more
      </Link>
    </>
  );
}

export function PromoCarousel() {
  const hydrated = useHydrated();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!hydrated) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % promoSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [hydrated]);

  const slide = promoSlides[index];

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl shadow-lg">
        {hydrated ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
              className={`bg-gradient-to-r ${slide.gradient} px-6 py-12 text-white sm:px-10 sm:py-14`}
            >
              <SlideContent slide={slide} />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div
            className={`bg-gradient-to-r ${promoSlides[0].gradient} px-6 py-12 text-white sm:px-10 sm:py-14`}
          >
            <SlideContent slide={promoSlides[0]} />
          </div>
        )}

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {promoSlides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-white" : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => setIndex((prev) => (prev - 1 + promoSlides.length) % promoSlides.length)}
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/20 p-2 text-white backdrop-blur hover:bg-black/30"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setIndex((prev) => (prev + 1) % promoSlides.length)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/20 p-2 text-white backdrop-blur hover:bg-black/30"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
