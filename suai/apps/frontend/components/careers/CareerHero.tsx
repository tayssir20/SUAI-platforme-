"use client";


import CareerHeroBackground from "./CareerHeroBackground";
import CareerHeroContent from "./CareerHeroContent";
import CareerHeroImage from "./CareerHeroImage";


export default function CareerHero(){

return (

<section
id="careers"
className="
relative
overflow-hidden
bg-[#FBFBFD]
"
>


<CareerHeroBackground/>


<div
className="
relative
max-w-7xl
mx-auto

px-6
lg:px-8

py-20
lg:py-28

grid
lg:grid-cols-2

gap-16

items-center
"
>


{/* CONTENT */}

<div
className="
relative
z-10
"
>

<CareerHeroContent/>

</div>




{/* IMAGE */}

<div
className="
relative
flex
justify-center
"
>

<CareerHeroImage/>

</div>



</div>


</section>

)

}