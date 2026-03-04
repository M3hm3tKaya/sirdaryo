"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useState, useRef, useEffect } from "react";
import { Globe } from "lucide-react";

const localeNames: Record<string, string> = {
  tr: "TR",
  en: "EN",
  uz: "UZ",
  ru: "RU",
};

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function switchLocale(newLocale: string) {
    router.replace(pathname, { locale: newLocale as "tr" | "en" | "uz" | "ru" });
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-white hover:bg-bg-hover transition-colors cursor-pointer"
      >
        <Globe size={16} />
        {localeNames[locale]}
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1 bg-bg-card border border-border rounded-lg overflow-hidden shadow-xl z-50 min-w-[80px]">
          {Object.entries(localeNames).map(([key, name]) => (
            <button
              key={key}
              onClick={() => switchLocale(key)}
              className={`w-full px-4 py-2 text-sm text-left transition-colors cursor-pointer ${
                key === locale
                  ? "text-brand bg-brand/10"
                  : "text-text-secondary hover:text-white hover:bg-bg-hover"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
