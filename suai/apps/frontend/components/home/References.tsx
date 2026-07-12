export default function References(){

const references=[
{
name:"E-commerce",
description:"Optimisation de l'expérience client et support multicanal"
},

{
name:"Banque & Finance",
description:"Accompagnement client sécurisé et solutions digitales"
},

{
name:"Santé",
description:"Gestion relation patient et assistance spécialisée"
},

{
name:"Télécom",
description:"Support technique et gestion des demandes clients"
}

];


return (

<section className="
py-24
bg-white
">


<div className="
max-w-7xl
mx-auto
px-8
">


<div className="
text-center
">


<p className="
text-[#1449C4]
font-semibold
tracking-widest
uppercase
">

Nos références

</p>



<h2 className="
mt-4
text-4xl
font-bold
text-[#14161C]
">

Des partenaires dans plusieurs secteurs

</h2>


<p className="
mt-5
text-[#545866]
max-w-2xl
mx-auto
">

Nous accompagnons des entreprises de différents
domaines grâce à notre expertise opérationnelle
et technologique.

</p>


</div>





<div className="
grid
md:grid-cols-4
gap-6
mt-14
">


{
references.map((ref)=>(


<div
key={ref.name}
className="
group
rounded-3xl
p-8
bg-[#FBFBFD]
border
border-gray-100
hover:bg-[#1449C4]
transition
duration-300
">


<h3 className="
text-xl
font-bold
text-[#1449C4]
group-hover:text-white
">

{ref.name}

</h3>



<p className="
mt-4
text-[#545866]
group-hover:text-white/80
">

{ref.description}

</p>


</div>


))

}


</div>


</div>


</section>

)

}