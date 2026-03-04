"use client";

import TextReveal from "@/components/animations/TextReveal";
import FadeInView from "@/components/animations/FadeInView";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
  dark?: boolean;
  accent?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  className,
  align = "center",
  dark = true,
  accent = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-16", align === "center" && "text-center", className)}>
      {accent && (
        <FadeInView className={cn("mb-4", align === "center" && "flex justify-center")}>
          <div className="accent-line" />
        </FadeInView>
      )}
      <TextReveal
        text={title}
        as="h2"
        className={cn(
          "font-display text-display font-bold mb-5",
          dark ? "text-white" : "text-text-dark"
        )}
      />
      {subtitle && (
        <FadeInView variant="blur" delay={0.3}>
          <p
            className={cn(
              "text-lg max-w-2xl leading-relaxed",
              align === "center" && "mx-auto",
              dark ? "text-text-secondary" : "text-text-dark-secondary"
            )}
          >
            {subtitle}
          </p>
        </FadeInView>
      )}
    </div>
  );
}
