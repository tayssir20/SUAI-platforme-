"use client";

import { motion } from "framer-motion";

import HeroFloatingCards from "./HeroFloatingCards";


type Props = {
  image: any;
};


export default function HeroImage({
  image
}: Props) {


  console.log("Hero Image :", image);


  const imageUrl =
    image?.[0]?.url
      ? `http://localhost:1337${image[0].url}`
      : "/images/suai-team.jpg";



  return (

    <div

      className="
        relative
        w-full
        max-w-[520px]
        h-[450px]
        flex
        items-center
        justify-center
      "

    >


      <motion.div

        initial={{
          opacity:0,
          scale:0.9
        }}

        animate={{
          opacity:1,
          scale:1
        }}

        transition={{
          duration:0.8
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
            shadow-2xl
            border
            border-white
            bg-white
          "

        >


          <img

            src={imageUrl}

            alt="SUAI Team"

            className="
              w-full
              h-auto
              object-contain
            "

          />


        </div>


      </motion.div>



      <HeroFloatingCards />


    </div>

  );

}