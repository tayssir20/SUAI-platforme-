import {
MapPin,
Briefcase,
Clock,
CalendarDays
} from "lucide-react";

import styles from "./job-detail.module.css";

import ApplyForm from "../apply/ApplyForm";



function extractText(blocks:any[]){

if(!blocks){
return "";
}


return blocks
.map((block)=>


block.children
?.map((child:any)=>child.text)
.join("")

)
.join("\n\n");


}



function formatDate(date:string){

return new Intl.DateTimeFormat(
"fr-FR",
{
day:"numeric",
month:"long",
year:"numeric"
}
)
.format(
new Date(date)
);

}





export default function JobDetail({
job
}:{
job:any;
}){


return (

<section
className="
py-24
bg-slate-50
"
>


<div
className="
max-w-7xl
mx-auto
px-6
"
>



{/* HEADER */}


<div
className="
bg-white
rounded-3xl
p-10
shadow
"
>


<span
className="
text-[#1449C4]
font-semibold
"
>

{job.department}

</span>



<h1
className="
mt-4
text-5xl
font-bold
text-slate-900
"
>

{job.title}

</h1>




<div
className="
mt-6
flex
flex-wrap
gap-6
text-slate-600
"
>


<div className="flex gap-2 items-center">

<Briefcase size={18}/>

{job.employmentType}

</div>



<div className="flex gap-2 items-center">

<MapPin size={18}/>

{job.location}

</div>



<div className="flex gap-2 items-center">

<Clock size={18}/>

{job.experience}

</div>



<div className="flex gap-2 items-center">

<CalendarDays size={18}/>

Candidature avant le :

{formatDate(job.deadline)}

</div>


</div>


</div>







{/* DESCRIPTION */}



<div
className="
mt-12
bg-white
rounded-3xl
p-10
shadow
"
>


<h2
className="
text-3xl
font-bold
mb-6
"
>

Description du poste

</h2>


<p
className="
whitespace-pre-line
text-slate-600
leading-8
"
>

{
extractText(job.description)
}

</p>



<h2
className="
mt-10
text-3xl
font-bold
mb-6
"
>

Profil recherché

</h2>


<p
className="
whitespace-pre-line
text-slate-600
leading-8
"
>

{
extractText(job.requirements)
}

</p>



</div>







{/* FORMULAIRE */}


<ApplyForm jobOfferId={String(job.id)} />





</div>


</section>


);


}