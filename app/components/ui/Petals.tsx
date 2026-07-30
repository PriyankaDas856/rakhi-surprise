"use client";

import { motion } from "framer-motion";

const petals = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  left: `${(i * 7) % 100}%`,
  size: 18 + (i % 4) * 4,
  duration: 9 + (i % 5),
  delay: i * 0.5,
}));

export default function Petals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute select-none text-pink-300"
          style={{
            left: petal.left,
            top: "-10%",
            fontSize: `${petal.size}px`,
          }}
          animate={{
            y: ["0vh", "115vh"],
            x: [0, 15, -12, 8, 0],
            rotate: [0, 120, 240, 360],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          🌸
        </motion.div>
      ))}
    </div>
  );
}