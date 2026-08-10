import { getJobOffers } from "@/lib/strapi";

import JobOffersClient from "./JobOffersClient";


export default async function JobOffers(){


const response = await getJobOffers();


return (

<section
className="
py-24
bg-white
"
>


<div
className="
max-w-7xl
mx-auto
px-6
lg:px-8
"
>


<JobOffersClient

jobs={response.data}

/>


</div>


</section>

)


}