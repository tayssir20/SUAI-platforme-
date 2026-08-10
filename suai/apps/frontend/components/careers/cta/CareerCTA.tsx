"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Send } from "lucide-react";


export default function CareerCTA() {


  return (

    <section

      className="
      relative

      overflow-hidden

      py-24

      lg:py-32

      "

    >


      {/* Background */}

      <div

        className="
        absolute
        inset-0

        bg-gradient-to-br

        from-[#1449C4]

        via-[#1E63D8]

        to-[#2F8AFF]

        "

      />



      {/* Decorative blobs */}


      <motion.div

        animate={{
          x:[0,40,0],
          y:[0,-30,0]
        }}

        transition={{
          duration:12,
          repeat:Infinity,
          ease:"easeInOut"
        }}

        className="
        absolute

        -top-40
        -right-40

        w-[500px]

        h-[500px]

        rounded-full

        bg-white/10

        blur-3xl

        "

      />



      <motion.div

        animate={{
          x:[0,-30,0],
          y:[0,40,0]
        }}

        transition={{
          duration:14,
          repeat:Infinity,
          ease:"easeInOut"
        }}

        className="
        absolute

        -bottom-40
        -left-40

        w-[450px]

        h-[450px]

        rounded-full

        bg-white/10

        blur-3xl

        "

      />




      {/* Content */}


      <div

        className="
        relative

        max-w-5xl

        mx-auto

        px-6

        lg:px-8

        text-center

        "

      >



        <motion.div

          initial={{
            opacity:0,
            y:40
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          transition={{
            duration:.7
          }}

        >



          <span

            className="
            inline-flex

            items-center

            gap-2

            px-5

            py-2

            rounded-full

            bg-white/15

            text-white

            text-sm

            font-semibold

            backdrop-blur

            "

          >

            <Send size={16}/>

            REJOIGNEZ SUAI


          </span>




          <h2

            className="
            mt-8

            text-4xl

            lg:text-6xl

            font-bold

            leading-tight

            text-white

            "

          >

            Prêt à construire

            <span className="
              block
              text-blue-100
            ">

              votre avenir avec nous ?

            </span>


          </h2>




          <p

            className="
            mt-6

            max-w-2xl

            mx-auto

            text-lg

            text-white/80

            leading-relaxed

            "

          >

            Rejoignez une équipe passionnée par
            l'innovation et participez à des projets
            ambitieux dans les domaines du Call Center,
            des Solutions IT et de l'Intelligence Artificielle.

          </p>




          {/* Buttons */}


          <div

            className="
            mt-10

            flex

            flex-wrap

            justify-center

            gap-5

            "

          >



            <Link

              href="#jobs"

              className="
              group

              inline-flex

              items-center

              gap-3

              px-8

              py-4

              rounded-xl

              bg-white

              text-[#1449C4]

              font-semibold

              shadow-xl

              hover:bg-blue-50

              transition-all

              "

            >

              Voir les offres


              <ArrowRight

                size={20}

                className="
                transition-transform

                group-hover:translate-x-1

                "

              />


            </Link>




            <Link

              href="/careers/apply"

              className="
              inline-flex

              items-center

              px-8

              py-4

              rounded-xl

              border-2

              border-white/40

              text-white

              font-semibold

              hover:bg-white/10

              transition

              "

            >

              Candidature spontanée


            </Link>



          </div>




        </motion.div>


      </div>



    </section>

  );

}