"use client";


import Image from "next/image";
import { motion } from "framer-motion";



export default function Hero(){


return (

<section className="
relative
overflow-hidden
bg-[#FBFBFD]
">


{/* Gradient background */}

<div className="
absolute
top-[-200px]
right-[-200px]
w-[600px]
h-[600px]
rounded-full
bg-[#2F8AFF]
opacity-20
blur-3xl
"/>



<div className="
max-w-7xl
mx-auto
px-8
py-24
lg:py-32
grid
lg:grid-cols-2
gap-16
items-center
">



{/* LEFT CONTENT */}


<motion.div

initial={{
opacity:0,
x:-50
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:0.8
}}

>



<div className="
inline-flex
items-center
gap-2
bg-blue-50
text-[#1449C4]
px-5
py-2
rounded-full
font-semibold
text-sm
">

<span className="
w-2
h-2
rounded-full
bg-[#2F8AFF]
">
</span>

SUAI DIGITAL SERVICES

</div>





<h1 className="
mt-8
text-5xl
lg:text-7xl
font-bold
leading-[1.1]
text-[#14161C]
">


Votre partenaire


<span className="
block
text-[#1449C4]
">

relation client & IT

</span>


</h1>




<p className="
mt-8
text-xl
leading-relaxed
text-[#545866]
max-w-xl
">

Nous aidons les entreprises à améliorer
leur expérience client et accélérer leur
transformation digitale grâce à nos experts
Call Center et Technologies IT.


</p>





<div className="
flex
flex-wrap
gap-5
mt-10
">


<button
className="
bg-[#1449C4]
hover:bg-[#2F8AFF]
transition
text-white
px-8
py-4
rounded-xl
font-semibold
shadow-xl
shadow-blue-200
">

Demander un devis

</button>



<button
className="
border-2
border-[#1449C4]
text-[#1449C4]
px-8
py-4
rounded-xl
font-semibold
hover:bg-blue-50
transition
">

Découvrir nos services

</button>



</div>



</motion.div>





{/* RIGHT IMAGE */}


<motion.div

initial={{
opacity:0,
scale:0.85
}}

animate={{
opacity:1,
scale:1
}}

transition={{
duration:0.8
}}

className="
relative
"


>


<div className="
relative
rounded-[40px]
overflow-hidden
shadow-2xl
">


<Image

src="/images/suai-team.jpg"

alt="SUAI Team"

width={650}

height={650}

className="
object-cover
h-[600px]
"

/>


</div>





{/* Floating card 1 */}


<motion.div

animate={{
y:[0,-10,0]
}}

transition={{
duration:4,
repeat:Infinity
}}

className="
absolute
top-10
left-[-40px]
bg-white
rounded-2xl
shadow-xl
p-6
">


<p className="
text-sm
text-[#545866]
">

Expertise

</p>


<h3 className="
text-3xl
font-bold
text-[#1449C4]
">

10+

</h3>


<p>

Années

</p>


</motion.div>






{/* Floating card 2 */}


<div className="
absolute
bottom-10
right-[-40px]
bg-[#1449C4]
text-white
rounded-2xl
shadow-xl
p-6
">


<h3 className="
text-3xl
font-bold
">

100+

</h3>


<p>
Clients satisfaits
</p>


</div>



</motion.div>



</div>


</section>


)

}