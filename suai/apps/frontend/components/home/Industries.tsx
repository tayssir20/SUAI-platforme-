export default function Industries(){


const sectors=[
"E-commerce",
"Banque & Finance",
"Santé",
"Télécom",
"Industrie"
];


return (

<section className="
max-w-7xl
mx-auto
px-8
py-20
">


<h2 className="
text-4xl
font-bold
text-center
">

Secteurs d'activité

</h2>



<div className="
grid
grid-cols-2
md:grid-cols-5
gap-5
mt-12
">


{
sectors.map(sector=>(


<div
key={sector}
className="
bg-white
rounded-2xl
p-6
text-center
shadow-sm
border
border-gray-100
hover:shadow-xl
transition
font-medium
text-[#545866]
">


{sector}


</div>


))

}


</div>


</section>

);

}