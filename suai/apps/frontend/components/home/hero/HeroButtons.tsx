"use client";


import {ArrowRight} from "lucide-react";


type Props={

primary:string;

secondary:string;

};



export default function HeroButtons({

primary,

secondary

}:Props){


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


{primary}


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


{secondary}


</button>


</div>

)

}