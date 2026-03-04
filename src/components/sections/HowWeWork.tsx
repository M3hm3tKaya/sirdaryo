"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeInView from "@/components/animations/FadeInView";
import { Search, Target, Rocket, HeadphonesIcon } from "lucide-react";

const steps = [
  { key: "step1", icon: Search, color: "text-brand", bg: "bg-brand/10", borderColor: "border-brand/30" },
  { key: "step2", icon: Target, color: "text-accent-teal", bg: "bg-accent-teal/10", borderColor: "border-accent-teal/30" },
  { key: "step3", icon: Rocket, color: "text-accent-orange", bg: "bg-accent-orange/10", borderColor: "border-accent-orange/30" },
  { key: "step4", icon: HeadphonesIcon, color: "text-brand", bg: "bg-brand/10", borderColor: "border-brand/30" },
];

export default function HowWeWork() {
  const t = useTranslations("howWeWork");
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.6"],
  });
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={sectionRef} className="section-light py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} dark={false} accent />

        <div className="relative">
          {/* Animated timeline line */}
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px">
            <div className="w-full h-full bg-black/10" />
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-brand via-accent-teal to-accent-orange origin-left"
              style={{ scaleX: lineScaleX }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <FadeInView key={step.key} delay={i * 0.15} className="text-center relative">
                  <motion.div
                    className={`relative z-10 inline-flex items-center justify-center w-16 h-16 rounded-full bg-white border-2 ${step.borderColor} mb-6 shadow-sm`}
                    whileInView={{ scale: [0.8, 1.1, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 + 0.3 }}
                  >
                    <Icon size={28} className={step.color} />
                  </motion.div>
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-bg-light rounded-full flex items-center justify-center text-xs font-bold text-text-dark-muted z-20 md:hidden">
                    {i + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-text-dark mb-2">
                    {t(`${step.key}_title`)}
                  </h3>
                  <p className="text-sm text-text-dark-secondary leading-relaxed">
                    {t(`${step.key}_desc`)}
                  </p>
                </FadeInView>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
