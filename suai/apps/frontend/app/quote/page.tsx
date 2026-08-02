import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import QuoteHero from "@/components/quote/QuoteHero";
import QuoteForm from "@/components/quote/QuoteForm";
import ContactInfo from "@/components/quote/ContactInfo";
import FAQ from "@/components/quote/FAQ";
import QuoteCTA from "@/components/quote/cta/QuoteCTA";

import Container from "@/components/ui/Container";

import styles from "./page.module.css";


export default function QuotePage(){

return (

<>

<Navbar/>


<main className={styles.main}>


<QuoteHero/>



<Container>


<section className={styles.contactSection}>


<div className={styles.grid}>


<div>

<QuoteForm/>

</div>



<div>

<ContactInfo/>

</div>



</div>


</section>




<FAQ/>




<QuoteCTA/>


</Container>



</main>


<Footer/>


</>

)

}