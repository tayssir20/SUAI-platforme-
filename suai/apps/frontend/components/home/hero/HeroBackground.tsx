"use client";

import { motion } from "framer-motion";


export default function HeroBackground(){


return (

<>

{/* BIG GRADIENT */}

<div

className="
absolute
inset-0
overflow-hidden
pointer-events-none
"

>


<motion.div

animate={{

x:[0,40,0],

y:[0,-30,0]

}}

transition={{

duration:12,

repeat:Infinity,

ease:"easeInOut"

}}

className="

absolute

top-[-200px]

right-[-150px]

w-[600px]

h-[600px]


rounded-full


bg-blue-300/30


blur-3xl

"

/>




<motion.div

animate={{

x:[0,-30,0],

y:[0,40,0]

}}

transition={{

duration:14,

repeat:Infinity,

ease:"easeInOut"

}}

className="

absolute

bottom-[-200px]

left-[-150px]


w-[500px]

h-[500px]


rounded-full


bg-[#2F8AFF]/20


blur-3xl

"

/>



</div>



{/* GRID */}

<div

className="

absolute

inset-0

bg-[linear-gradient(to_right,#1449C410_1px,transparent_1px),linear-gradient(to_bottom,#1449C410_1px,transparent_1px)]

bg-[size:80px_80px]

opacity-20

pointer-events-none

"

/>


</>

)

}