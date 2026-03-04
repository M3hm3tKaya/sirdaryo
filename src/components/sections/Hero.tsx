"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import AnimatedGradientBg from "@/components/animations/AnimatedGradientBg";
import FloatingElements from "@/components/animations/FloatingElements";
import TextReveal from "@/components/animations/TextReveal";
import FadeInView from "@/components/animations/FadeInView";
import { easings } from "@/components/animations/variants";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated background */}
      <AnimatedGradientBg />
      <FloatingElements />
      <div className="absolute inset-0 bg-dot-grid z-[1]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          {/* Accent line */}
          <motion.div
            className="accent-line mb-8 mx-auto md:mx-0"
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ duration: 0.8, delay: 0.2, ease: easings.expo }}
          />

          {/* Title - serif display font */}
          <TextReveal
            text={t("title")}
            as="h1"
            className="font-display text-hero font-bold"
          />

          {/* Subtitle */}
          <FadeInView variant="blur" delay={0.5}>
            <p className="mt-8 text-lg sm:text-xl text-text-secondary max-w-2xl leading-relaxed">
              {t("subtitle")}
            </p>
          </FadeInView>

          {/* CTA buttons */}
          <div className="mt-12 flex flex-wrap gap-4 justify-center md:justify-start">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: easings.expo }}
            >
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-4 bg-brand text-white font-semibold rounded-xl hover:bg-brand-hover transition-all text-lg hover:shadow-[0_8px_30px_rgba(68,155,255,0.3)] hover:-translate-y-1"
              >
                {t("cta_primary")}
                <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1, ease: easings.expo }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/15 text-white font-semibold rounded-xl hover:bg-white/5 transition-all text-lg backdrop-blur-sm hover:-translate-y-1"
              >
                <MessageCircle size={20} />
                {t("cta_secondary")}
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-bg-light to-transparent z-[2]" />
    </section>
  );
}
