"use client";

import { useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import FadeInView from "@/components/animations/FadeInView";
import StaggerGrid, { StaggerItem } from "@/components/animations/StaggerGrid";
import { motion } from "framer-motion";
import {
  MessageCircle,
  BookOpen,
  DollarSign,
  Sparkles,
  Move,
  Zap,
  Award,
  Merge,
} from "lucide-react";

const principleIcons = [
  { icon: MessageCircle, color: "text-brand", bg: "bg-brand/10" },
  { icon: BookOpen, color: "text-accent-teal", bg: "bg-accent-teal/10" },
  { icon: DollarSign, color: "text-accent-orange", bg: "bg-accent-orange/10" },
  { icon: Sparkles, color: "text-brand", bg: "bg-brand/10" },
  { icon: Move, color: "text-accent-teal", bg: "bg-accent-teal/10" },
  { icon: Zap, color: "text-accent-orange", bg: "bg-accent-orange/10" },
  { icon: Award, color: "text-brand", bg: "bg-brand/10" },
  { icon: Merge, color: "text-accent-teal", bg: "bg-accent-teal/10" },
];

export default function AboutPage() {
  const t = useTranslations("about");
  const p = useTranslations("principles");

  return (
    <div>
      {/* Hero area - dark */}
      <div className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t("title")} subtitle={t("subtitle")} accent />
        </div>
      </div>

      {/* Story - light section */}
      <div className="section-light py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Vertical timeline line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-brand/40 via-accent-teal/30 to-transparent" />

          <FadeInView className="pl-10 md:pl-16 relative">
            <div className="absolute left-4 md:left-8 top-1 w-3 h-3 rounded-full bg-brand -translate-x-[5px] shadow-[0_0_10px_rgba(68,155,255,0.4)]" />
            <h3 className="font-display text-2xl font-bold text-text-dark mb-6">{t("story_title")}</h3>
            <p className="text-text-dark-secondary leading-relaxed mb-6">{t("story_p1")}</p>
          </FadeInView>

          <FadeInView delay={0.2} className="pl-10 md:pl-16 relative">
            <div className="absolute left-4 md:left-8 top-1 w-3 h-3 rounded-full bg-accent-teal -translate-x-[5px]" />
            <p className="text-text-dark-secondary leading-relaxed">{t("story_p2")}</p>
          </FadeInView>
        </div>
      </div>

      {/* Principles - dark section */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView className="text-center mb-14">
            <h3 className="font-display text-display font-bold text-white">{p("title")}</h3>
          </FadeInView>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
              const { icon: Icon, color, bg } = principleIcons[i - 1];
              return (
                <StaggerItem key={i}>
                  <Card className="text-center h-full group">
                    <motion.div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${bg} ${color} mb-4`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                    >
                      <Icon size={28} />
                    </motion.div>
                    <h4 className="font-semibold text-white mb-2">
                      {p(`p${i}_title`)}
                    </h4>
                    <p className="text-sm text-text-secondary">
                      {p(`p${i}_desc`)}
                    </p>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </div>
  );
}
