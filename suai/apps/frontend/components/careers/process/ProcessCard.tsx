"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";


interface ProcessCardProps {

  number: string;

  title: string;

  description: string;

  icon: ReactNode;

}


export default function ProcessCard({

  number,

  title,

  description,

  icon,

}: ProcessCardProps) {


  return (

    <motion.div

      initial={{
        opacity: 0,
        y: 40,
      }}

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      viewport={{
        once: true,
      }}

      transition={{
        duration: 0.6,
      }}

      className="
      relative

      group

      bg-white

      rounded-3xl

      p-8

      border
      border-gray-100

      shadow-sm

      hover:shadow-xl

      transition-all

      duration-300
      "

    >


      {/* Number */}

      <div

        className="
        absolute

        -top-5
        left-8

        w-12
        h-12

        rounded-full

        bg-[#1449C4]

        text-white

        flex
        items-center
        justify-center

        font-bold

        shadow-lg

        shadow-blue-200
        "

      >

        {number}

      </div>



      {/* Icon */}

      <div

        className="
        mt-5

        w-14
        h-14

        rounded-2xl

        bg-blue-50

        text-[#1449C4]

        flex
        items-center
        justify-center

        group-hover:bg-[#1449C4]

        group-hover:text-white

        transition-all

        duration-300
        "

      >

        {icon}

      </div>



      {/* Content */}

      <h3

        className="
        mt-6

        text-xl

        font-bold

        text-[#14161C]
        "

      >

        {title}

      </h3>



      <p

        className="
        mt-4

        text-[#545866]

        leading-relaxed
        "

      >

        {description}

      </p>



    </motion.div>

  );

}