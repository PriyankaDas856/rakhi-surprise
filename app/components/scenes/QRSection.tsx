"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Petals from "../ui/Petals";

type QRSectionProps = {
  onNext: () => void;
};

const sparkles = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  size: 3 + (index % 3),
  left: (index * 19) % 100,
  top: (index * 29) % 100,
  duration: 3 + (index % 4),
  delay: index * 0.15,
}));

export default function QRSection({ onNext }: QRSectionProps) {
  const [showText, setShowText] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const textTimer = setTimeout(() => setShowText(true), 1200);
    const buttonTimer = setTimeout(() => setShowButton(true), 2600);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(buttonTimer);
    };
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden">
      {/* Background */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 10 }}
        className="absolute inset-0"
      >
        <Image
          src="/images/scenes/qr-scene.png"
          alt="QR Scene"
          fill
          priority
          className="object-cover"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Sparkles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            className="absolute rounded-full bg-yellow-200"
            style={{
              width: sparkle.size,
              height: sparkle.size,
              left: `${sparkle.left}%`,
              top: `${sparkle.top}%`,
            }}
            animate={{
              y: [-12, 12, -12],
              opacity: [0.25, 1, 0.25],
              scale: [0.8, 1.4, 0.8],
            }}
            transition={{
              duration: sparkle.duration,
              delay: sparkle.delay,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Bottom Content */}
      <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center px-6">
        <AnimatePresence>
          {showText && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl text-center"
            >
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="font-playfair text-4xl font-semibold text-white drop-shadow-xl md:text-5xl"
              >
                Scan Me ❤️
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/90 md:text-lg"
              >
                I couldn&apos;t fit everything inside a treasure chest...
                <br />
                So here&apos;s one last little surprise made especially for you.
              </motion.p>

              <AnimatePresence>
                {showButton && (
                  <motion.button
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 0 40px rgba(255,255,255,0.35)",
                    }}
                    whileTap={{ scale: 0.96 }}
                    onClick={onNext}
                    className="mt-6 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 px-10 py-4 text-lg font-semibold text-white shadow-2xl"
                  >
                    Continue →
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Petals />
    </main>
  );
}