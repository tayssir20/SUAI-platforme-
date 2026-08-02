"use client";


import { motion } from "framer-motion";

import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";


import styles from "./cta.module.css";



export default function CTA(){


return (

<Section>


<Container>


<motion.div

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:.7
}}


className={styles.wrapper}

>


<div className={styles.glow}/>



<div className={styles.content}>


<p className={styles.badge}>

SUAI DIGITAL SERVICES

</p>



<h2 className={styles.title}>

Construisons ensemble
<span>
 votre avenir digital
</span>

</h2>



<p className={styles.description}>

Nos experts sont prêts à accompagner votre entreprise
avec des solutions Call Center, IT et Intelligence Artificielle.

</p>



<div className={styles.actions}>


<Button

href="/contact"

variant="primary"

>

Demander un devis

</Button>



<Button

href="/services"

variant="outline"

>

Découvrir nos services

</Button>



</div>



</div>


</motion.div>


</Container>


</Section>


)

}