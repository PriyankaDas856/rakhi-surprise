"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type CeremonyProps = {
  onNext: () => void;
};

export default function Ceremony({ onNext }: CeremonyProps) {
  return (
    <main className="relative h-screen w-screen overflow-hidden">

      {/* Background */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.06 }}
        transition={{
          duration: 12,
          ease: "easeOut",
        }}
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <Image
          src="/images/scenes/ceremony.png"
          alt="Rakhi Ceremony"
          fill
          priority
          className="object-cover"
        />
      </motion.div>

      {/* Warm Overlay */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
        }}
        className="absolute top-10 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none"
      >
        <h1 className="title-font text-5xl text-white">
          Happy Raksha Bandhan ❤️
        </h1>

        <p className="mt-3 text-lg text-white/90">
          A bond protected by love, laughter and endless fights.
        </p>
      </motion.div>

      {/* Rakhi Glow */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.35, 0.8, 0.35],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute left-1/2 top-[63%] z-10 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300 blur-3xl"
      />

      {/* Click Area */}
      <button
        onClick={onNext}
        className="absolute left-1/2 top-[63%] z-30 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full"
      />

      {/* Hint */}
      <motion.div
        animate={{
          opacity: [0.5, 1, 0.5],
          y: [0, -5, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 pointer-events-none"
      >
        <p className="rounded-full bg-white/15 px-6 py-3 text-lg text-white backdrop-blur-md">
          ✨ Tap the Rakhi ✨
        </p>
      </motion.div>

    </main>
  );
}