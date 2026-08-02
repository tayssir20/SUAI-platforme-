"use client";

import { motion } from "framer-motion";

import Card from "@/components/ui/Card";

import styles from "./why.module.css";


type WhyCardProps = {

title:string;

description:string;

icon:React.ReactNode;

};


export default function WhyCard({

title,
description,
icon

}:WhyCardProps){


return (

<motion.div

initial={{
opacity:0,
x:-30
}}

whileInView={{
opacity:1,
x:0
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



<div>

<h3 className={styles.title}>

{title}

</h3>



<p className={styles.description}>

{description}

</p>


</div>



</Card>


</motion.div>

)

}