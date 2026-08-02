import {
  CheckCircle,
  Phone,
  MessageCircle,
  ShieldCheck,
  Users,
  Star
} from "lucide-react";

import Button from "@/components/ui/Button";

import styles from "./cta.module.css";


const stats = [

{
icon:<ShieldCheck size={22}/>,
title:"Projets garantis"
},


{
icon:<Star size={22}/>,
title:"Agence 5 étoiles"
},


{
icon:<Users size={22}/>,
title:"+100 clients satisfaits"
}


];



export default function QuoteCTA(){


return (

<section className={styles.wrapper}>


<div className={styles.content}>


<span className={styles.badge}>
Agence certifiée • Excellence digitale
</span>



<h2>
Prêt à lancer votre projet ?
</h2>



<p>

Contactez SUAI dès aujourd'hui pour une consultation
gratuite et découvrez comment nous pouvons accompagner
votre transformation digitale.

</p>




<div className={styles.actions}>


<a
href="https://wa.me/21600000000"
className={styles.whatsapp}
>


<MessageCircle size={20}/>

Discuter sur WhatsApp


</a>




<a
href="tel:+21600000000"
className={styles.call}
>


<Phone size={20}/>

Appeler maintenant


</a>



</div>




<div className={styles.stats}>


{

stats.map((item)=>(


<div
key={item.title}
className={styles.stat}
>


<div className={styles.icon}>

{item.icon}

</div>


<span>
{item.title}
</span>


</div>


))

}



</div>



</div>


</section>

)

}