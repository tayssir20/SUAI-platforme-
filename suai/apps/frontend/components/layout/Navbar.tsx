"use client";


import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";


export default function Navbar(){


const [open,setOpen] = useState(false);



const links=[
{
name:"Accueil",
href:"/"
},
{
name:"Services",
href:"/services"
},
{
name:"Secteurs",
href:"/secteurs"
},
{
name:"Références",
href:"/references"
},
{
name:"À propos",
href:"/about"
},
{
name:"Contact",
href:"/contact"
}
];



return (


<header className="
sticky
top:0
z-50
bg-white/80
backdrop-blur-xl
border-b
border-gray-100
">


<nav className="
max-w-7xl
mx-auto
px-8
py-5
flex
items-center
justify-between
">


{/* Logo */}

<Link href="/">

<Image

src="/images/logo.png"

alt="SUAI"

width={150}

height={50}

/>

</Link>





{/* Desktop menu */}


<div className="
hidden
lg:flex
items-center
gap-8
">


{
links.map(link=>(


<Link

key={link.name}

href={link.href}

className="
text-[#545866]
font-medium
hover:text-[#1449C4]
transition
"

>

{link.name}

</Link>


))

}


</div>






{/* CTA desktop */}


<div className="
hidden
lg:block
">


<Link

href="/contact"

className="
bg-[#1449C4]
hover:bg-[#2F8AFF]
text-white
px-6
py-3
rounded-xl
font-semibold
transition
shadow-lg
shadow-blue-200
"

>


Demander un devis


</Link>


</div>






{/* Mobile button */}



<button

onClick={()=>setOpen(!open)}

className="
lg:hidden
text-[#1449C4]
"


>

{

open ?

<X size={30}/>

:

<Menu size={30}/>

}


</button>



</nav>







{/* Mobile menu */}



{

open &&

<div className="
lg:hidden
bg-white
border-t
border-gray-100
px-8
py-6
">


<div className="
flex
flex-col
gap-5
">


{
links.map(link=>(


<Link

key={link.name}

href={link.href}

onClick={()=>setOpen(false)}

className="
text-[#545866]
font-medium
hover:text-[#1449C4]
"

>

{link.name}

</Link>


))

}




<Link

href="/contact"

className="
bg-[#1449C4]
text-white
text-center
px-6
py-3
rounded-xl
font-semibold
"

>

Demander un devis

</Link>



</div>


</div>


}



</header>


)

}