"use client";

import {
    Users,
    Building2,
    Headphones,
    Briefcase
} from "lucide-react";

import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";

import StatCard from "./StatCard";

import styles from "./stats.module.css";

const stats = [
    {
        number: "+10",
        label: "Années d'expérience",
        icon: <Briefcase size={28}/>
    },
    {
        number: "+100",
        label: "Clients satisfaits",
        icon: <Building2 size={28}/>
    },
    {
        number: "24/7",
        label: "Support disponible",
        icon: <Headphones size={28}/>
    },
    {
        number: "500+",
        label: "Experts",
        icon: <Users size={28}/>
    }
];

export default function Stats(){

    return(

        <Section>

            <Container>

                <div className={styles.header}>

                    <span className={styles.badge}>
                        NOS CHIFFRES
                    </span>

                    <h2>
                        Une entreprise qui grandit
                        avec ses clients.
                    </h2>

                    <p>
                        Depuis plusieurs années,
                        SUAI accompagne les entreprises
                        dans leurs projets Call Center,
                        IT et Intelligence Artificielle.
                    </p>

                </div>

                <div className={styles.grid}>

                    {
                        stats.map((item)=>(

                            <StatCard
                                key={item.label}
                                number={item.number}
                                label={item.label}
                                icon={item.icon}
                            />

                        ))
                    }

                </div>

            </Container>

        </Section>

    )

}