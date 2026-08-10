import {
LucideIcon
} from "lucide-react";


import styles from "./life.module.css";



interface LifeCardProps{


icon:LucideIcon;

title:string;

description:string;


}



export default function LifeCard({

icon:Icon,

title,

description

}:LifeCardProps){


return (

<div className={styles.card}>


<div className={styles.icon}>

<Icon size={28}/>

</div>



<h3>

{title}

</h3>



<p>

{description}

</p>



</div>

)

}