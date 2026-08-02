"use client";


import { motion } from "framer-motion";

import HeroBadge from "./HeroBadge";

import HeroButtons from "./HeroButtons";



export default function HeroContent(){


return (

<motion.div

initial={{
opacity:0,
x:-40
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:.8
}}

>


<HeroBadge />



<h1

className="
mt-8

text-5xl

lg:text-7xl

font-bold

leading-[1.1]

tracking-tight

text-[#14161C]

"

>


Votre partenaire stratégique


<span

className="
block

text-[#1449C4]

"

>

en Call Center & IT

</span>



</h1>





<p

className="
mt-8

max-w-xl

text-lg

lg:text-xl

leading-relaxed

text-[#545866]

"

>

Nous combinons expertise humaine et innovation digitale
pour accélérer votre croissance grâce à nos solutions
Call Center et IT.

</p>





<HeroButtons />



</motion.div>

)

}