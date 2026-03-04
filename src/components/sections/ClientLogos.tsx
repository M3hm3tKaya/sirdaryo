"use client";

import { useTranslations } from "next-intl";
import { CLIENT_LOGOS } from "@/lib/constants";
import FadeInView from "@/components/animations/FadeInView";

export default function ClientLogos() {
  const t = useTranslations("clients");

  return (
    <section className="section-light py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <FadeInView>
          <p className="text-center text-text-dark-muted text-sm uppercase tracking-widest font-medium">
            {t("title")}
          </p>
        </FadeInView>
      </div>
      <div className="relative marquee-container">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-bg-light to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-bg-light to-transparent z-10" />
        <div className="flex animate-marquee whitespace-nowrap">
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, i) => (
            <div
              key={i}
              className="mx-12 flex items-center justify-center opacity-50 hover:opacity-90 hover:scale-105 transition-all duration-300"
            >
              <div className="w-32 h-12 bg-black/[0.04] rounded-xl flex items-center justify-center text-text-dark-secondary text-sm font-semibold border border-black/[0.04]">
                {logo.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
