"use client";

import { motion } from "framer-motion";

const elements = [
  { text: "{ }", x: "10%", y: "20%", size: "text-2xl", duration: 8, delay: 0 },
  { text: "< />", x: "85%", y: "15%", size: "text-xl", duration: 10, delay: 1 },
  { text: "$ _", x: "75%", y: "70%", size: "text-lg", duration: 7, delay: 2 },
  { text: "//", x: "15%", y: "75%", size: "text-2xl", duration: 9, delay: 0.5 },
  { text: "[ ]", x: "90%", y: "45%", size: "text-lg", duration: 11, delay: 1.5 },
  { text: "=>", x: "5%", y: "50%", size: "text-xl", duration: 8, delay: 3 },
];

export default function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none hidden lg:block">
      {elements.map((el, i) => (
        <motion.span
          key={i}
          className={`absolute font-mono ${el.size} text-white select-none`}
          style={{
            left: el.x,
            top: el.y,
            opacity: 0.06 + (i % 3) * 0.02,
          }}
          animate={{
            y: [0, -20, 0, 15, 0],
            rotate: [0, 3, -2, 1, 0],
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: el.delay,
          }}
        >
          {el.text}
        </motion.span>
      ))}
    </div>
  );
}
