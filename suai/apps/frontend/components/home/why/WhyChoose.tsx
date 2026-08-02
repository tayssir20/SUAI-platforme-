"use client";


import {

BriefcaseBusiness,
Sparkles,
Headset,
ShieldCheck

} from "lucide-react";


import Section from "@/components/ui/Section";

import Container from "@/components/ui/Container";

import SectionHeader from "@/components/ui/SectionHeader";


import WhyCard from "./WhyCard";


import styles from "./why.module.css";



const reasons=[


{

title:"Expertise métier",

description:
"Nos équipes possèdent une forte expérience dans la relation client et les solutions digitales.",

icon:<BriefcaseBusiness size={28}/>

},



{

title:"Innovation technologique",

description:
"Nous utilisons les dernières technologies pour améliorer la performance de votre entreprise.",

icon:<Sparkles size={28}/>

},



{

title:"Support 24/7",

description:
"Une assistance continue pour garantir la disponibilité de vos services.",

icon:<Headset size={28}/>

},



{

title:"Sécurité & fiabilité",

description:
"Des solutions conçues selon les meilleures pratiques de sécurité.",

icon:<ShieldCheck size={28}/>

}



];



export default function WhyChoose(){


return (


<Section>


<Container>



<SectionHeader

badge="POURQUOI SUAI"

title="Une expertise qui crée de la valeur"

description="
Nous accompagnons les entreprises avec des solutions humaines et technologiques adaptées à leurs objectifs.
"

/>





<div className={styles.wrapper}>


<div className={styles.content}>


{

reasons.map((reason)=>(


<WhyCard

key={reason.title}

{...reason}

/>


))

}


</div>




<div className={styles.visual}>


<div className={styles.glow}/>



<div className={styles.dashboard}>


<div className={styles.top}>

SUAI Performance

</div>



<div className={styles.stats}>


<div>

<strong>
98%
</strong>

<p>
Satisfaction
</p>

</div>



<div>

<strong>
24/7
</strong>

<p>
Support
</p>

</div>



<div>

<strong>
+100
</strong>

<p>
Clients
</p>

</div>



</div>



<div className={styles.chart}>


<div></div>

<div></div>

<div></div>

<div></div>


</div>



</div>



</div>



</div>




</Container>


</Section>


)

}