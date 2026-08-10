import { notFound } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { getJobBySlug } from "@/lib/strapi";

import JobDetail from "@/components/careers/details/JobDetail";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function JobPage({ params }: Props) {
  const { slug } = await params;

  console.log("SLUG REÇU :", slug);

  const response = await getJobBySlug(slug);

  console.log("RÉPONSE STRAPI JOB :", response);

  const job = response.data?.[0];

  console.log("JOB :", job);

  if (!job) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main>
        <JobDetail job={job} />
      </main>

      <Footer />
    </>
  );
}