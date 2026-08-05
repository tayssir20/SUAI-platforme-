const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;


export async function getHome(){

    const response = await fetch(
 `${STRAPI_URL}/api/home?populate=*`,
 {
 cache:"no-store"
 }
);


    if(!response.ok){
        throw new Error(
            "Impossible de récupérer les données Strapi"
        );
    }


    return response.json();

}