"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  tilt?: boolean;
  variant?: "default" | "glass" | "light";
}

const variantClasses = {
  default: "bg-bg-card border border-border",
  glass: "glass-card",
  light: "bg-white border border-border-light shadow-sm",
};

export default function Card({
  children,
  className,
  hover = true,
  tilt = true,
  variant = "default",
}: CardProps) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent) {
    if (!hover || !tilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = (e.clientX - centerX) / (rect.width / 2);
    const y = (e.clientY - centerY) / (rect.height / 2);
    setRotateX(-y * 2.5);
    setRotateY(x * 2.5);
  }

  function handleMouseLeave() {
    setRotateX(0);
    setRotateY(0);
  }

  if (!hover) {
    return (
      <div className={cn("rounded-xl p-6", variantClasses[variant], className)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ perspective: 1000, transformStyle: "preserve-3d" }}
      className={cn(
        "rounded-xl p-6 gradient-border transition-colors duration-300",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </motion.div>
  );
}
