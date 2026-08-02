"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

import styles from "./departments.module.css";


type Props = {

title:string;

description:string;

items:string[];

icon:React.ReactNode;

};


export default function DepartmentCard({

title,
description,
items,
icon

}:Props){


return (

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
duration:.6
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




<ul className={styles.list}>


{
items.map(item=>(

<li key={item}>

<span>
✓
</span>

{item}

</li>

))

}


</ul>




<Button
href="#"
icon
>

Découvrir

</Button>


</Card>


</motion.div>


)

}