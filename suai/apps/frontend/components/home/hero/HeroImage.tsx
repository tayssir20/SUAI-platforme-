"use client";


import Image from "next/image";

import {motion} from "framer-motion";

import HeroFloatingCards from "./HeroFloatingCards";



export default function HeroImage(){


return (

<div

className="

relative

w-full

max-w-[500px]

h-[600px]

flex

items-center

justify-center

"

>



<motion.div

initial={{
opacity:0,
scale:.9
}}

animate={{
opacity:1,
scale:1
}}

transition={{
duration:.8
}}

className="

relative

z-10

w-[420px]

"

>


<div

className="

overflow-hidden

rounded-[40px]

shadow-2xl

border

border-white

"

>


<Image

src="/images/suai-team.jpg"

alt="SUAI Team"

width={600}

height={700}

className="

object-cover

aspect-[4/5]

"

/>


</div>



</motion.div>




<HeroFloatingCards/>


</div>

)

}