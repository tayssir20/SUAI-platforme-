"use client";

import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  CalendarDays,
} from "lucide-react";

import { getStrapiImageUrl } from "@/lib/strapi";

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

interface BlogCardProps {
  article: Article;
}

export default function BlogCard({
  article,
}: BlogCardProps) {

  /*
   * =====================================================
   * IMAGE STRAPI
   * =====================================================
   */

  const imageUrl =
    getStrapiImageUrl(article.cover);

  console.log(
    "Article :",
    article.title
  );

  console.log(
    "Cover :",
    article.cover
  );

  console.log(
    "Image URL :",
    imageUrl
  );


  return (
    <article
      className="
        group
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-slate-100
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
    >

      {/* =====================================================
          IMAGE
      ===================================================== */}

      <Link
        href={`/blog/${article.slug}`}
        className="
          relative
          block
          h-64
          overflow-hidden
          bg-slate-100
        "
      >

        {imageUrl ? (

          <Image
            src={imageUrl}
            alt={article.title}
            fill

            /*
             * IMPORTANT
             *
             * Strapi est actuellement en localhost:1337.
             * Next/Image essaie sinon d'optimiser l'image
             * et peut bloquer localhost / 127.0.0.1.
             *
             * En développement, on désactive donc
             * l'optimisation Next.js.
             */
            unoptimized

            priority={false}

            sizes="
              (max-width: 768px) 100vw,
              (max-width: 1280px) 50vw,
              33vw
            "

            className="
              object-cover
              transition-transform
              duration-500
              group-hover:scale-105
            "
          />

        ) : (

          <div
            className="
              flex
              h-full
              w-full
              items-center
              justify-center
              bg-gradient-to-br
              from-blue-50
              to-slate-100
            "
          >

            <span
              className="
                text-sm
                font-medium
                text-slate-400
              "
            >
              Aucune image
            </span>

          </div>

        )}

      </Link>


      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div
        className="
          flex
          flex-1
          flex-col
          p-7
        "
      >

        {/* CATEGORY */}

        {article.category && (

          <span
            className="
              mb-4
              w-fit
              rounded-full
              bg-blue-50
              px-3
              py-1
              text-xs
              font-semibold
              uppercase
              tracking-wide
              text-blue-700
            "
          >
            {article.category}
          </span>

        )}


        {/* TITLE */}

        <Link
          href={`/blog/${article.slug}`}
        >

          <h2
            className="
              text-xl
              font-bold
              leading-tight
              text-slate-900
              transition-colors
              duration-300
              group-hover:text-blue-600
            "
          >
            {article.title}
          </h2>

        </Link>


        {/* EXCERPT */}

        {article.excerpt && (

          <p
            className="
              mt-4
              line-clamp-3
              text-sm
              leading-6
              text-slate-500
            "
          >
            {article.excerpt}
          </p>

        )}


        {/* =====================================================
            FOOTER
        ===================================================== */}

        <div
          className="
            mt-auto
            flex
            items-center
            justify-between
            pt-6
          "
        >

          {/* DATE */}

          {article.createdAt ? (

            <div
              className="
                flex
                items-center
                gap-2
                text-xs
                text-slate-400
              "
            >

              <CalendarDays
                size={15}
              />

              <span>

                {new Date(
                  article.createdAt
                ).toLocaleDateString(
                  "fr-FR",
                  {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }
                )}

              </span>

            </div>

          ) : (

            <span />

          )}


          {/* READ MORE */}

          <Link
            href={`/blog/${article.slug}`}
            className="
              inline-flex
              items-center
              gap-2
              text-sm
              font-semibold
              text-blue-600
              transition-all
              duration-300
              group-hover:gap-3
            "
          >

            Lire

            <ArrowRight
              size={17}
            />

          </Link>

        </div>

      </div>

    </article>
  );
}