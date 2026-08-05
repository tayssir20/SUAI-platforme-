"use client";

import {motion} from "framer-motion";


type Props={
 text:string;
};


export default function HeroBadge({
 text
}:Props){


return (

<motion.div

initial={{
opacity:0,
y:20
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:.6
}}

className="
inline-flex
items-center
gap-3
px-5
py-2.5
rounded-full
bg-blue-50
text-[#1449C4]
font-semibold
text-sm
"

>


<span

className="
w-2.5
h-2.5
rounded-full
bg-[#2F8AFF]
animate-pulse
"

/>


{text}


</motion.div>

)

}