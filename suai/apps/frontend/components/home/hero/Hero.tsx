"use client";


import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";


type HeroProps = {

data:any;

};



export default function Hero({
data
}:HeroProps){


return (

<section

className="
relative
overflow-hidden
bg-[#FBFBFD]
"

>


<HeroBackground />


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

gap-12

items-center
"

>


<div
className="
relative
z-20
"
>

<HeroContent data={data}/>

</div>




<div

className="
relative
flex
justify-center
items-center
"

>

<HeroImage image={data.heroImage}/>

</div>


</div>


</section>

)

}