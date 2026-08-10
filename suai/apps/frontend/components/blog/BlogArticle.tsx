"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
} from "lucide-react";

import { getStrapiImageUrl } from "@/lib/strapi";

/* =====================================================
   ARTICLE TYPE
===================================================== */

interface Article {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: any[];
  category?: string;
  cover?: any;
  createdAt?: string;
}

/* =====================================================
   PROPS
===================================================== */

interface BlogArticleProps {
  article: Article;
}

/* =====================================================
   COMPONENT
===================================================== */

export default function BlogArticle({
  article,
}: BlogArticleProps) {
  /* =====================================================
     IMAGE STRAPI
  ===================================================== */

  const imageUrl = getStrapiImageUrl(article.cover);

  console.log("Blog article:", article.title);
  console.log("Cover:", article.cover);
  console.log("Image URL:", imageUrl);

  /* =====================================================
     DATE
  ===================================================== */

  const formattedDate = article.createdAt
    ? new Date(article.createdAt).toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : null;

  /* =====================================================
     READING TIME
  ===================================================== */

  const textContent =
    article.content
      ?.map((block: any) =>
        block?.children
          ?.map((child: any) => child?.text || "")
          .join(" ")
      )
      .join(" ") || "";

  const wordCount = textContent
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const readingTime = Math.max(
    1,
    Math.ceil(wordCount / 200)
  );

  /* =====================================================
     RENDER ARTICLE CONTENT
  ===================================================== */

  const renderContent = () => {
    if (
      !article.content ||
      article.content.length === 0
    ) {
      return (
        <div
          className="
            rounded-2xl
            border
            border-slate-200
            bg-slate-50
            p-8
            text-center
          "
        >
          <p className="text-slate-500">
            Aucun contenu disponible pour cet article.
          </p>
        </div>
      );
    }

    return article.content.map(
      (block: any, index: number) => {
        /* =================================================
           INVALID BLOCK
        ================================================= */

        if (!block?.children) {
          return null;
        }

        /* =================================================
           TEXT
        ================================================= */

        const text = block.children
          .map(
            (child: any) =>
              child?.text || ""
          )
          .join("");

        /* =================================================
           EMPTY PARAGRAPH
        ================================================= */

        if (!text.trim()) {
          return null;
        }

        /* =================================================
           H2
        ================================================= */

        if (text.startsWith("## ")) {
          return (
            <div
              key={index}
              className="
                mt-16
                mb-7
              "
            >
              <div
                className="
                  mb-4
                  flex
                  items-center
                  gap-3
                "
              >
                <span
                  className="
                    h-8
                    w-1
                    rounded-full
                    bg-blue-600
                  "
                />

                <span
                  className="
                    text-xs
                    font-bold
                    uppercase
                    tracking-[0.16em]
                    text-blue-600
                  "
                >
                  Section
                </span>
              </div>

              <h2
                className="
                  text-2xl
                  font-bold
                  leading-tight
                  tracking-tight
                  text-slate-950
                  sm:text-3xl
                  lg:text-[34px]
                "
              >
                {text.replace(/^##\s*/, "")}
              </h2>
            </div>
          );
        }

        /* =================================================
           LIST ITEM
        ================================================= */

        if (text.startsWith("- ")) {
          return (
            <div
              key={index}
              className="
                mb-4
                flex
                items-start
                gap-4
              "
            >
              <div
                className="
                  mt-3
                  flex
                  h-5
                  w-5
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-blue-50
                "
              >
                <span
                  className="
                    h-2
                    w-2
                    rounded-full
                    bg-blue-600
                  "
                />
              </div>

              <p
                className="
                  text-[17px]
                  leading-8
                  text-slate-600
                  sm:text-lg
                "
              >
                {text.replace(/^-\s*/, "")}
              </p>
            </div>
          );
        }

        /* =================================================
           PARAGRAPH
        ================================================= */

        return (
          <p
            key={index}
            className="
              mb-7
              text-[17px]
              leading-[1.9]
              text-slate-600
              sm:text-lg
            "
          >
            {text}
          </p>
        );
      }
    );
  };

  /* =====================================================
     RETURN
  ===================================================== */

  return (
    <article className="bg-white">

      {/* ==================================================
          HERO
      ================================================== */}

      <section
        className="
          relative
          overflow-hidden
          border-b
          border-slate-100
          bg-slate-50
        "
      >

        {/* BACKGROUND */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-br
            from-blue-50
            via-white
            to-sky-50
          "
        />

        {/* DECORATION */}

        <div
          className="
            pointer-events-none
            absolute
            -right-32
            -top-32
            h-96
            w-96
            rounded-full
            bg-blue-200/30
            blur-3xl
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -bottom-40
            -left-32
            h-96
            w-96
            rounded-full
            bg-sky-200/30
            blur-3xl
          "
        />

        {/* HERO CONTAINER */}

        <div
          className="
            relative
            mx-auto
            max-w-6xl
            px-6
            pb-24
            pt-10
            lg:px-8
            lg:pb-32
            lg:pt-14
          "
        >

          {/* ==================================================
              BACK BUTTON
          ================================================== */}

          <Link
            href="/blog"
            className="
              group
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-slate-200
              bg-white/80
              px-4
              py-2.5
              text-sm
              font-semibold
              text-slate-600
              shadow-sm
              backdrop-blur
              transition-all
              duration-300
              hover:-translate-x-0.5
              hover:border-blue-200
              hover:text-blue-600
              hover:shadow-md
            "
          >
            <ArrowLeft
              size={16}
              className="
                transition-transform
                duration-300
                group-hover:-translate-x-1
              "
            />

            Retour au blog
          </Link>

          {/* ==================================================
              HEADER
          ================================================== */}

          <div
            className="
              mx-auto
              mt-14
              max-w-4xl
              text-center
            "
          >

            {/* CATEGORY */}

            {article.category && (
              <div className="mb-7">
                <span
                  className="
                    inline-flex
                    items-center
                    rounded-full
                    border
                    border-blue-100
                    bg-blue-50
                    px-4
                    py-2
                    text-xs
                    font-bold
                    uppercase
                    tracking-[0.16em]
                    text-blue-700
                  "
                >
                  {article.category}
                </span>
              </div>
            )}

            {/* TITLE */}

            <h1
              className="
                text-4xl
                font-bold
                leading-[1.08]
                tracking-[-0.04em]
                text-slate-950
                sm:text-5xl
                lg:text-6xl
              "
            >
              {article.title}
            </h1>

            {/* EXCERPT */}

            {article.excerpt && (
              <p
                className="
                  mx-auto
                  mt-7
                  max-w-3xl
                  text-lg
                  leading-8
                  text-slate-500
                  sm:text-xl
                "
              >
                {article.excerpt}
              </p>
            )}

            {/* META */}

            <div
              className="
                mt-9
                flex
                flex-wrap
                items-center
                justify-center
                gap-3
              "
            >

              {/* DATE */}

              {formattedDate && (
                <div
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-slate-200
                    bg-white
                    px-4
                    py-2
                    text-sm
                    text-slate-500
                    shadow-sm
                  "
                >
                  <CalendarDays
                    size={16}
                    className="text-blue-600"
                  />

                  {formattedDate}
                </div>
              )}

              {/* READING TIME */}

              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-2
                  text-sm
                  text-slate-500
                  shadow-sm
                "
              >
                <Clock3
                  size={16}
                  className="text-blue-600"
                />

                {readingTime} min de lecture
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ==================================================
          COVER IMAGE
      ================================================== */}

      {imageUrl && (
        <section className="bg-white">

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
                relative
                -mt-10
                overflow-hidden
                rounded-[2rem]
                border
                border-white
                bg-slate-100
                shadow-[0_30px_80px_rgba(15,23,42,0.16)]
                lg:-mt-16
              "
            >

              <div
                className="
                  relative
                  aspect-[16/8]
                  w-full
                "
              >

                <Image
                  src={imageUrl}
                  alt={article.title}
                  fill
                  unoptimized
                  priority
                  sizes="
                    (max-width: 768px) 100vw,
                    (max-width: 1280px) 90vw,
                    1400px
                  "
                  className="object-cover"
                />

                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-slate-950/20
                    via-transparent
                    to-transparent
                  "
                />

              </div>

            </div>

          </div>

        </section>
      )}

      {/* ==================================================
          ARTICLE BODY
      ================================================== */}

      <section className="bg-white">

        <div
          className="
            mx-auto
            max-w-7xl
            px-6
            py-20
            lg:px-8
            lg:py-28
          "
        >

          <div
            className="
              grid
              grid-cols-1
              gap-12
              lg:grid-cols-[180px_minmax(0,760px)_180px]
            "
          >

            {/* ==================================================
                LEFT SIDEBAR
            ================================================== */}

            <aside className="hidden lg:block">

              <div
                className="
                  sticky
                  top-28
                "
              >

                <p
                  className="
                    text-xs
                    font-bold
                    uppercase
                    tracking-[0.16em]
                    text-slate-400
                  "
                >
                  Article
                </p>

                <div
                  className="
                    mt-4
                    h-px
                    bg-slate-200
                  "
                />

                <p
                  className="
                    mt-4
                    text-sm
                    leading-6
                    text-slate-500
                  "
                >
                  Découvrez nos réflexions,
                  conseils et actualités.
                </p>

              </div>

            </aside>

            {/* ==================================================
                MAIN CONTENT
            ================================================== */}

            <div>

              {/* KEY TAKEAWAY */}

              {article.excerpt && (
                <div
                  className="
                    mb-14
                    overflow-hidden
                    rounded-2xl
                    border
                    border-blue-100
                    bg-gradient-to-br
                    from-blue-50
                    to-sky-50/50
                    p-6
                    sm:p-8
                  "
                >

                  <div
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >

                    <div
                      className="
                        flex
                        h-9
                        w-9
                        items-center
                        justify-center
                        rounded-xl
                        bg-blue-600
                        text-white
                      "
                    >
                      <ArrowRight size={17} />
                    </div>

                    <span
                      className="
                        text-xs
                        font-bold
                        uppercase
                        tracking-[0.16em]
                        text-blue-700
                      "
                    >
                      À retenir
                    </span>

                  </div>

                  <p
                    className="
                      mt-4
                      text-base
                      leading-7
                      text-slate-700
                      sm:text-lg
                    "
                  >
                    {article.excerpt}
                  </p>

                </div>
              )}

              {/* ARTICLE CONTENT */}

              <div>
                {renderContent()}
              </div>

              {/* END ARTICLE */}

              <div
                className="
                  mt-16
                  border-t
                  border-slate-200
                  pt-8
                "
              >

                <Link
                  href="/blog"
                  className="
                    group
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-slate-200
                    px-5
                    py-3
                    text-sm
                    font-semibold
                    text-slate-600
                    transition-all
                    duration-300
                    hover:border-blue-200
                    hover:text-blue-600
                    hover:shadow-sm
                  "
                >

                  <ArrowLeft
                    size={16}
                    className="
                      transition-transform
                      duration-300
                      group-hover:-translate-x-1
                    "
                  />

                  Voir tous les articles

                </Link>

              </div>

            </div>

            {/* ==================================================
                RIGHT SIDEBAR
            ================================================== */}

            <aside className="hidden lg:block">

              <div
                className="
                  sticky
                  top-28
                "
              >

                <p
                  className="
                    text-xs
                    font-bold
                    uppercase
                    tracking-[0.16em]
                    text-slate-400
                  "
                >
                  Lecture
                </p>

                <div
                  className="
                    mt-4
                    h-px
                    bg-slate-200
                  "
                />

                <div
                  className="
                    mt-5
                    rounded-2xl
                    border
                    border-slate-100
                    bg-slate-50
                    p-4
                  "
                >

                  <div
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >

                    <div
                      className="
                        flex
                        h-9
                        w-9
                        items-center
                        justify-center
                        rounded-xl
                        bg-white
                        shadow-sm
                      "
                    >
                      <Clock3
                        size={16}
                        className="text-blue-600"
                      />
                    </div>

                    <div>

                      <p
                        className="
                          text-xs
                          text-slate-400
                        "
                      >
                        Temps estimé
                      </p>

                      <p
                        className="
                          text-sm
                          font-semibold
                          text-slate-700
                        "
                      >
                        {readingTime} min
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </aside>

          </div>

        </div>

      </section>

      {/* ==================================================
          BOTTOM CTA
      ================================================== */}

      <section
        className="
          border-t
          border-slate-100
          bg-slate-50
        "
      >

        <div
          className="
            mx-auto
            max-w-4xl
            px-6
            py-20
            text-center
            lg:px-8
            lg:py-24
          "
        >

          <span
            className="
              text-xs
              font-bold
              uppercase
              tracking-[0.16em]
              text-blue-600
            "
          >
            SUAI Insights
          </span>

          <h2
            className="
              mt-4
              text-3xl
              font-bold
              tracking-tight
              text-slate-950
              sm:text-4xl
            "
          >
            Découvrez nos autres articles
          </h2>

          <p
            className="
              mx-auto
              mt-4
              max-w-2xl
              text-slate-500
            "
          >
            Explorez nos dernières actualités,
            tendances et conseils autour du digital,
            de l'IT et de l'expérience client.
          </p>

          <Link
            href="/blog"
            className="
              group
              mt-8
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-blue-600
              px-6
              py-3.5
              text-sm
              font-semibold
              text-white
              shadow-lg
              shadow-blue-600/20
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-blue-700
              hover:shadow-xl
            "
          >
            Explorer le blog

            <ArrowRight
              size={17}
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />
          </Link>

        </div>

      </section>

    </article>
  );
}