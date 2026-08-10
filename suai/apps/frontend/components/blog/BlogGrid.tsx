"use client";

import { motion } from "framer-motion";

import BlogCard from "./BlogCard";


interface Article {

  id: number;

  documentId: string;

  title: string;

  slug: string;

  excerpt?: string;

  category?: string;

  cover?: any;

  createdAt?: string;

}


interface Props {

  articles: Article[];

}


export default function BlogGrid({
  articles,
}: Props) {


  if (!articles.length) {

    return (

      <section
        className="
          bg-white
          py-24
          lg:py-32
        "
      >

        <div
          className="
            mx-auto
            max-w-7xl
            px-6
            text-center
            lg:px-8
          "
        >

          <p
            className="
              text-slate-500
            "
          >

            Aucun article
            disponible actuellement.

          </p>

        </div>

      </section>

    );
  }


  return (

    <section
      className="
        bg-white
        py-20
        lg:py-28
      "
    >

      <div
        className="
          mx-auto
          max-w-7xl
          px-6
          lg:px-8
        "
      >

        <div
          className="
            grid
            gap-8
            md:grid-cols-2
            xl:grid-cols-3
          "
        >

          {articles.map(
            (article, index) => (

              <motion.div
                key={
                  article.documentId ||
                  article.id
                }
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.5,
                  delay:
                    index * 0.1,
                }}
              >

                <BlogCard
                  article={article}
                />

              </motion.div>

            )
          )}

        </div>

      </div>

    </section>

  );
}