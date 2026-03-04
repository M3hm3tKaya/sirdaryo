"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 cursor-pointer";

  const variants = {
    primary: "bg-brand text-white hover:bg-brand-hover active:bg-brand-pressed",
    secondary:
      "border border-border text-white hover:bg-bg-hover active:bg-bg-card",
    ghost: "text-text-secondary hover:text-white hover:bg-bg-hover",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      whileHover={{
        y: -2,
        boxShadow:
          variant === "primary"
            ? "0 4px 20px rgba(68,155,255,0.25)"
            : "0 4px 15px rgba(255,255,255,0.05)",
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={cn(base, variants[variant], sizes[size], className)}
      {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
}
