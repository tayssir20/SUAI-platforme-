const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  "http://localhost:1337";

/* =====================================================
   GENERIC STRAPI FETCH
===================================================== */

export async function fetchStrapi(
  endpoint: string
) {
  const response = await fetch(
    `${STRAPI_URL}${endpoint}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    const errorText = await response.text();

    console.error(
      "Erreur Strapi :",
      response.status,
      errorText
    );

    throw new Error(
      `Erreur Strapi : ${endpoint}`
    );
  }

  return response.json();
}


/* =====================================================
   HOME
===================================================== */

export async function getHome() {
  return fetchStrapi(
    "/api/home?populate=*"
  );
}


/* =====================================================
   JOB OFFERS
===================================================== */

export async function getJobOffers() {
  return fetchStrapi(
    "/api/job-offers?populate=*&filters[isActive][$eq]=true&sort=createdAt:desc"
  );
}


export async function getJobBySlug(
  slug: string
) {
  return fetchStrapi(
    `/api/job-offers?filters[slug][$eq]=${encodeURIComponent(
      slug
    )}&populate=*`
  );
}


/* =====================================================
   ARTICLES
===================================================== */

export async function getArticles() {
  return fetchStrapi(
    "/api/articles?populate=cover&sort=createdAt:desc"
  );
}


/* =====================================================
   ARTICLE BY SLUG
===================================================== */

export async function getArticleBySlug(
  slug: string
) {
  return fetchStrapi(
    `/api/articles?filters[slug][$eq]=${encodeURIComponent(
      slug
    )}&populate=cover`
  );
}


/* =====================================================
   ARTICLES BY CATEGORY
===================================================== */

export async function getArticlesByCategory(
  category: string
) {
  return fetchStrapi(
    `/api/articles?filters[category][$eq]=${encodeURIComponent(
      category
    )}&populate=cover&sort=createdAt:desc`
  );
}


/* =====================================================
   RICH TEXT
===================================================== */

export function extractText(
  blocks: any
) {
  if (!blocks) {
    return "";
  }

  if (!Array.isArray(blocks)) {
    return "";
  }

  return blocks
    .map((block: any) => {
      if (!block.children) {
        return "";
      }

      return block.children
        .map(
          (child: any) =>
            child.text || ""
        )
        .join("");
    })
    .filter(
      (text: string) =>
        text.trim() !== ""
    )
    .join("\n\n");
}


/* =====================================================
   STRAPI IMAGE URL
===================================================== */

export function getStrapiImageUrl(
  cover: any
): string | null {

  if (!cover) {
    return null;
  }


  /*
   * STRAPI
   *
   * cover peut être :
   *
   * 1. [
   *      {
   *        url: "/uploads/image.jpg"
   *      }
   *    ]
   *
   * 2. {
   *      url: "/uploads/image.jpg"
   *    }
   *
   * 3. {
   *      data: {
   *        url: "/uploads/image.jpg"
   *      }
   *    }
   *
   */


  const image =
    Array.isArray(cover)
      ? cover[0]
      : cover;


  if (!image) {
    return null;
  }


  /*
   * Recherche de l'URL
   */

  const relativeUrl =
    image.url ??
    image.data?.url ??
    image.data?.attributes?.url ??
    image.attributes?.url;


  if (!relativeUrl) {

    console.warn(
      "⚠️ URL image Strapi introuvable :",
      image
    );

    return null;
  }


  /*
   * URL déjà complète
   */

  if (
    relativeUrl.startsWith(
      "http://"
    ) ||
    relativeUrl.startsWith(
      "https://"
    )
  ) {
    return relativeUrl;
  }


  /*
   * URL relative Strapi
   *
   * /uploads/image.jpg
   *
   * devient
   *
   * http://localhost:1337/uploads/image.jpg
   */

  return `${STRAPI_URL}${relativeUrl}`;
}