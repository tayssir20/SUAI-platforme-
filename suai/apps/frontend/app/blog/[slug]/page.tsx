import { notFound } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import BlogArticle from "@/components/blog/BlogArticle";
import BlogCTA from "@/components/blog/BlogCTA";

import {
  getArticleBySlug,
} from "@/lib/strapi";


interface Props {
  params: Promise<{
    slug: string;
  }>;
}


export default async function BlogDetailPage({
  params,
}: Props) {

  const { slug } =
    await params;


  const response =
    await getArticleBySlug(slug);


  const article =
    response.data?.[0];


  if (!article) {
    notFound();
  }


  return (
    <>

      <Navbar />

      <main>

        <BlogArticle
          article={article}
        />

        <BlogCTA />

      </main>

      <Footer />

    </>
  );
}