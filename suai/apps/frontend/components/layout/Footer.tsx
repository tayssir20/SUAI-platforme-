import {
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaGithub
} from "react-icons/fa";


export default function Footer() {


return (

<footer
className="
bg-[#14161C]
text-white
py-20
mt-20
"
>

<div
className="
max-w-7xl
mx-auto
px-6
grid
grid-cols-1
md:grid-cols-4
gap-12
"
>


{/* Brand */}

<div>

<h3
className="
text-3xl
font-bold
text-white
"
>
SUAI
</h3>


<p
className="
mt-5
text-gray-400
leading-relaxed
"
>
Solutions Call Center & IT
pour accompagner votre transformation digitale.
</p>


<div
className="
flex
gap-4
mt-6
"
>

<a
href="#"
className="
text-gray-400
hover:text-white
transition
"
>
<FaLinkedin size={20}/>
</a>


<a
href="#"
className="
text-gray-400
hover:text-white
transition
"
>
<FaFacebook size={20}/>
</a>


<a
href="#"
className="
text-gray-400
hover:text-white
transition
"
>
<FaInstagram size={20}/>
</a>


</div>


</div>





{/* Navigation */}

<div>

<h4
className="
font-semibold
text-lg
"
>
Entreprise
</h4>


<ul
className="
mt-5
space-y-3
text-gray-400
"
>

<li className="hover:text-white transition">
À propos
</li>

<li className="hover:text-white transition">
Nos références
</li>

<li className="hover:text-white transition">
Carrière
</li>

<li className="hover:text-white transition">
Contact
</li>


</ul>

</div>





{/* Services */}

<div>

<h4
className="
font-semibold
text-lg
"
>
Services
</h4>


<ul
className="
mt-5
space-y-3
text-gray-400
"
>

<li>
Call Center
</li>

<li>
IT Services
</li>

<li>
Développement logiciel
</li>

<li>
Transformation digitale
</li>


</ul>


</div>





{/* Contact */}

<div>

<h4
className="
font-semibold
text-lg
"
>
Contact
</h4>


<ul
className="
mt-5
space-y-3
text-gray-400
"
>

<li>
Tunisie
</li>

<li>
contact@suai.com
</li>

<li>
+216 XX XXX XXX
</li>


</ul>


</div>



</div>





{/* Bottom */}

<div
className="
max-w-7xl
mx-auto
px-6
mt-16
pt-8
border-t
border-gray-700
flex
flex-col
md:flex-row
justify-between
gap-4
text-gray-500
text-sm
"
>


<p>
© 2026 SUAI. Tous droits réservés.
</p>


<div
className="
flex
gap-6
"
>

<a className="hover:text-white transition">
Politique de confidentialité
</a>


<a className="hover:text-white transition">
Conditions d'utilisation
</a>


</div>


</div>



</footer>

)

}