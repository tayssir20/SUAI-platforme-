"use client";

import styles from "./ui.module.css";

type BadgeProps = {
  children: React.ReactNode;
};

export default function Badge({
  children,
}: BadgeProps) {
  return (
    <div className={styles.badge}>
      <span className={styles.badgeDot} />
      {children}
    </div>
  );
}