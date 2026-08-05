import styles from "./page.module.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/hero/Hero";
import Stats from "@/components/home/stats/Stats";
import Departments from "@/components/home/departments/Departments";
import WhyChoose from "@/components/home/why/WhyChoose";
import Industries from "@/components/home/industries/Industries";
import CTA from "@/components/home/cta/CTA";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import GradientBackground from "@/components/ui/GradientBackground";
import GridBackground from "@/components/ui/GridBackground";

import { getHome } from "@/lib/strapi";


export default async function Home(){


const response = await getHome();

const home = response.data;


return (

<>

<Navbar/>


<main className={styles.main}>


<GradientBackground/>

<GridBackground/>


<Hero data={home}/>


<Section>
<Container>
<Stats data={home}/>
</Container>
</Section>


<Section variant="soft">
<Container>
<Departments/>
</Container>
</Section>


<Section>
<Container>
<WhyChoose/>
</Container>
</Section>


<Section variant="soft">
<Container>
<Industries/>
</Container>
</Section>


<section className={styles.cta}>

<Container>

<CTA/>

</Container>

</section>


</main>


<Footer/>

</>

)

}