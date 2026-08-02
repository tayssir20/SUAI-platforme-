"use client";

import { motion } from "framer-motion";

import Card from "@/components/ui/Card";

import styles from "./industries.module.css";


type IndustryCardProps = {

title:string;

description:string;

icon:React.ReactNode;

};



export default function IndustryCard({

title,
description,
icon

}:IndustryCardProps){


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


<div className={styles.icon}>

{icon}

</div>



<h3 className={styles.title}>

{title}

</h3>



<p className={styles.description}>

{description}

</p>



<div className={styles.arrow}>

→

</div>


</Card>


</motion.div>

)

}