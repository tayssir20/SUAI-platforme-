"use client";


import {
Phone,
Code2
} from "lucide-react";


import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";


import DepartmentCard from "./DepartmentCard";


import styles from "./departments.module.css";



const departments=[

{

title:"Call Center",

description:
"Optimisez votre relation client grâce à nos équipes spécialisées.",


items:[

"Support client",

"Télévente",

"Fidélisation",

"Gestion multicanal"

],


icon:<Phone size={32}/>

},



{

title:"Département IT",

description:
"Des solutions digitales adaptées aux besoins modernes.",


items:[

"Développement logiciel",

"Helpdesk",

"Intelligence artificielle",

"Transformation digitale"

],


icon:<Code2 size={32}/>

}


];



export default function Departments(){


return (


<Section variant="soft">


<Container>



<SectionHeader

badge="NOS EXPERTISES"

title="Deux départements, une seule vision"

description="SUAI combine expertise humaine et innovation technologique pour accompagner la croissance des entreprises."

/>





<div className={styles.grid}>


{
departments.map((department)=>(


<DepartmentCard

key={department.title}

{...department}

/>


))

}


</div>




</Container>


</Section>


)


}