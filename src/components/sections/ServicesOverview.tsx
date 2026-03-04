"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { services } from "@/data/services";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerGrid, { StaggerItem } from "@/components/animations/StaggerGrid";
import { ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const icons = LucideIcons as unknown as Record<string, React.ComponentType<any>>;

type Tab = "consulting" | "technology";

const categoryColors: Record<string, { text: string; bg: string }> = {
  consulting: { text: "text-accent-teal", bg: "bg-accent-teal/10" },
  technology_app: { text: "text-accent-orange", bg: "bg-accent-orange/10" },
  technology_infra: { text: "text-brand", bg: "bg-brand/10" },
};

export default function ServicesOverview() {
  const t = useTranslations("services");
  const ts = useTranslations("serviceItems");
  const [tab, setTab] = useState<Tab>("consulting");

  const filtered =
    tab === "consulting"
      ? services.filter((s) => s.category === "consulting")
      : services.filter(
          (s) => s.category === "technology_app" || s.category === "technology_infra"
        );

  return (
    <section className="py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} accent />

        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-14">
          {(["consulting", "technology"] as Tab[]).map((key) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`px-7 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                tab === key
                  ? "bg-brand text-white shadow-[0_4px_15px_rgba(68,155,255,0.3)]"
                  : "text-text-secondary hover:text-white hover:bg-bg-hover border border-border"
              }`}
            >
              {t(`tab_${key}`)}
            </button>
          ))}
        </div>

        {/* Cards - kategori bazlı renkler */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7" key={tab}>
          {filtered.map((service) => {
            const IconComponent = icons[service.icon];
            const colors = categoryColors[service.category] || categoryColors.consulting;
            return (
              <StaggerItem key={service.slug}>
                <Link href={`/services/${service.slug}`}>
                  <Card className="h-full group">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 ${colors.bg} rounded-lg ${colors.text} shrink-0`}>
                        {IconComponent && <IconComponent size={24} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-white mb-2 group-hover:text-brand transition-colors">
                          {ts(`${service.slug}.title`)}
                        </h3>
                        <p className="text-sm text-text-secondary leading-relaxed">
                          {ts(`${service.slug}.shortDesc`)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center text-brand text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      {t("learn_more")} <ArrowRight size={14} className="ml-1" />
                    </div>
                  </Card>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <div className="text-center mt-14">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 border border-border text-white font-semibold rounded-xl hover:bg-bg-hover transition-all hover:-translate-y-0.5"
          >
            {t("view_all")} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
