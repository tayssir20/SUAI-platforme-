"use client";


import {
MapPin,
Phone,
Mail,
Clock
} from "lucide-react";


import styles from "./quote.module.css";



const informations=[

{
icon:<MapPin size={24}/>,
title:"Notre siège social",
content:
"Tunis, Tunisie"
},


{
icon:<Phone size={24}/>,
title:"Téléphone",
content:
"+216 XX XXX XXX"
},


{
icon:<Mail size={24}/>,
title:"Email",
content:
"contact@suai.com"
},


{
icon:<Clock size={24}/>,
title:"Heures d'ouverture",
content:
"Lundi - Vendredi : 09:00 - 18:00"
}


];



export default function ContactInfo(){


return (

<section className={styles.contactSection}>


<div className={styles.contactContainer}>


<div className={styles.contactHeader}>


<span>
INFORMATIONS DE CONTACT
</span>


<h2>
Vous préférez nous contacter directement ?
</h2>


<p>
Notre équipe SUAI reste disponible
pour répondre à toutes vos questions.
</p>


</div>





<div className={styles.contactGrid}>


{

informations.map((item)=>(


<div

key={item.title}

className={styles.infoCard}

>


<div className={styles.infoIcon}>

{item.icon}

</div>



<div>


<h3>
{item.title}
</h3>


<p>
{item.content}
</p>


</div>


</div>


))

}


</div>



</div>


</section>

)

}