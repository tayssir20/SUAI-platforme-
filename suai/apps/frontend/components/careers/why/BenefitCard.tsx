"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type BenefitCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export default function BenefitCard({
  icon,
  title,
  description,
}: BenefitCardProps) {
  return (
    <motion.article
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        group
        relative
        overflow-hidden

        rounded-3xl
        border
        border-slate-200

        bg-white

        p-8

        shadow-sm
        hover:shadow-2xl

        transition-all
        duration-300
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          -top-20
          -right-20

          h-40
          w-40

          rounded-full

          bg-blue-100

          opacity-0

          blur-3xl

          transition-opacity
          duration-500

          group-hover:opacity-70
        "
      />

      {/* Icon */}
      <div
        className="
          relative

          mb-6

          flex
          h-16
          w-16

          items-center
          justify-center

          rounded-2xl

          bg-gradient-to-br
          from-[#1449C4]
          to-[#2F8AFF]

          text-white

          shadow-lg
        "
      >
        {icon}
      </div>

      {/* Title */}
      <h3
        className="
          relative

          text-2xl
          font-bold

          text-slate-900
        "
      >
        {title}
      </h3>

      {/* Description */}
      <p
        className="
          relative

          mt-4

          leading-7

          text-slate-600
        "
      >
        {description}
      </p>

      {/* Footer */}
      <div
        className="
          relative

          mt-8

          inline-flex
          items-center

          gap-2

          font-semibold

          text-[#1449C4]
        "
      >
        En savoir plus

        <ArrowRight
          size={18}
          className="
            transition-transform
            duration-300

            group-hover:translate-x-1
          "
        />
      </div>
    </motion.article>
  );
}