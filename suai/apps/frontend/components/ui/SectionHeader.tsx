"use client";

import Badge from "./Badge";
import styles from "./ui.module.css";


type SectionHeaderProps = {

badge:string;

title:string;

description:string;

};


export default function SectionHeader({

badge,
title,
description

}:SectionHeaderProps){


return (

<div className={styles.sectionHeader}>


<Badge>

{badge}

</Badge>



<h2 className={styles.sectionTitle}>

{title}

</h2>



<p className={styles.sectionDescription}>

{description}

</p>



</div>

)

}