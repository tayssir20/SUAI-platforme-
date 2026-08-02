"use client";


import { useState } from "react";

import { ChevronDown } from "lucide-react";

import { AnimatePresence, motion } from "framer-motion";

import styles from "./quote.module.css";



const questions = [


{
question:
"Quels services propose SUAI ?",

answer:
"SUAI accompagne les entreprises avec des solutions Call Center, IT, transformation digitale et intelligence artificielle adaptées à leurs besoins."
},



{
question:
"Combien coûte une solution proposée par SUAI ?",

answer:
"Le coût dépend de votre projet, du volume d'activité et des fonctionnalités nécessaires. Notre équipe réalise une étude personnalisée après votre demande."
},



{
question:
"Quel est le délai pour démarrer un projet ?",

answer:
"Après analyse de votre besoin, nous préparons une proposition détaillée avec un planning adapté à votre projet."
},



{
question:
"Proposez-vous un accompagnement après la mise en production ?",

answer:
"Oui, SUAI assure un suivi continu et un support afin de garantir la performance et la disponibilité de vos solutions."
},



{
question:
"Travaillez-vous avec des entreprises internationales ?",

answer:
"Oui, nous accompagnons des entreprises locales et internationales avec des solutions adaptées aux différents marchés."
}


];





export default function FAQ(){


const [open,setOpen]=useState<number | null>(null);



return (


<section className={styles.faqSection}>


<div className={styles.faqContainer}>


<div className={styles.faqHeader}>


<span>

QUESTIONS FRÉQUENTES

</span>


<h2>

Retrouvez les réponses aux questions courantes

</h2>


<p>

Une question sur nos services ?
Notre équipe est disponible pour vous accompagner.

</p>


</div>





<div className={styles.faqList}>


{

questions.map((item,index)=>(


<div

key={index}

className={styles.faqItem}

>


<button

className={styles.faqButton}

onClick={()=>


setOpen(

open===index

?

null

:

index

)

}

>


<span>

{item.question}

</span>



<ChevronDown

size={20}

className={

open===index

?

styles.rotate

:

""

}

/>


</button>




<AnimatePresence>


{

open===index &&


<motion.div

initial={{

height:0,

opacity:0

}}

animate={{

height:"auto",

opacity:1

}}

exit={{

height:0,

opacity:0

}}

className={styles.answer}

>


<p>

{item.answer}

</p>


</motion.div>


}


</AnimatePresence>



</div>


))

}


</div>


</div>


</section>


)

}