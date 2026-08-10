"use client";

import { motion } from "framer-motion";

import {
  FileText,
  Users,
  Code2,
  Rocket,
} from "lucide-react";


import ProcessCard from "./ProcessCard";


const steps = [

  {
    number: "01",

    title: "Candidature",

    description:
      "Envoyez votre CV et partagez votre profil avec notre équipe RH. Nous étudions votre parcours et vos compétences.",

    icon: <FileText size={28} />,
  },


  {
    number: "02",

    title: "Entretien RH",

    description:
      "Un premier échange permet de découvrir votre parcours, vos motivations et vos objectifs professionnels.",

    icon: <Users size={28} />,
  },


  {
    number: "03",

    title: "Entretien technique",

    description:
      "Selon le poste, vous passez une évaluation technique afin de mettre en valeur vos compétences.",

    icon: <Code2 size={28} />,
  },


  {
    number: "04",

    title: "Bienvenue chez SUAI",

    description:
      "Après validation, vous rejoignez notre équipe et commencez votre aventure avec SUAI.",

    icon: <Rocket size={28} />,
  },

];



export default function RecruitmentProcess() {


  return (

    <section

      className="
      relative

      overflow-hidden

      bg-[#FBFBFD]

      py-24

      lg:py-32

      "

    >


      <div

        className="
        max-w-7xl

        mx-auto

        px-6

        lg:px-8

        "

      >


        {/* Header */}

        <motion.div

          initial={{
            opacity:0,
            y:30,
          }}

          whileInView={{
            opacity:1,
            y:0,
          }}

          viewport={{
            once:true,
          }}

          transition={{
            duration:.6,
          }}

          className="
          text-center

          max-w-3xl

          mx-auto

          "

        >


          <span

            className="
            inline-flex

            px-4

            py-2

            rounded-full

            bg-blue-50

            text-[#1449C4]

            text-sm

            font-semibold

            "

          >

            PROCESSUS DE RECRUTEMENT

          </span>



          <h2

            className="
            mt-6

            text-4xl

            lg:text-5xl

            font-bold

            tracking-tight

            text-[#14161C]

            "

          >

            Comment rejoindre

            <span className="
              block
              text-[#1449C4]
            ">

              l'équipe SUAI ?

            </span>


          </h2>



          <p

            className="
            mt-6

            text-lg

            text-[#545866]

            leading-relaxed

            "

          >

            Découvrez les différentes étapes de notre processus
            de recrutement pour rejoindre une équipe passionnée
            par l’innovation.

          </p>


        </motion.div>





        {/* Cards */}

        <div

          className="
          mt-20

          grid

          md:grid-cols-2

          lg:grid-cols-4

          gap-8

          relative

          "

        >


          {steps.map((step,index)=>(


            <ProcessCard

              key={index}

              number={step.number}

              title={step.title}

              description={step.description}

              icon={step.icon}

            />


          ))}


        </div>



      </div>


    </section>

  );

}