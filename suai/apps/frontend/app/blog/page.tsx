import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import BlogHero from "@/components/blog/BlogHero";
import BlogFilters from "@/components/blog/BlogFilters";
import BlogGrid from "@/components/blog/BlogGrid";
import BlogCTA from "@/components/blog/BlogCTA";

import { getArticles } from "@/lib/strapi";


export default async function BlogPage() {

  const response =
    await getArticles();

  const articles =
    response.data ?? [];


  return (
    <>

      <Navbar />

      <main>

        <BlogHero />

        <BlogFilters />

        <BlogGrid
          articles={articles}
        />

        <BlogCTA />

      </main>

      <Footer />

    </>
  );
}