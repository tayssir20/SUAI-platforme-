import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import CareerHero from "@/components/careers/CareerHero";
import JobOffers from "@/components/careers/jobs/JobOffers";
import WhyJoin from "@/components/careers/why/WhyJoin";
import LifeAtSuai from "@/components/careers/life/LifeAtSuai";
import RecruitmentProcess from "@/components/careers/process/RecruitmentProcess";
import CareerCTA from "@/components/careers/cta/CareerCTA";


export default function CareersPage() {

  return (
    <>

      <Navbar />

      <main>

        <CareerHero />

        <JobOffers />

        <WhyJoin />

        <LifeAtSuai />

        <RecruitmentProcess />

        <CareerCTA />

      </main>

      <Footer />

    </>
  );

}