"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import FadeInView from "@/components/animations/FadeInView";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  const t = useTranslations("cta");

  return (
    <section className="py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInView variant="scale">
          <div className="relative rounded-3xl overflow-hidden">
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand via-[#2d7ae0] to-accent-teal" />
            {/* Subtle pattern overlay */}
            <div className="absolute inset-0 bg-dot-grid opacity-10" />
            {/* Glow */}
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-accent-teal/20 rounded-full blur-3xl" />

            <div className="relative p-12 md:p-20 text-center">
              {/* Floating decorations */}
              <span className="absolute top-8 right-12 text-4xl font-mono text-white/[0.08] select-none hidden lg:block">
                {"{ }"}
              </span>
              <span className="absolute bottom-8 left-12 text-3xl font-mono text-white/[0.08] select-none hidden lg:block">
                {"< />"}
              </span>

              <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-5">
                {t("title")}
              </h2>
              <p className="text-white/75 text-lg max-w-xl mx-auto mb-10">
                {t("subtitle")}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-10 py-5 bg-white text-brand font-bold rounded-xl hover:bg-white/90 transition-all text-lg hover:shadow-[0_8px_30px_rgba(255,255,255,0.2)] hover:-translate-y-1"
              >
                {t("button")} <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
