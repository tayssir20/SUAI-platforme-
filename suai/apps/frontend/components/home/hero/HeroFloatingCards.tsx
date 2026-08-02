"use client";


import { motion } from "framer-motion";

import {
  Users,
  Clock
} from "lucide-react";



export default function HeroFloatingCards(){


return (

<>



{/* TOP CARD */}

<motion.div


initial={{
opacity:0,
x:-20
}}


animate={{
opacity:1,
x:0,
y:[0,-10,0]
}}


transition={{

opacity:{
duration:.8,
delay:.5
},

x:{
duration:.8,
delay:.5
},

y:{
duration:5,
repeat:Infinity,
ease:"easeInOut"
}

}}


className="

absolute

top-24

left-4

lg:left-[-20px]

z-20


bg-white/80

backdrop-blur-xl


shadow-xl


rounded-2xl


px-4

py-3


flex

items-center

gap-3


border

border-white/60

"

>


<div

className="

w-10

h-10

rounded-xl

bg-blue-100

flex

items-center

justify-center

text-[#1449C4]

"

>

<Users size={20}/>

</div>



<div>

<p

className="
text-xl
font-bold
text-[#14161C]
"

>

500+

</p>


<p

className="
text-xs
text-gray-500
"

>

Agents

</p>


</div>


</motion.div>







{/* BOTTOM CARD */}


<motion.div


initial={{
opacity:0,
x:20
}}


animate={{
opacity:1,
x:0,
y:[0,12,0]
}}


transition={{

opacity:{
duration:.8,
delay:.7
},

x:{
duration:.8,
delay:.7
},

y:{
duration:6,
repeat:Infinity,
ease:"easeInOut"
}

}}



className="

absolute

bottom-24

right-4

lg:right-[-20px]


z-20


bg-white/80


backdrop-blur-xl


shadow-xl


rounded-2xl


px-4

py-3


flex

items-center

gap-3


border

border-white/60

"

>


<div

className="

w-10

h-10

rounded-xl

bg-blue-100

flex

items-center

justify-center

text-[#1449C4]

"

>

<Clock size={20}/>

</div>



<div>

<p

className="
text-xl
font-bold
text-[#14161C]
"

>

24/7

</p>


<p

className="
text-xs
text-gray-500
"

>

Support

</p>


</div>


</motion.div>



</>

)

}