"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import FadeInView from "@/components/animations/FadeInView";
import StaggerGrid, { StaggerItem } from "@/components/animations/StaggerGrid";
import { motion } from "framer-motion";
import { BookOpen, Home, Users, ArrowRight, Briefcase } from "lucide-react";
import { easings } from "@/components/animations/variants";

const cultureItems = [
  { icon: BookOpen, color: "text-brand", bg: "bg-brand/10", borderAccent: "border-brand/20" },
  { icon: Home, color: "text-accent-teal", bg: "bg-accent-teal/10", borderAccent: "border-accent-teal/20" },
  { icon: Users, color: "text-accent-orange", bg: "bg-accent-orange/10", borderAccent: "border-accent-orange/20" },
];

export default function CareerPage() {
  const t = useTranslations("career");

  return (
    <div>
      {/* Hero - dark */}
      <div className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t("title")} subtitle={t("subtitle")} accent />
        </div>
      </div>

      {/* Culture - light section with colored cards */}
      <div className="section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView className="text-center mb-12">
            <h3 className="font-display text-2xl font-bold text-text-dark">{t("culture_title")}</h3>
          </FadeInView>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cultureItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={i}>
                  <div
                    className="group h-48 [perspective:1000px] cursor-pointer"
                  >
                    <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                      {/* Front */}
                      <div className={`absolute inset-0 [backface-visibility:hidden] bg-white border ${item.borderAccent} rounded-xl p-6 flex flex-col items-center justify-center shadow-sm`}>
                        <div className={`p-3 ${item.bg} rounded-lg ${item.color} inline-block mb-4`}>
                          <Icon size={28} />
                        </div>
                        <h4 className="font-semibold text-text-dark">
                          {t(`culture${i + 1}_title`)}
                        </h4>
                      </div>
                      {/* Back */}
                      <div className={`absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-white border ${item.borderAccent} rounded-xl p-6 flex items-center justify-center shadow-sm`}>
                        <p className="text-sm text-text-dark-secondary leading-relaxed text-center">
                          {t(`culture${i + 1}_desc`)}
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>

      {/* Open Positions - dark */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView className="mb-20">
            <h3 className="font-display text-2xl font-bold text-white text-center mb-8">
              {t("positions_title")}
            </h3>
            <div className="max-w-2xl mx-auto space-y-4">
              {[1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: easings.expo, delay: i * 0.1 }}
                >
                  <Card className="flex items-start gap-4">
                    <div className={`p-3 ${i === 1 ? "bg-accent-teal/10" : "bg-accent-orange/10"} rounded-lg ${i === 1 ? "text-accent-teal" : "text-accent-orange"} shrink-0`}>
                      <Briefcase size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-white mb-1">
                        {t(`position${i}_title`)}
                      </h4>
                      <p className="text-sm text-text-secondary mb-3">
                        {t(`position${i}_desc`)}
                      </p>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1 text-sm text-brand hover:text-brand-hover transition-colors"
                      >
                        {t("apply")} <ArrowRight size={14} />
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </FadeInView>

          {/* General Application CTA - gradient */}
          <FadeInView variant="scale">
            <div className="relative rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-teal via-brand to-[#2d7ae0]" />
              <div className="absolute inset-0 bg-dot-grid opacity-10" />
              <div className="relative p-12 text-center">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">{t("general_title")}</h3>
                <p className="text-white/70 max-w-xl mx-auto mb-8">
                  {t("general_desc")}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand font-bold rounded-xl hover:bg-white/90 transition-all hover:shadow-[0_4px_20px_rgba(255,255,255,0.2)] hover:-translate-y-0.5"
                >
                  {t("general_button")} <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </div>
  );
}
