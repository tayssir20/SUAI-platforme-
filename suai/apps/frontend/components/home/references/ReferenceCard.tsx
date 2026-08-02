"use client";


import { motion } from "framer-motion";

import Card from "@/components/ui/Card";

import styles from "./references.module.css";


type ReferenceCardProps={

name:string;

description:string;

};



export default function ReferenceCard({

name,
description

}:ReferenceCardProps){


return (

<motion.div

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:.5
}}

>


<Card className={styles.card}>


<div className={styles.logo}>

{name.charAt(0)}

</div>



<h3 className={styles.title}>

{name}

</h3>



<p className={styles.description}>

{description}

</p>



<div className={styles.link}>

Découvrir →

</div>


</Card>


</motion.div>

)

}