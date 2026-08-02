"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import styles from "./stats.module.css";

type Props = {
  number: string;
  label: string;
  icon: React.ReactNode;
};

export default function StatCard({
  number,
  label,
  icon,
}: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: .6,
      }}
    >
      <Card className={styles.card}>
        <div className={styles.icon}>
          {icon}
        </div>

        <h3 className={styles.number}>
          {number}
        </h3>

        <p className={styles.label}>
          {label}
        </p>
      </Card>
    </motion.div>
  );
}