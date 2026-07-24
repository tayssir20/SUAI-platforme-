"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";


export default function Navbar() {


const [open, setOpen] = useState(false);



const links = [
{
name: "Accueil",
href: "/",
},

{
name: "Services",
href: "/services",
},

{
name: "Secteurs",
href: "/secteurs",
},

{
name: "Références",
href: "/references",
},

{
name: "À propos",
href: "/about",
},

{
name: "Contact",
href: "/contact",
},

];




return (

<header
className="
sticky
top-0
z-50
w-full
bg-white/80
backdrop-blur-xl
border-b
border-gray-100
"
>


<nav
className="
max-w-7xl
mx-auto
px-6
lg:px-8
py-4
flex
items-center
justify-between
"
>



{/* LOGO */}

<Link
href="/"
className="
flex
items-center
"
>

<Image

src="/images/logo.png"

alt="SUAI"

width={150}

height={50}

priority

/>

</Link>






{/* DESKTOP NAVIGATION */}

<div
className="
hidden
lg:flex
items-center
gap-10
"
>


{
links.map((link)=>(


<Link

key={link.name}

href={link.href}

className="
relative
text-[#545866]
font-medium
transition
hover:text-[#1449C4]

after:absolute
after:left-0
after:-bottom-2
after:h-[2px]
after:w-0
after:bg-[#1449C4]
after:transition-all
hover:after:w-full

"

>

{link.name}


</Link>


))
}


</div>







{/* DESKTOP CTA */}

<div
className="
hidden
lg:block
"
>


<Link

href="/contact"

className="
bg-[#1449C4]
hover:bg-[#2F8AFF]

text-white

px-6
py-3

rounded-full

font-semibold

transition

shadow-lg
shadow-blue-200

"

>

Demander un devis

</Link>


</div>







{/* MOBILE BUTTON */}

<button

onClick={()=>setOpen(!open)}

className="
lg:hidden
text-[#1449C4]
hover:scale-105
transition
"

aria-label="Toggle menu"

>

{

open ?

<X size={30}/>

:

<Menu size={30}/>

}


</button>




</nav>








{/* MOBILE MENU */}

<div

className={`
lg:hidden
overflow-hidden
transition-all
duration-500
bg-white

${
open
?
"max-h-screen opacity-100 border-t border-gray-100"
:
"max-h-0 opacity-0"
}

`}

>


<div
className="
px-6
py-8
flex
flex-col
gap-6
"
>


{
links.map((link)=>(


<Link

key={link.name}

href={link.href}

onClick={()=>setOpen(false)}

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






<Link

href="/contact"

onClick={()=>setOpen(false)}

className="
bg-[#1449C4]
hover:bg-[#2F8AFF]

text-white

text-center

px-6
py-3

rounded-full

font-semibold

transition

"

>

Demander un devis

</Link>





</div>


</div>






</header>


);

}