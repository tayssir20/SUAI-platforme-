"use client";

import { motion } from "framer-motion";

import {
  Rocket,
  GraduationCap,
  Users,
  TrendingUp,
  Globe2,
  HeartHandshake,
} from "lucide-react";

import BenefitCard from "./BenefitCard";


const benefits = [
  {
    icon: <Rocket size={30} />,
    title: "Innovation permanente",
    description:
      "Participez à des projets innovants utilisant les dernières technologies pour créer des solutions performantes.",
  },

  {
    icon: <GraduationCap size={30} />,
    title: "Formation continue",
    description:
      "Développez vos compétences grâce à un accompagnement personnalisé et des opportunités d'apprentissage.",
  },

  {
    icon: <Users size={30} />,
    title: "Esprit d'équipe",
    description:
      "Travaillez dans un environnement collaboratif où chaque talent contribue au succès collectif.",
  },

  {
    icon: <TrendingUp size={30} />,
    title: "Évolution professionnelle",
    description:
      "Construisez votre carrière avec des perspectives d'évolution adaptées à vos ambitions.",
  },

  {
    icon: <Globe2 size={30} />,
    title: "Projets internationaux",
    description:
      "Collaborez sur des projets avec des clients et partenaires à dimension internationale.",
  },

  {
    icon: <HeartHandshake size={30} />,
    title: "Bien-être au travail",
    description:
      "Profitez d'un cadre professionnel basé sur la confiance, le respect et l'équilibre.",
  },
];


export default function WhyJoin() {

  return (

    <section
      className="
      relative

      py-24
      lg:py-32

      bg-[#FBFBFD]

      overflow-hidden
      "
    >


      {/* Background decoration */}

      <div
        className="
        absolute

        top-0
        right-0

        w-[500px]
        h-[500px]

        rounded-full

        bg-[#1449C4]/10

        blur-3xl

        pointer-events-none
        "
      />


      <div
        className="
        max-w-7xl
        mx-auto

        px-6
        lg:px-8

        relative
        "
      >


        {/* Header */}

        <motion.div

          initial={{
            opacity:0,
            y:30
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          transition={{
            duration:.6
          }}

          className="
          max-w-3xl
          mx-auto

          text-center
          "

        >


          <span
            className="
            inline-flex

            px-5
            py-2

            rounded-full

            bg-blue-50

            text-[#1449C4]

            text-sm

            font-semibold
            "
          >
            POURQUOI SUAI ?
          </span>



          <h2

            className="
            mt-6

            text-4xl
            lg:text-5xl

            font-bold

            tracking-tight

            text-slate-900
            "

          >

            Construisez votre avenir
            <span
              className="
              block

              text-[#1449C4]
              "
            >
              avec une équipe ambitieuse
            </span>

          </h2>



          <p

            className="
            mt-6

            text-lg

            leading-relaxed

            text-slate-600
            "

          >

            Chez SUAI, nous créons un environnement où les talents
            peuvent apprendre, innover et évoluer dans des projets
            à forte valeur ajoutée.

          </p>


        </motion.div>





        {/* Cards */}

        <div

          className="
          mt-16

          grid

          gap-8

          md:grid-cols-2

          xl:grid-cols-3
          "

        >

          {
            benefits.map((benefit,index)=>(

              <motion.div

                key={benefit.title}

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
                  duration:.5,
                  delay:index*0.1
                }}

              >

                <BenefitCard
                  {...benefit}
                />

              </motion.div>

            ))
          }


        </div>


      </div>


    </section>

  );

}