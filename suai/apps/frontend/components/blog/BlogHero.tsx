"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";


export default function BlogHero() {

  return (

    <section
      className="
        relative
        overflow-hidden
        bg-slate-50
        py-24
        lg:py-32
      "
    >

      {/* Background */}

      <div
        className="
          absolute
          -right-32
          -top-32
          h-96
          w-96
          rounded-full
          bg-blue-100
          blur-3xl
          opacity-60
        "
      />

      <div
        className="
          absolute
          -left-32
          bottom-0
          h-80
          w-80
          rounded-full
          bg-blue-50
          blur-3xl
        "
      />


      <div
        className="
          relative
          mx-auto
          max-w-7xl
          px-6
          lg:px-8
        "
      >

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="
            mx-auto
            max-w-3xl
            text-center
          "
        >

          {/* Badge */}

          <div
            className="
              mx-auto
              mb-6
              flex
              w-fit
              items-center
              gap-2
              rounded-full
              bg-blue-50
              px-4
              py-2
              text-sm
              font-semibold
              text-blue-700
            "
          >

            <BookOpen
              size={17}
            />

            Blog SUAI

          </div>


          {/* Title */}

          <h1
            className="
              text-4xl
              font-bold
              tracking-tight
              text-slate-900
              sm:text-5xl
              lg:text-6xl
            "
          >

            Insights,
            technologie
            & innovation

          </h1>


          {/* Description */}

          <p
            className="
              mx-auto
              mt-6
              max-w-2xl
              text-lg
              leading-8
              text-slate-500
            "
          >

            Découvrez nos actualités,
            nos expertises et nos conseils
            autour de la transformation
            digitale.

          </p>

        </motion.div>

      </div>

    </section>
  );
}