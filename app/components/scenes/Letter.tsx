"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

type LetterProps = {
  onNext: () => void;
};

export default function Letter({ onNext }: LetterProps) {
  const [opened, setOpened] = useState(false);

  return (
    <main className="relative h-screen w-screen overflow-hidden">

      {/* Background */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{
          scale: opened ? 1.08 : 1.03,
          filter: opened
            ? "blur(3px) brightness(.75)"
            : "blur(0px) brightness(1)",
        }}
        transition={{
          duration: 0.8,
        }}
        className="absolute inset-0"
      >
        <Image
          src="/images/scenes/letter-scene.png"
          alt=""
          fill
          priority
          className="object-cover"
        />
      </motion.div>

      {/* Dark Overlay */}
      <motion.div
        animate={{
          opacity: opened ? 0.45 : 0.15,
        }}
        className="absolute inset-0 bg-black"
      />

      {/* Letter Container */}
      <div className="absolute inset-0 flex items-center justify-center">

        <AnimatePresence mode="wait">

          {!opened ? (

            <motion.div
              key="closed"

              initial={{
                opacity: 0,
                scale: 0.8,
              }}

              animate={{
                opacity: 1,
                scale: 0.78,
                y: [0, -10, 0],
              }}

              transition={{
                duration: 0.8,
                y: {
                  repeat: Infinity,
                  duration: 3,
                },
              }}

              whileHover={{
                scale: 0.82,
                y: -15,
              }}

              whileTap={{
                scale: 0.8,
              }}

              className="relative cursor-pointer"

              onClick={() => setOpened(true)}
            >

              {/* Glow */}

              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.25, 0.5, 0.25],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                }}
                className="absolute inset-0 rounded-full bg-yellow-300 blur-3xl"
              />

              <Image
                src="/images/objects/letter-final.png"
                alt="Letter"
                width={900}
                height={1300}
                priority
                className="relative z-10 drop-shadow-[0_40px_70px_rgba(0,0,0,.45)]"
              />

              {/* Click Hint */}

              <motion.div
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                className="absolute bottom-20 left-1/2 z-20 -translate-x-1/2"
              >
                <div className="rounded-full bg-white/90 px-8 py-3 shadow-xl backdrop-blur">
                  <p className="handwriting text-3xl text-[#6b4325]">
                    Click to Read
                  </p>
                </div>
              </motion.div>

            </motion.div>

          ) : (
            <motion.div
  key="opened"
  initial={{
    opacity: 0,
    scale: 0.55,
    rotate: -2,
    y: 80,
  }}
  animate={{
    opacity: 1,
    scale: 1,
    rotate: 0,
    y: 0,
  }}
  transition={{
    duration: 0.9,
    ease: "easeOut",
  }}
  className="relative flex items-center justify-center"
>
  <motion.div
    initial={{
      y: 80,
    }}
    animate={{
      y: 0,
    }}
    transition={{
      delay: 0.2,
      duration: 0.8,
    }}
    className="relative"
  >
    <Image
      src="/images/objects/letter-final.png"
      alt="Letter"
      width={700}
      height={1000}
      priority
      className="
        max-h-[82vh]
        w-auto
        object-contain
        drop-shadow-[0_45px_80px_rgba(0,0,0,.45)]
      "
     />

    {/* Soft Glow */}
    <motion.div
      animate={{
        opacity: [0.25, 0.45, 0.25],
        scale: [1, 1.03, 1],
      }}
      transition={{
        repeat: Infinity,
        duration: 4,
      }}
      className="absolute inset-0 -z-10 rounded-[40px] bg-yellow-100 blur-3xl"
    />
  </motion.div>

  <motion.button
    initial={{
      opacity: 0,
      y: 20,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    transition={{
      delay: 1,
      duration: 0.6,
    }}
    whileHover={{
      scale: 1.05,
    }}
    whileTap={{
      scale: 0.97,
    }}
    onClick={onNext}
    className="
      mt-8
      rounded-full
      bg-gradient-to-r
      from-[#8d3450]
      via-[#b34d69]
      to-[#8d3450]
      px-10
      py-4
      text-lg
      font-semibold
      text-white
      shadow-2xl
    "
  >
    Continue →
  </motion.button>

</motion.div>

)}

</AnimatePresence>

</div>

</main>
);
}

