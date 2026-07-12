export default function Stats(){


const stats=[
["+10","Années expérience"],
["+100","Clients"],
["24/7","Support"],
["2","Départements"]
];


return (

<section className="
max-w-7xl
mx-auto
px-8
py-20
">


<div className="
grid
md:grid-cols-4
gap-6
">


{
stats.map(([number,text])=>(

<div
key={text}
className="
bg-white
rounded-3xl
p-8
text-center
shadow-sm
hover:shadow-xl
transition
border
border-gray-100
">


<h3 className="
text-4xl
font-bold
text-[#1449C4]
">

{number}

</h3>


<p className="
mt-3
text-[#545866]
">

{text}

</p>


</div>


))

}


</div>


</section>


)

}