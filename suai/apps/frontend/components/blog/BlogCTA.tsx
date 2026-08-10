import Link from "next/link";

import {
  ArrowRight,
  Sparkles,
} from "lucide-react";


export default function BlogCTA() {

  return (

    <section
      className="
        bg-slate-50
        py-20
        lg:py-28
      "
    >

      <div
        className="
          mx-auto
          max-w-5xl
          px-6
          lg:px-8
        "
      >

        <div
          className="
            relative
            overflow-hidden
            rounded-3xl
            bg-blue-600
            px-8
            py-14
            text-center
            shadow-xl
            sm:px-12
            lg:py-20
          "
        >

          {/* Decoration */}

          <div
            className="
              absolute
              -right-20
              -top-20
              h-56
              w-56
              rounded-full
              bg-blue-400
              opacity-30
              blur-3xl
            "
          />


          <div
            className="
              relative
              mx-auto
              max-w-2xl
            "
          >

            <Sparkles
              className="
                mx-auto
                mb-6
                text-white
              "
              size={30}
            />


            <h2
              className="
                text-3xl
                font-bold
                text-white
                sm:text-4xl
              "
            >

              Vous souhaitez
              aller plus loin ?

            </h2>


            <p
              className="
                mt-5
                text-lg
                leading-8
                text-blue-100
              "
            >

              Découvrez comment SUAI peut
              accompagner votre entreprise
              dans sa transformation digitale.

            </p>


            <Link
              href="/contact"
              className="
                mt-8
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-white
                px-6
                py-3.5
                font-semibold
                text-blue-700
                transition-all
                hover:-translate-y-0.5
                hover:shadow-lg
              "
            >

              Parlons de votre projet

              <ArrowRight
                size={18}
              />

            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}