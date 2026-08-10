"use client";


import Image from "next/image";
import { motion } from "framer-motion";


export default function CareerHeroImage(){


return (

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
w-full
max-w-lg
"

>


<div

className="
absolute
inset-0

bg-[#1449C4]/20

blur-3xl

rounded-full

"

/>



<Image

src="/images/career-team.jpg"

alt="SUAI Team"

width={600}

height={600}

priority

className="
relative

rounded-3xl

shadow-2xl

object-cover

"
/>



</motion.div>


)

}