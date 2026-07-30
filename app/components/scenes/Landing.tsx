"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type LandingProps = {
  onNext: () => void;
};

export default function Landing({ onNext }: LandingProps) {
  return (
    <main className="relative h-screen w-screen overflow-hidden">

      {/* Background */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{
          duration: 12,
          ease: "easeOut",
        }}
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <Image
          src="/images/scenes/landing.png"
          alt="Landing"
          fill
          priority
          className="object-cover select-none"
        />
      </motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/15 pointer-events-none" />

      {/* Text */}
      <div className="absolute left-20 top-1/2 z-20 max-w-xl -translate-y-1/2 pointer-events-none">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="title-font text-7xl font-bold leading-tight text-white"
        >
          For My
          <br />
          Favourite
          <br />
          Idiot ❤️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.8,
            duration: 1,
          }}
          className="mt-8 text-2xl text-white/90"
        >
          I made something special just for you...
        </motion.p>
      </div>

      {/* Click Area */}
      <button
        onClick={() => {
          console.log("Gift clicked");
          alert("Gift clicked");
          onNext();
        }}
        className="absolute right-[15%] bottom-[18%] z-50 h-72 w-72 rounded-full border-4 border-red-500/50 bg-red-500/20"
      />

      {/* Hint */}
      <motion.p
        animate={{
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 text-lg text-white pointer-events-none"
      >
        ✨ Click the gift to begin ✨
      </motion.p>

    </main>
  );
}