"use client";

import { motion } from "framer-motion";

const blobs = [
  {
    color: "rgba(68, 155, 255, 0.15)",
    size: 600,
    initialX: "20%",
    initialY: "20%",
    animateX: ["20%", "40%", "25%", "20%"],
    animateY: ["20%", "35%", "15%", "20%"],
    duration: 25,
  },
  {
    color: "rgba(0, 212, 170, 0.08)",
    size: 500,
    initialX: "70%",
    initialY: "70%",
    animateX: ["70%", "55%", "75%", "70%"],
    animateY: ["70%", "50%", "65%", "70%"],
    duration: 30,
  },
  {
    color: "rgba(245, 146, 58, 0.05)",
    size: 400,
    initialX: "50%",
    initialY: "40%",
    animateX: ["50%", "60%", "45%", "50%"],
    animateY: ["40%", "55%", "35%", "40%"],
    duration: 20,
  },
];

export default function AnimatedGradientBg() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: blob.size,
            height: blob.size,
            background: `radial-gradient(circle, ${blob.color} 0%, transparent 70%)`,
            filter: "blur(120px)",
            left: blob.initialX,
            top: blob.initialY,
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            left: blob.animateX,
            top: blob.animateY,
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
