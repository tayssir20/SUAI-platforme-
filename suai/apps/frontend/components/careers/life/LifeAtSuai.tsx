import LifeCard from "./LifeCard";
import styles from "./life.module.css";

import {
  Users,
  Lightbulb,
  GraduationCap,
  HeartHandshake,
  Rocket,
  Globe
} from "lucide-react";


const lifeItems = [

{
icon: Users,
title:"Une équipe soudée",
description:
"Chez SUAI, nous croyons au travail collaboratif et à l'entraide entre les équipes."
},


{
icon: Lightbulb,
title:"Innovation permanente",
description:
"Nous travaillons sur des solutions modernes autour de l'IT, du digital et de l'intelligence artificielle."
},


{
icon: GraduationCap,
title:"Développement des talents",
description:
"Nous accompagnons nos collaborateurs avec des formations et des opportunités d'évolution."
},


{
icon: HeartHandshake,
title:"Culture humaine",
description:
"Nous plaçons l'humain au centre de notre stratégie avec un environnement respectueux."
},


{
icon: Rocket,
title:"Projets ambitieux",
description:
"Participez à des projets innovants ayant un impact réel pour nos clients."
},


{
icon: Globe,
title:"Ouverture internationale",
description:
"Travaillez dans un environnement multiculturel avec des équipes internationales."
}

];



export default function LifeAtSuai(){

return (

<section className={styles.section}>


<div className={styles.container}>


{/* HEADER */}

<div className={styles.header}>


<span className={styles.badge}>
Notre environnement
</span>


<h2>

La vie chez
<span>
{" "}SUAI
</span>

</h2>


<p>

Découvrez une culture basée sur
la collaboration, l’innovation et
l’évolution professionnelle.

</p>


</div>




{/* CARDS */}

<div className={styles.grid}>


{

lifeItems.map((item,index)=>(

<LifeCard

key={index}

icon={item.icon}

title={item.title}

description={item.description}

/>

))

}


</div>



</div>


</section>

)

}