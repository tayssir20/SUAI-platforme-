"use client";


import {

ShoppingCart,
Landmark,
HeartPulse,
Radio,
Factory

} from "lucide-react";


import Section from "@/components/ui/Section";

import Container from "@/components/ui/Container";

import SectionHeader from "@/components/ui/SectionHeader";


import IndustryCard from "./IndustryCard";


import styles from "./industries.module.css";



const sectors=[


{

title:"E-commerce",

description:
"Améliorez votre expérience client grâce à un support performant.",

icon:<ShoppingCart size={30}/>

},



{

title:"Banque & Finance",

description:
"Solutions sécurisées pour accompagner vos clients.",

icon:<Landmark size={30}/>

},



{

title:"Santé",

description:
"Assistance spécialisée pour les professionnels de santé.",

icon:<HeartPulse size={30}/>

},



{

title:"Télécom",

description:
"Support technique et gestion des demandes clients.",

icon:<Radio size={30}/>

},



{

title:"Industrie",

description:
"Optimisation des processus et transformation digitale.",

icon:<Factory size={30}/>

}



];



export default function Industries(){


return (

<Section variant="soft">


<Container>



<SectionHeader

badge="NOS SECTEURS"

title="Des solutions adaptées à chaque industrie"

description="
Nous accompagnons des entreprises de différents secteurs avec des services personnalisés.
"

/>





<div className={styles.grid}>


{

sectors.map((sector)=>(


<IndustryCard

key={sector.title}

{...sector}

/>


))

}


</div>




</Container>


</Section>

)

}