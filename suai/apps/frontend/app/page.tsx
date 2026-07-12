import Navbar from "../components/layout/Navbar";

import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import Departments from "../components/home/Departments";
import WhyChoose from "../components/home/WhyChoose";
import Industries from "../components/home/Industries";
import References from "@/components/home/References";
import CTA from "../components/home/CTA";

import Footer from "../components/layout/Footer";


export default function Home() {

  return (

    <div className="min-h-screen bg-[#FBFBFD]">

      <Navbar />

      <main>

        <Hero />

        <Stats />

        <Departments />

        <WhyChoose />

        <Industries />

        <References />

        <CTA />

      </main>


      <Footer />


    </div>

  );

}