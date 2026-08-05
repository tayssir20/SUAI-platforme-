"use client";

import {
    Users,
    Building2,
    Headphones,
    Briefcase
} from "lucide-react";

import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";

import StatCard from "./StatCard";

import styles from "./stats.module.css";


type Props = {
    data:any;
};



const icons = {

    users:<Users size={28}/>,

    building:<Building2 size={28}/>,

    headphones:<Headphones size={28}/>,

    briefcase:<Briefcase size={28}/>,

};



export default function Stats({
    data
}:Props){


return(

<Section>


<Container>



<div className={styles.header}>


<span className={styles.badge}>

{
data.statsBadge
}

</span>



<h2>

{
data.statsTitle
}

</h2>



<p>

{
data.statsDescription?.[0]?.children?.[0]?.text
}

</p>



</div>





<div className={styles.grid}>


{

data.statistics?.map((item:any)=>(


<StatCard


key={item.id}


number={item.number}


label={item.label}


icon={
icons[item.icon as keyof typeof icons]
}


/>


))


}



</div>



</Container>


</Section>


)


}