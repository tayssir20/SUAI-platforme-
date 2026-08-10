"use client";

import { useState } from "react";


const categories = [
  "Tous",
  "IT",
  "Digital",
  "Innovation",
  "Entreprise",
];


export default function BlogFilters() {

  const [active, setActive] =
    useState("Tous");


  return (

    <section
      className="
        border-b
        border-slate-100
        bg-white
      "
    >

      <div
        className="
          mx-auto
          flex
          max-w-7xl
          gap-3
          overflow-x-auto
          px-6
          py-6
          lg:px-8
        "
      >

        {categories.map(
          (category) => (

            <button
              key={category}
              onClick={() =>
                setActive(category)
              }
              className={`
                whitespace-nowrap
                rounded-full
                px-5
                py-2.5
                text-sm
                font-semibold
                transition-all
                ${
                  active === category
                    ? `
                      bg-blue-600
                      text-white
                      shadow-md
                    `
                    : `
                      bg-slate-100
                      text-slate-600
                      hover:bg-blue-50
                      hover:text-blue-600
                    `
                }
              `}
            >

              {category}

            </button>

          )
        )}

      </div>

    </section>
  );
}