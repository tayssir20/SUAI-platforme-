"use client";

import {
  Phone,
  Mail,
  MessageCircle,
  ArrowRight
} from "lucide-react";

import { motion } from "framer-motion";

import styles from "./quote.module.css";


const contacts = [
{
icon:<Phone size={22}/>,
title:"Appelez-nous",
description:"+216 XX XXX XXX"
},

{
icon:<Mail size={22}/>,
title:"Email",
description:"contact@suai.com"
},

{
icon:<MessageCircle size={22}/>,
title:"WhatsApp",
description:"Disponible 24/7"
}

];


export default function QuoteHero(){

return (

<section className={styles.hero}>


<div className={styles.glow}></div>


<div className={styles.container}>


<motion.div

className={styles.content}

initial={{
opacity:0,
y:40
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:.6
}}

>



<span className={styles.badge}>

DEMANDE DE DEVIS

</span>




<h1>

Transformons vos idées

<span>
en solutions performantes
</span>


</h1>




<p>

Vous avez un projet Call Center,
IT ou transformation digitale ?

Nos experts SUAI vous accompagnent
pour construire une solution adaptée
à vos objectifs.


</p>





<div className={styles.actions}>


<button>

Commencer mon projet

<ArrowRight size={18}/>

</button>



<button className={styles.outline}>

Nous contacter

</button>


</div>






<div className={styles.contacts}>


{

contacts.map((item)=>(


<div

className={styles.contactCard}

key={item.title}

>


<div className={styles.icon}>

{item.icon}

</div>



<div>

<strong>

{item.title}

</strong>


<p>

{item.description}

</p>


</div>


</div>


))

}


</div>





</motion.div>


</div>


</section>

)

}