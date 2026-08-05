"use client";


import { motion } from "framer-motion";

import HeroBadge from "./HeroBadge";
import HeroButtons from "./HeroButtons";


type Props = {
 data:any;
};



export default function HeroContent({
 data
}:Props){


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


<HeroBadge
text={data.heroBadge}
/>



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


{data.heroTitle}


<span

className="
block
text-[#1449C4]
"

>

{data.heroHighlight}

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

{
data.heroDescription?.[0]
?.children?.[0]
?.text
}


</p>




<HeroButtons

primary={
data.primaryButton
}

secondary={
data.secondaryButton
}

/>



</motion.div>

)

}