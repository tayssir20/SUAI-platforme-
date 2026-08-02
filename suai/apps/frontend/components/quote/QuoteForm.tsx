"use client";

import {
  useState
} from "react";

import styles from "./quote.module.css";


const API_URL = "http://localhost:4000/quote";


export default function QuoteForm() {


const [formData,setFormData] = useState({

firstName:"",
lastName:"",
email:"",
phone:"",
company:"",
service:"",
description:""

});



const [loading,setLoading] = useState(false);

const [success,setSuccess] = useState("");

const [error,setError] = useState("");




const handleChange = (
e:React.ChangeEvent<
HTMLInputElement |
HTMLTextAreaElement |
HTMLSelectElement
>
)=>{


setFormData({

...formData,

[e.target.name]:e.target.value

});


};





const handleSubmit = async(
e:React.FormEvent
)=>{


e.preventDefault();



setLoading(true);

setSuccess("");

setError("");



try{


const response = await fetch(
API_URL,
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(formData)

}

);





const data = await response.json();





if(!response.ok){


throw new Error(
data.message?.join(", ") || 
"Erreur lors de l'envoi"
);


}






setSuccess(
"Votre demande de devis a été envoyée avec succès."
);





setFormData({

firstName:"",
lastName:"",
email:"",
phone:"",
company:"",
service:"",
description:""

});




}

catch(err:any){


setError(
err.message || 
"Une erreur est survenue"
);


}


finally{


setLoading(false);


}



};






return (

<section className={styles.formSection}>


<div className={styles.formContainer}>


<div className={styles.formHeader}>


<span>
ENVOYEZ-NOUS UN MESSAGE
</span>


<h2>
Parlez-nous de votre projet
</h2>


<p>
Remplissez le formulaire et notre équipe
vous répondra rapidement.
</p>


</div>





<form

className={styles.form}

onSubmit={handleSubmit}

>




<div className={styles.grid}>


<input

name="firstName"

placeholder="Votre prénom"

value={formData.firstName}

onChange={handleChange}

required

/>



<input

name="lastName"

placeholder="Votre nom"

value={formData.lastName}

onChange={handleChange}

required

/>





<input

type="email"

name="email"

placeholder="votre.email@exemple.com"

value={formData.email}

onChange={handleChange}

required

/>






<input

name="phone"

placeholder="Votre numéro de téléphone"

value={formData.phone}

onChange={handleChange}

required

/>





<input

name="company"

placeholder="Nom de votre entreprise"

value={formData.company}

onChange={handleChange}

required

/>






<select

name="service"

value={formData.service}

onChange={handleChange}

required

>


<option value="">
Sélectionnez un service
</option>


<option value="Call Center">
Call Center
</option>


<option value="Solutions IT">
Solutions IT
</option>


<option value="Transformation digitale">
Transformation digitale
</option>


<option value="Intelligence Artificielle">
Intelligence Artificielle
</option>


</select>



</div>





<textarea

name="description"

rows={6}

placeholder="Décrivez votre projet..."

value={formData.description}

onChange={handleChange}

required

/>







<button

type="submit"

disabled={loading}

>


{

loading

?

"Envoi en cours..."

:

"Envoyer la demande"

}


</button>






{
success &&

<p className={styles.success}>

{success}

</p>

}





{
error &&

<p className={styles.error}>

{error}

</p>

}





</form>




</div>


</section>

)

}