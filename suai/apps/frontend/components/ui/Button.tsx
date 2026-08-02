"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./ui.module.css";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline";
  className?: string;
  icon?: boolean;
};

export default function Button({
  children,
  href = "#",
  variant = "primary",
  className = "",
  icon = false,
}: ButtonProps) {
  const classes = `
    ${styles.button}
    ${variant === "outline" ? styles.outline : styles.primary}
    ${className}
  `;

  return (
    <Link href={href} className={classes}>
      <span>{children}</span>

      {icon && (
        <ArrowRight
          size={18}
          className={styles.buttonIcon}
        />
      )}
    </Link>
  );
}