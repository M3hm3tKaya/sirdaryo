"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeInView from "@/components/animations/FadeInView";
import { MapPin, Phone, Mail, Send, Clock, Building2, Loader2 } from "lucide-react";
import { easings } from "@/components/animations/variants";

function useContactSchema() {
  const t = useTranslations("contact.validation");
  return z.object({
    name: z.string().min(1, t("name_required")),
    email: z.string().min(1, t("email_required")).email(t("email_invalid")),
    phone: z.string().optional(),
    subject: z.string().min(1, t("subject_required")),
    message: z.string().min(1, t("message_required")).min(10, t("message_min")),
  });
}

type ContactFormData = z.infer<ReturnType<typeof useContactSchema>>;

function AnimatedCheck() {
  return (
    <svg viewBox="0 0 50 50" className="w-12 h-12">
      <motion.circle
        cx="25"
        cy="25"
        r="22"
        fill="none"
        stroke="var(--color-accent-teal)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
      <motion.path
        d="M15 25 L22 32 L35 18"
        fill="none"
        stroke="var(--color-accent-teal)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
      />
    </svg>
  );
}

const infoItems = [
  { key: "main_office", addressKey: "main_office_address", icon: Building2 },
  { key: "contact_office", addressKey: "contact_office_address", icon: MapPin },
];

export default function ContactPage() {
  const t = useTranslations("contact");
  const schema = useContactSchema();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: ContactFormData) {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      {/* Hero - dark */}
      <div className="pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t("title")} subtitle={t("subtitle")} accent />
        </div>
      </div>

      {/* Form area - light section for readability */}
      <div className="section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <FadeInView className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-border-light shadow-sm p-8">
                <h3 className="text-xl font-semibold text-text-dark mb-6">{t("form_title")}</h3>

                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center gap-4 py-8"
                    >
                      <AnimatedCheck />
                      <p className="text-accent-teal text-center font-medium">{t("success")}</p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit(onSubmit)}
                      className="space-y-5"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-text-dark mb-1.5">{t("name")}</label>
                          <input
                            placeholder={t("name")}
                            className="w-full px-4 py-3 bg-bg-light border border-border-light rounded-xl text-text-dark placeholder:text-text-dark-muted focus:outline-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(68,155,255,0.1)] transition-all"
                            {...register("name")}
                          />
                          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-text-dark mb-1.5">{t("email")}</label>
                          <input
                            type="email"
                            placeholder={t("email")}
                            className="w-full px-4 py-3 bg-bg-light border border-border-light rounded-xl text-text-dark placeholder:text-text-dark-muted focus:outline-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(68,155,255,0.1)] transition-all"
                            {...register("email")}
                          />
                          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-text-dark mb-1.5">{t("phone")}</label>
                          <input
                            type="tel"
                            placeholder={t("phone")}
                            className="w-full px-4 py-3 bg-bg-light border border-border-light rounded-xl text-text-dark placeholder:text-text-dark-muted focus:outline-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(68,155,255,0.1)] transition-all"
                            {...register("phone")}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-text-dark mb-1.5">{t("subject")}</label>
                          <input
                            placeholder={t("subject")}
                            className="w-full px-4 py-3 bg-bg-light border border-border-light rounded-xl text-text-dark placeholder:text-text-dark-muted focus:outline-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(68,155,255,0.1)] transition-all"
                            {...register("subject")}
                          />
                          {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-dark mb-1.5">{t("message")}</label>
                        <textarea
                          placeholder={t("message")}
                          rows={5}
                          className="w-full px-4 py-3 bg-bg-light border border-border-light rounded-xl text-text-dark placeholder:text-text-dark-muted focus:outline-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(68,155,255,0.1)] transition-all resize-none"
                          {...register("message")}
                        />
                        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                      </div>
                      {status === "error" && (
                        <p className="text-red-500 text-sm">{t("error")}</p>
                      )}
                      <motion.button
                        type="submit"
                        disabled={status === "sending"}
                        whileHover={{ y: -2, boxShadow: "0 4px 20px rgba(68,155,255,0.25)" }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white font-semibold rounded-xl hover:bg-brand-hover transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        {status === "sending" ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            {t("sending")}
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            {t("send")}
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </FadeInView>

            {/* Info */}
            <FadeInView delay={0.2} className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-border-light shadow-sm p-8 h-full">
                <h3 className="text-xl font-semibold text-text-dark mb-6">{t("info_title")}</h3>
                <div className="space-y-6">
                  {infoItems.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.key}
                        className="flex items-start gap-4"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1, ease: easings.expo, duration: 0.5 }}
                      >
                        <div className="p-3 bg-brand/10 rounded-lg text-brand shrink-0">
                          <Icon size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-text-dark mb-1">{t(item.key)}</p>
                          <p className="text-sm text-text-dark-secondary">{t(item.addressKey)}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                  {/* Phones */}
                  <motion.div
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, ease: easings.expo, duration: 0.5 }}
                  >
                    <div className="p-3 bg-accent-teal/10 rounded-lg text-accent-teal shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-dark mb-1">{t("phone")}</p>
                      <p className="text-sm text-text-dark-secondary">{t("phone_value")}</p>
                      <p className="text-sm text-text-dark-secondary">{t("phone_value2")}</p>
                    </div>
                  </motion.div>
                  {/* Email */}
                  <motion.div
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, ease: easings.expo, duration: 0.5 }}
                  >
                    <div className="p-3 bg-accent-orange/10 rounded-lg text-accent-orange shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-dark mb-1">{t("email")}</p>
                      <p className="text-sm text-text-dark-secondary">{t("email_value")}</p>
                    </div>
                  </motion.div>
                  {/* Hours */}
                  <motion.div
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, ease: easings.expo, duration: 0.5 }}
                  >
                    <div className="p-3 bg-brand/10 rounded-lg text-brand shrink-0">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-dark mb-1">{t("hours")}</p>
                      <p className="text-sm text-text-dark-secondary">{t("hours_value")}</p>
                      <p className="text-xs text-accent-teal mt-1 font-medium">{t("support_247")}</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </FadeInView>
          </div>
        </div>
      </div>
    </div>
  );
}
