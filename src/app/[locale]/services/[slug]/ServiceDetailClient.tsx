"use client";

import { Link } from "@/i18n/navigation";
import type { Service } from "@/data/services";
import Card from "@/components/ui/Card";
import FadeInView from "@/components/animations/FadeInView";
import Badge from "@/components/ui/Badge";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { easings } from "@/components/animations/variants";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const icons = LucideIcons as unknown as Record<string, React.ComponentType<any>>;

const categoryColors: Record<string, { text: string; bg: string }> = {
  consulting: { text: "text-accent-teal", bg: "bg-accent-teal/10" },
  technology_app: { text: "text-accent-orange", bg: "bg-accent-orange/10" },
  technology_infra: { text: "text-brand", bg: "bg-brand/10" },
};

interface ServiceDetailClientProps {
  service: Service;
  data: {
    title: string;
    description: string;
    benefits: string[];
    approach: string;
  };
  related: {
    slug: string;
    icon: string;
    title: string;
    shortDesc: string;
    category?: string;
  }[];
  labels: {
    overview: string;
    benefits: string;
    approach: string;
    related: string;
    learn_more: string;
  };
}

export default function ServiceDetailClient({
  service,
  data,
  related,
  labels,
}: ServiceDetailClientProps) {
  const IconComponent = icons[service.icon];
  const colors = categoryColors[service.category] || categoryColors.consulting;

  return (
    <div>
      {/* Hero - dark */}
      <div className="pt-28 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView>
            <div className="flex items-center gap-4 mb-6">
              <motion.div
                className={`p-4 ${colors.bg} rounded-xl ${colors.text}`}
                initial={{ scale: 0.5, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                {IconComponent && <IconComponent size={32} />}
              </motion.div>
              <div>
                <Badge>{service.category.replace("_", " ")}</Badge>
                <h1 className="font-display text-3xl md:text-5xl font-bold mt-2">{data.title}</h1>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>

      {/* Content - light section */}
      <div className="section-light py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Overview */}
          <FadeInView variant="blur">
            <section>
              <h2 className="font-display text-xl font-semibold text-text-dark mb-4">{labels.overview}</h2>
              <p className="text-text-dark-secondary leading-relaxed text-lg">{data.description}</p>
            </section>
          </FadeInView>

          {/* Benefits */}
          <FadeInView delay={0.2}>
            <section className="mt-12">
              <h2 className="font-display text-xl font-semibold text-text-dark mb-6">{labels.benefits}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.benefits.map((benefit, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, ease: easings.expo, duration: 0.5 }}
                    className="flex items-start gap-3 p-4 bg-white rounded-xl border border-border-light shadow-sm"
                  >
                    <CheckCircle2 size={20} className="text-accent-teal shrink-0 mt-0.5" />
                    <span className="text-text-dark-secondary">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </section>
          </FadeInView>

          {/* Approach */}
          <FadeInView delay={0.3} variant="blur">
            <section className="mt-12">
              <h2 className="font-display text-xl font-semibold text-text-dark mb-4">{labels.approach}</h2>
              <p className="text-text-dark-secondary leading-relaxed">{data.approach}</p>
            </section>
          </FadeInView>
        </div>
      </div>

      {/* Related - dark section */}
      {related.length > 0 && (
        <div className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeInView>
              <h2 className="font-display text-xl font-semibold text-white mb-6">{labels.related}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {related.map((r) => {
                  const RelIcon = icons[r.icon];
                  const relColors = categoryColors[r.category || "consulting"] || categoryColors.consulting;
                  return (
                    <Link key={r.slug} href={`/services/${r.slug}`}>
                      <Card className="group">
                        <div className={`p-2 ${relColors.bg} rounded-lg ${relColors.text} inline-block mb-3`}>
                          {RelIcon && <RelIcon size={20} />}
                        </div>
                        <h3 className="font-semibold text-white text-sm group-hover:text-brand transition-colors">
                          {r.title}
                        </h3>
                        <div className="mt-2 flex items-center text-brand text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          {labels.learn_more} <ArrowRight size={12} className="ml-1" />
                        </div>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </FadeInView>
          </div>
        </div>
      )}
    </div>
  );
}
