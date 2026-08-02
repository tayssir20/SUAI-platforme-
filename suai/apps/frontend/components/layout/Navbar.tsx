"use client";


import Image from "next/image";
import Link from "next/link";

import {
ChevronDown,
Menu,
X,
Headphones,
Code2
} from "lucide-react";

import { useState } from "react";

import { AnimatePresence, motion } from "framer-motion";


import Button from "@/components/ui/Button";


import styles from "./navbar.module.css";



const links=[

{
name:"Secteurs",
href:"/secteurs"
},

{
name:"Références",
href:"/references"
},

{
name:"À propos",
href:"/about"
},

{
name:"Carrières",
href:"/careers"
},

{
name:"Blog",
href:"/blog"
}

];



export default function Navbar(){


const [open,setOpen]=useState(false);

const [servicesOpen,setServicesOpen]=useState(false);



return (


<header className={styles.header}>


<nav className={styles.nav}>


{/* LOGO */}


<Link href="/" >

<Image

src="/images/logo.png"

alt="SUAI"

width={150}

height={50}

priority

/>

</Link>





{/* DESKTOP */}


<div className={styles.menu}>


<div

className={styles.dropdown}

onMouseEnter={()=>setServicesOpen(true)}

onMouseLeave={()=>setServicesOpen(false)}

>


<button className={styles.link}>

Services

<ChevronDown size={16}/>

</button>



<AnimatePresence>


{

servicesOpen &&

<motion.div

initial={{

opacity:0,

y:-10

}}

animate={{

opacity:1,

y:0

}}

exit={{

opacity:0,

y:-10

}}

className={styles.dropdownMenu}

>


<Link href="/services/call-center">


<Headphones size={18}/>

Call Center


</Link>



<Link href="/services/it">


<Code2 size={18}/>

Solutions IT


</Link>



</motion.div>


}



</AnimatePresence>



</div>






{

links.map(link=>(


<Link

key={link.name}

href={link.href}

className={styles.link}

>

{link.name}

</Link>


))

}



</div>







{/* RIGHT */}


<div className={styles.right}>


<span>

FR | EN

</span>


<Button href="/quote">
    Demander un devis
</Button>


</div>






{/* MOBILE BUTTON */}


<button

className={styles.mobileButton}

onClick={()=>setOpen(!open)}

>

{

open ?

<X size={30}/>

:

<Menu size={30}/>

}


</button>



</nav>





{/* MOBILE MENU */}


<AnimatePresence>


{

open &&


<motion.div

initial={{
height:0,
opacity:0
}}

animate={{
height:"auto",
opacity:1
}}

exit={{
height:0,
opacity:0
}}

className={styles.mobileMenu}

>


<Link href="/services">

Services

</Link>



{

links.map(link=>(

<Link

key={link.name}

href={link.href}

>

{link.name}

</Link>

))

}



<Button href="/contact">

Demander un devis

</Button>



</motion.div>


}


</AnimatePresence>



</header>


)

}