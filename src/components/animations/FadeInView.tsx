"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { easings } from "./variants";

interface FadeInViewProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  variant?: "fade" | "blur" | "scale" | "clipUp";
}

export default function FadeInView({
  children,
  className,
  delay = 0,
  direction = "up",
  variant = "fade",
}: FadeInViewProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const directionOffset = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 },
  };

  const variants = {
    fade: {
      initial: { opacity: 0, ...directionOffset[direction] },
      animate: { opacity: 1, x: 0, y: 0 },
      transition: { duration: 0.7, delay, ease: easings.expo },
    },
    blur: {
      initial: { opacity: 0, filter: "blur(10px)", y: 20 },
      animate: { opacity: 1, filter: "blur(0px)", y: 0 },
      transition: { duration: 0.8, delay, ease: easings.expo },
    },
    scale: {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.6, delay, ease: easings.quart },
    },
    clipUp: {
      initial: { clipPath: "inset(100% 0 0 0)" },
      animate: { clipPath: "inset(0% 0 0 0)" },
      transition: { duration: 0.8, delay, ease: easings.expo },
    },
  };

  const v = variants[variant];

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={v.initial}
      animate={isInView ? v.animate : {}}
      transition={v.transition}
    >
      {children}
    </motion.div>
  );
}
