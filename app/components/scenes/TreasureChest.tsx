"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Petals from "../ui/Petals";

type TreasureChestProps = {
  onNext: () => void;
};

const sparkles = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  size: 2 + (index % 4),
  left: (index * 17) % 100,
  top: (index * 23) % 100,
  duration: 3 + (index % 3),
  delay: index * 0.15,
}));



export default function TreasureChest({
  onNext,
}: TreasureChestProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setPhase(1);
    }, 2500);

    const timer2 = setTimeout(() => {
      setPhase(2);
    }, 5500);

    const timer3 = setTimeout(() => {
      setPhase(3);
    }, 9000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const image =
    phase === 0
      ? "/images/scenes/chest-bg.png"
      : phase === 1
      ? "/images/scenes/chest-closed.png"
      : "/images/scenes/chest-open.png";

  return (
    <main className="relative h-screen w-screen overflow-hidden">

      {/* Background */}

      <AnimatePresence mode="wait">

        <motion.div
          key={image}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.03 }}
          exit={{ opacity: 0, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >

          <Image
            src={image}
            alt="Treasure Chest"
            fill
            priority
            className="object-cover"
          />

        </motion.div>

      </AnimatePresence>

      {/* Dark Overlay */}

      <motion.div
        animate={{
          opacity: phase >= 2 ? 0.15 : 0.28,
        }}
        transition={{
          duration: 1,
        }}
        className="absolute inset-0 bg-black"
      />

      {/* Golden Flash */}

      <AnimatePresence>

        {phase === 2 && (

          <motion.div
            initial={{ opacity: 0.95 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-yellow-100"
          />

        )}

      </AnimatePresence>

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
              y: [-20, 20, -20],
              opacity: [0.2, 1, 0.2],
              scale: [0.8, 1.4, 0.8],
            }}

            transition={{
              repeat: Infinity,
              duration: sparkle.duration,
              delay: sparkle.delay,
              ease: "easeInOut",
            }}
          />

        ))}

      </div>

      {/* Content */}

      <div className="absolute inset-0 flex items-center justify-center">
                <AnimatePresence>

          {phase >= 2 && (

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center px-6"
            >

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-playfair text-5xl font-semibold text-white drop-shadow-2xl md:text-6xl"
              >
                One Last Surprise...
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-5 text-lg leading-8 text-white/90 md:text-xl"
              >
                Your final gift is waiting for you.
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: phase >= 3 ? 1 : 0,
                  y: phase >= 3 ? 0 : 20,
                }}
                transition={{ duration: 0.6 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 40px rgba(255,255,255,0.35)",
                }}
                whileTap={{ scale: 0.96 }}
                onClick={onNext}
                className="mt-10 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 px-12 py-4 text-lg font-semibold text-white shadow-2xl"
              >
                Continue →
              </motion.button>

            </motion.div>

          )}

        </AnimatePresence>

      </div>

      {/* Falling Petals */}

       <Petals />

    </main>
  );
}