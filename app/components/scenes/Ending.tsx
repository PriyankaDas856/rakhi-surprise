"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Petals from "../ui/Petals";

export default function Ending() {
  const [showTitle, setShowTitle] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showSignature, setShowSignature] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowTitle(true), 500);
    const t2 = setTimeout(() => setShowMessage(true), 1800);
    const t3 = setTimeout(() => setShowSignature(true), 4200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <main className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-black px-6">

      {/* Falling Petals */}
      <Petals />

      {/* Soft Glow */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{
          opacity: [0.12, 0.2, 0.12],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,105,180,0.18), transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-2xl text-center">

        <AnimatePresence>

          {showTitle && (
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="font-playfair text-5xl font-semibold text-white md:text-6xl"
            >
              Happy Raksha Bandhan ❤️
            </motion.h1>
          )}

        </AnimatePresence>

        <AnimatePresence>

          {showMessage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="mt-10 space-y-5 text-lg leading-8 text-white/90 md:text-xl"
            >
              <p>We fight over the smallest things.</p>

              <p>You annoy me.</p>

              <p>I annoy you.</p>

              <p>
                Yet somehow,
                <br />
                you are still my favourite person to annoy.
              </p>

              <p>
                No matter where life takes us,
                <br />
                this annoying elder sister
                <br />
                will always have your back.
              </p>
            </motion.div>
          )}

        </AnimatePresence>

        <AnimatePresence>

          {showSignature && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mt-14"
            >
              <p className="text-lg text-white/80">
                With lots of love,
              </p>

              <h2 className="mt-3 font-playfair text-4xl text-pink-300">
                Priyanka ❤️
              </h2>
            </motion.div>
          )}

        </AnimatePresence>

      </div>

    </main>
  );
}