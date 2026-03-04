"use client";

import { useTranslations } from "next-intl";
import { stats } from "@/data/stats";
import CountUp from "@/components/animations/CountUp";
import FadeInView from "@/components/animations/FadeInView";

export default function Stats() {
  const t = useTranslations("stats");

  return (
    <section className="section-gradient py-28 relative overflow-hidden">
      {/* Subtle dot grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInView variant="blur" className="text-center mb-16">
          <h2 className="font-display text-display font-bold text-white">{t("title")}</h2>
        </FadeInView>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <FadeInView key={stat.key} delay={i * 0.12}>
              <div className="glass-card rounded-2xl p-8 text-center">
                <div className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-white/70 font-medium text-sm">{t(stat.key)}</p>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
