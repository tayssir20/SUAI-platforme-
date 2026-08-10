"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  MapPin,
  Clock3,
} from "lucide-react";

type JobCardProps = {

title:string;

department:string;

location:string;

contract:string;

description:string;

href:string;

}

export default function JobCard({
  title,
  department,
  location,
  contract,
  description,
  href,
}: JobCardProps) {
  return (
    <motion.article
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
      group
      relative

      flex
      flex-col

      h-full

      rounded-3xl

      border
      border-slate-200

      bg-white

      p-8

      shadow-sm

      hover:shadow-2xl

      transition-all
      duration-300

      overflow-hidden
      "
    >
      {/* Gradient */}
      <div
        className="
        absolute
        inset-x-0
        top-0

        h-1

        bg-gradient-to-r
        from-[#1449C4]
        to-[#2F8AFF]
        "
      />

      {/* Icon */}
      <div
        className="
        w-14
        h-14

        rounded-2xl

        bg-blue-50

        flex
        items-center
        justify-center

        text-[#1449C4]

        mb-6
        "
      >
        <Briefcase size={26} />
      </div>

      {/* Title */}
      <h3
        className="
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
        mt-4

        text-slate-600

        leading-relaxed

        flex-1
        "
      >
        {description}
      </p>

      {/* Infos */}
      <div
        className="
        mt-8

        space-y-3
        "
      >
        <div
          className="
          flex
          items-center
          gap-3

          text-slate-600
          "
        >
          <Building2
            size={18}
            className="text-[#1449C4]"
          />

          <span>{department}</span>
        </div>

        <div
          className="
          flex
          items-center
          gap-3

          text-slate-600
          "
        >
          <MapPin
            size={18}
            className="text-[#1449C4]"
          />

          <span>{location}</span>
        </div>

        <div
          className="
          flex
          items-center
          gap-3

          text-slate-600
          "
        >
          <Clock3
            size={18}
            className="text-[#1449C4]"
          />

          <span>{contract}</span>
        </div>
      </div>

      {/* Button */}
      <Link
        href={href}
        className="
        mt-8

        inline-flex
        items-center
        gap-3

        font-semibold

        text-[#1449C4]

        group-hover:text-[#2F8AFF]

        transition-colors
        "
      >
        Voir l'offre

        <ArrowRight
          size={18}
          className="
          transition-transform
          group-hover:translate-x-1
          "
        />
      </Link>
    </motion.article>
  );
}