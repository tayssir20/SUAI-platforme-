"use client";


import { ArrowRight } from "lucide-react";


export default function HeroButtons(){


return (

<div
className="
flex
flex-wrap
gap-5
mt-10
"
>


<button

className="
group
flex
items-center
gap-3

bg-[#1449C4]
hover:bg-[#2F8AFF]

transition-all

text-white

px-8
py-4

rounded-xl

font-semibold

shadow-xl
shadow-blue-200
"

>


Demander un devis


<ArrowRight

size={20}

className="
group-hover:translate-x-1
transition
"

/>


</button>





<button

className="
px-8
py-4

rounded-xl

border-2
border-[#1449C4]

text-[#1449C4]

font-semibold

hover:bg-blue-50

transition
"

>


Découvrir nos services


</button>



</div>


)

}