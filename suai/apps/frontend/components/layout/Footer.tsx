"use client";


import Image from "next/image";
import Link from "next/link";


import {
FaLinkedin,
FaFacebook,
FaInstagram
} from "react-icons/fa";


import styles from "./footer.module.css";



const companyLinks=[

{
name:"À propos",
href:"/about"
},

{
name:"Références",
href:"/references"
},

{
name:"Carrières",
href:"/careers"
},

{
name:"Contact",
href:"/contact"
}

];



const services=[

"Call Center",

"Solutions IT",

"Développement logiciel",

"Transformation digitale"

];



export default function Footer(){


return (

<footer className={styles.footer}>


<div className={styles.glow}/>



<div className={styles.container}>


<div className={styles.grid}>


{/* BRAND */}


<div>


<Link href="/">

<Image

src="/images/logo.png"

alt="SUAI"

width={150}

height={50}

/>

</Link>



<p className={styles.description}>

Solutions Call Center & IT
pour accompagner votre transformation digitale
et améliorer votre performance.

</p>



<div className={styles.socials}>


<a href="#">

<FaLinkedin/>

</a>


<a href="#">

<FaFacebook/>

</a>


<a href="#">

<FaInstagram/>

</a>


</div>


</div>






{/* COMPANY */}


<div>


<h4>

Entreprise

</h4>



<ul>

{

companyLinks.map((item)=>(


<li key={item.name}>


<Link href={item.href}>

{item.name}

</Link>


</li>


))

}


</ul>


</div>







{/* SERVICES */}


<div>


<h4>

Services

</h4>



<ul>

{

services.map(service=>(


<li key={service}>

{service}

</li>


))

}


</ul>


</div>







{/* CONTACT */}


<div>


<h4>

Contact

</h4>



<ul>


<li>

📍 Tunisie

</li>


<li>

✉ contact@suai.com

</li>


<li>

☎ +216 XX XXX XXX

</li>


</ul>


</div>




</div>








<div className={styles.bottom}>


<p>

© 2026 SUAI. Tous droits réservés.

</p>



<div>


<Link href="/privacy">

Politique de confidentialité

</Link>



<Link href="/terms">

Conditions d'utilisation

</Link>


</div>


</div>



</div>



</footer>


)

}