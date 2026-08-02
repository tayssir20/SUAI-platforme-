import styles from "./ui.module.css";


export default function Section({

children,
variant="default"

}:{

children:React.ReactNode;
variant?: "default"|"soft"

}){


return (

<section 
className={`${styles.section} ${
variant==="soft"
? styles.soft
:""
}`}>

{children}

</section>

)

}