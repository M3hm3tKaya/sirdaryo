"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { SITE_NAME } from "@/lib/constants";
import FadeInView from "@/components/animations/FadeInView";

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="bg-bg-card border-t border-border relative">
      {/* Gradient top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent-teal/0 via-brand/30 to-accent-teal/0 blur-sm" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <FadeInView>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link href="/" className="inline-block">
                <Image
                  src="/logo.svg"
                  alt={SITE_NAME}
                  width={140}
                  height={35}
                  className="h-8 w-auto opacity-80"
                />
              </Link>
              <p className="mt-4 text-text-secondary text-sm leading-relaxed">
                {t("description")}
              </p>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {t("services")}
              </h3>
              <ul className="space-y-3">
                {["rpa", "erp", "crm", "cloud", "security"].map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/services/${slug}`}
                      className="text-sm text-text-secondary hover:text-brand transition-colors animated-underline inline-block"
                    >
                      {slug.toUpperCase()}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {t("company")}
              </h3>
              <ul className="space-y-3">
                {[
                  { key: "about", href: "/about" },
                  { key: "career", href: "/career" },
                  { key: "services", href: "/services" },
                  { key: "contact", href: "/contact" },
                ].map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className="text-sm text-text-secondary hover:text-brand transition-colors animated-underline inline-block"
                    >
                      {nav(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {t("newsletter_title")}
              </h3>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder={t("newsletter_placeholder")}
                  className="flex-1 px-4 py-2 bg-bg-primary border border-border rounded-lg text-sm text-white placeholder:text-text-muted focus:outline-none focus:border-brand transition-all duration-300 focus:shadow-[0_0_0_3px_rgba(68,155,255,0.1)]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand text-white text-sm font-medium rounded-lg hover:bg-brand-hover transition-colors cursor-pointer"
                >
                  {t("newsletter_button")}
                </button>
              </form>
            </div>
          </div>
        </FadeInView>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} {SITE_NAME}. {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
