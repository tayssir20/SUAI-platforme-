"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase } from "lucide-react";


export default function CareerHeroContent() {

  return (

    <motion.div

      initial={{
        opacity:0,
        x:-40
      }}

      animate={{
        opacity:1,
        x:0
      }}

      transition={{
        duration:0.8
      }}

    >


      {/* Badge */}

      <motion.div

        initial={{
          opacity:0,
          y:20
        }}

        animate={{
          opacity:1,
          y:0
        }}

        transition={{
          delay:0.2,
          duration:0.6
        }}

        className="
          inline-flex
          items-center
          gap-3

          rounded-full

          bg-blue-50

          px-5
          py-2.5

          text-sm
          font-semibold

          text-[#1449C4]
        "

      >

        <Briefcase size={18}/>

        <span>
          REJOIGNEZ NOTRE ÉQUIPE
        </span>


      </motion.div>



      {/* Title */}


      <h1

        className="
          mt-8

          text-5xl
          md:text-6xl
          xl:text-7xl

          font-bold

          leading-tight

          text-[#14161C]
        "

      >

        Construisez votre


        <span
          className="
            block
            text-[#1449C4]
          "
        >

          carrière chez SUAI

        </span>


      </h1>




      {/* Description */}


      <p

        className="
          mt-8

          max-w-xl

          text-lg

          leading-8

          text-[#545866]
        "

      >

        Nous recherchons des talents passionnés qui souhaitent évoluer
        dans une entreprise innovante spécialisée en Call Center,
        Solutions IT et Intelligence Artificielle.


      </p>




      {/* Buttons */}


      <div

        className="
          mt-10

          flex
          flex-wrap

          gap-5
        "

      >


        <Link

          href="#jobs"

          className="
            inline-flex
            items-center
            gap-3

            rounded-xl

            bg-[#1449C4]

            px-8
            py-4

            font-semibold

            text-white

            transition-all

            hover:bg-[#2F8AFF]
          "

        >

          Voir les offres


          <ArrowRight size={20}/>


        </Link>





        <Link

          href="/careers/apply"

          className="
            inline-flex
            items-center

            rounded-xl

            border-2

            border-[#1449C4]

            px-8
            py-4

            font-semibold

            text-[#1449C4]

            transition

            hover:bg-blue-50
          "

        >

          Candidature spontanée


        </Link>



      </div>


    </motion.div>

  );

}