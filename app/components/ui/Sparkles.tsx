"use client";

import { motion } from "framer-motion";

const stars = [
  { left: "20%", top: "30%" },
  { left: "70%", top: "25%" },
  { left: "30%", top: "70%" },
  { left: "80%", top: "60%" },
  { left: "55%", top: "18%" },
  { left: "12%", top: "55%" },
];

export default function Sparkles() {
  return (
    <>
      {stars.map((star, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.8, 1.3, 0.8],
          }}
          transition={{
            repeat: Infinity,
            duration: 2 + i * 0.3,
          }}
          className="absolute text-2xl"
          style={star}
        >
          ✨
        </motion.div>
      ))}
    </>
  );
}