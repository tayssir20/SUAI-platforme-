"use client";

import { motion } from "framer-motion";

export default function CareerHeroBackground() {
  return (
    <>
      <div
        className="
        absolute
        inset-0
        overflow-hidden
        pointer-events-none
        "
      >
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
          absolute
          -top-40
          -right-40

          w-[650px]
          h-[650px]

          rounded-full
          bg-[#1449C4]/20

          blur-3xl
          "
        />

        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
          absolute
          -bottom-44
          -left-40

          w-[550px]
          h-[550px]

          rounded-full
          bg-[#2F8AFF]/15

          blur-3xl
          "
        />

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.45, 0.25],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
          absolute
          top-1/2
          left-1/2

          -translate-x-1/2
          -translate-y-1/2

          w-[350px]
          h-[350px]

          rounded-full
          bg-[#2F8AFF]/10

          blur-[120px]
          "
        />
      </div>

      <div
        className="
        absolute
        inset-0

        bg-[linear-gradient(to_right,#1449C410_1px,transparent_1px),linear-gradient(to_bottom,#1449C410_1px,transparent_1px)]
        bg-[size:80px_80px]

        opacity-20
        pointer-events-none
        "
      />
    </>
  );
}