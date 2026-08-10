"use client";

import { motion } from "framer-motion";

import HeroFloatingCards from "./HeroFloatingCards";

import { getStrapiImageUrl } from "@/lib/strapi";

type Props = {
  image: any;
};

export default function HeroImage({
  image,
}: Props) {

  console.log(
    "Hero Image :",
    image
  );

  const imageUrl =
    getStrapiImageUrl(image) ||
    "/images/suai-team.jpg";


  return (
    <div
      className="
        relative
        flex
        h-[450px]
        w-full
        max-w-[520px]
        items-center
        justify-center
      "
    >

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.8,
        }}
        className="
          relative
          z-10
          w-full
          max-w-[500px]
        "
      >

        <div
          className="
            overflow-hidden
            rounded-[40px]
            border
            border-white
            bg-white
            shadow-2xl
          "
        >

          <img
            src={imageUrl}
            alt="SUAI Team"
            className="
              h-auto
              w-full
              object-contain
            "
          />

        </div>

      </motion.div>


      <HeroFloatingCards />

    </div>
  );
}