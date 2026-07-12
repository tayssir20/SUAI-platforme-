export default function WhyChoose(){

const items=[
"Expertise métier",
"Technologies modernes",
"Accompagnement personnalisé",
"Performance mesurable"
];


return (

<section className="
bg-white
py-20
">


<div className="
max-w-7xl
mx-auto
px-8
">


<h2 className="
text-4xl
font-bold
text-center
text-[#14161C]
">

Pourquoi choisir SUAI ?

</h2>



<div className="
grid
md:grid-cols-4
gap-6
mt-12
">


{
items.map((item)=>(


<div
key={item}
className="
bg-[#FBFBFD]
rounded-2xl
p-8
text-center
font-semibold
text-[#545866]
hover:-translate-y-2
transition
shadow-sm
">


<div className="
text-[#1449C4]
text-3xl
mb-4
">
✓
</div>


{item}


</div>


))

}


</div>


</div>


</section>

);

}