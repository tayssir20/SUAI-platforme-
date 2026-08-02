"use client";


import Section from "@/components/ui/Section";

import Container from "@/components/ui/Container";

import SectionHeader from "@/components/ui/SectionHeader";


import ReferenceCard from "./ReferenceCard";


import styles from "./references.module.css";



const references=[


{

name:"E-commerce",

description:
"Optimisation de l'expérience client et support multicanal."

},



{

name:"Banque & Finance",

description:
"Accompagnement client sécurisé et solutions digitales."

},



{

name:"Santé",

description:
"Gestion de la relation patient et assistance spécialisée."

},



{

name:"Télécom",

description:
"Support technique et gestion des demandes clients."

}



];



export default function References(){


return (

<Section>


<Container>



<SectionHeader

badge="NOS RÉFÉRENCES"

title="Des partenaires dans plusieurs secteurs"

description="
Nous accompagnons des entreprises de différents domaines grâce à notre expertise opérationnelle et technologique.
"

/>





<div className={styles.grid}>


{

references.map((reference)=>(


<ReferenceCard

key={reference.name}

{...reference}

/>


))

}


</div>




</Container>


</Section>


)

}