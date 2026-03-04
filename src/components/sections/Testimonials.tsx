"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations, useLocale } from "next-intl";
import { testimonials } from "@/data/team";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeInView from "@/components/animations/FadeInView";
import { motion, AnimatePresence } from "framer-motion";
import { easings } from "@/components/animations/variants";

export default function Testimonials() {
  const t = useTranslations("testimonials");
  const locale = useLocale();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const getQuote = (testimonial: (typeof testimonials)[0]) => {
    const key = `quote_${locale}` as keyof typeof testimonial;
    return (testimonial[key] as string) || testimonial.quote_en;
  };

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [paused, next]);

  return (
    <section className="py-28 bg-bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} accent />

        <FadeInView className="max-w-3xl mx-auto">
          <div
            className="relative p-10 md:p-14"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Teal accent line on left */}
            <div className="absolute left-0 top-8 bottom-8 w-1 bg-gradient-to-b from-accent-teal via-brand to-accent-teal rounded-full" />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: easings.expo }}
                className="pl-8"
              >
                {/* Serif italic quote */}
                <p className="font-display text-xl md:text-2xl text-white/90 leading-relaxed mb-8 italic">
                  &ldquo;{getQuote(testimonials[active])}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand to-accent-teal flex items-center justify-center text-white font-bold text-lg">
                    {testimonials[active].name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      {testimonials[active].name}
                    </p>
                    <p className="text-sm text-text-muted">
                      {testimonials[active].role},{" "}
                      {testimonials[active].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="relative w-3 h-3 rounded-full bg-border hover:bg-text-muted transition-all cursor-pointer"
              >
                {i === active && (
                  <motion.span
                    layoutId="testimonial-dot"
                    className="absolute inset-0 bg-accent-teal rounded-full"
                    style={{ width: 32 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
