"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

import JobCard from "./JobCard";


interface Props {
  jobs: any[];
}


function extractText(blocks: any[]) {

  if (!blocks) {
    return "";
  }


  return blocks
    .map((block) =>
      block.children
        ?.map((child: any) => child.text)
        .join("")
    )
    .join("\n\n");

}



export default function JobOffersClient({
  jobs,
}: Props) {


  return (

    <section
      id="jobs"
      className="
        relative

        py-24
        lg:py-32

        bg-white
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



        {/* HEADER */}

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
            text-center

            max-w-3xl

            mx-auto
          "

        >



          <div

            className="
              inline-flex

              items-center

              gap-2

              px-5

              py-2

              rounded-full

              bg-blue-50

              text-[#1449C4]

              font-semibold

              text-sm
            "

          >

            <Briefcase size={18}/>


            <span>
              NOS OPPORTUNITÉS
            </span>


          </div>





          <h2

            className="
              mt-6

              text-4xl

              lg:text-5xl

              font-bold

              text-slate-900
            "

          >

            Rejoignez une équipe


            <span
              className="
                block

                text-[#1449C4]
              "
            >

              ambitieuse et innovante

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

            Découvrez les opportunités disponibles chez SUAI
            et participez à la transformation digitale de nos clients.


          </p>



        </motion.div>






        {/* JOB CARDS */}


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
            jobs.length > 0 ?


            jobs.map((job,index)=>(


              <motion.div


                key={job.id}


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
                  delay:index * .15
                }}



              >


                <JobCard

                  title={job.title}

                  department={job.department}

                  location={job.location}

                  contract={job.employmentType}

                  description={
                    extractText(job.description)
                  }


                  href={`/careers/${job.slug}`}

                />


              </motion.div>


            ))

            :


            <p
              className="
                text-center

                text-slate-500

                col-span-full
              "
            >

              Aucune offre disponible actuellement.

            </p>


          }



        </div>



      </div>



    </section>


  );

}