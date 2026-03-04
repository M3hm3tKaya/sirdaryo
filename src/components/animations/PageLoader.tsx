"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { easings } from "./variants";

export default function PageLoader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem("sirdaryo-loaded");
    if (!seen) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        sessionStorage.setItem("sirdaryo-loaded", "1");
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-bg-primary"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: easings.expo }}
        >
          <div className="flex flex-col items-center gap-6">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: easings.expo }}
            >
              <Image
                src="/logo.svg"
                alt="Sirdaryo"
                width={200}
                height={50}
                className="h-12 w-auto"
                priority
              />
            </motion.div>

            {/* Expanding line */}
            <motion.div
              className="h-[2px] bg-gradient-to-r from-brand to-accent-teal rounded-full"
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ duration: 1, delay: 0.4, ease: easings.expo }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
