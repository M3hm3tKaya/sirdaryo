"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { services, type ServiceCategory } from "@/data/services";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeInView from "@/components/animations/FadeInView";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { staggerContainer, staggerItem } from "@/components/animations/variants";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const icons = LucideIcons as unknown as Record<string, React.ComponentType<any>>;

type Tab = "all" | ServiceCategory;

const tabs: Tab[] = ["all", "consulting", "technology_app", "technology_infra"];

const categoryColors: Record<string, { text: string; bg: string }> = {
  consulting: { text: "text-accent-teal", bg: "bg-accent-teal/10" },
  technology_app: { text: "text-accent-orange", bg: "bg-accent-orange/10" },
  technology_infra: { text: "text-brand", bg: "bg-brand/10" },
};

export default function ServicesPage() {
  const t = useTranslations("services");
  const ts = useTranslations("serviceItems");
  const [tab, setTab] = useState<Tab>("all");

  const filtered =
    tab === "all" ? services : services.filter((s) => s.category === tab);

  const tabLabel = (key: Tab) => {
    if (key === "all") return t("view_all").replace(" →", "");
    return t(`categories.${key}`);
  };

  return (
    <div>
      {/* Hero - dark with accent */}
      <div className="pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t("title")} subtitle={t("subtitle")} accent />
        </div>
      </div>

      {/* Services grid - light section */}
      <div className="section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <FadeInView className="flex flex-wrap justify-center gap-3 mb-14">
            {tabs.map((key) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`relative px-6 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  tab === key
                    ? "text-white"
                    : "text-text-dark-secondary hover:text-text-dark hover:bg-black/5 border border-border-light"
                }`}
              >
                {tab === key && (
                  <motion.span
                    layoutId="services-tab"
                    className="absolute inset-0 bg-brand rounded-xl shadow-[0_4px_15px_rgba(68,155,255,0.3)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tabLabel(key)}</span>
              </button>
            ))}
          </FadeInView>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              variants={staggerContainer(0.06)}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {filtered.map((service) => {
                const IconComponent = icons[service.icon];
                const colors = categoryColors[service.category] || categoryColors.consulting;
                return (
                  <motion.div key={service.slug} variants={staggerItem}>
                    <Link href={`/services/${service.slug}`}>
                      <Card variant="light" className="h-full group">
                        <div className="flex items-start gap-4">
                          <div className={`p-3 ${colors.bg} rounded-lg ${colors.text} shrink-0`}>
                            {IconComponent && <IconComponent size={24} />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-text-dark mb-2 group-hover:text-brand transition-colors">
                              {ts(`${service.slug}.title`)}
                            </h3>
                            <p className="text-sm text-text-dark-secondary leading-relaxed">
                              {ts(`${service.slug}.shortDesc`)}
                            </p>
                          </div>
                        </div>
                        <div className="mt-4 flex items-center text-brand text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          {t("learn_more")} <ArrowRight size={14} className="ml-1" />
                        </div>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
