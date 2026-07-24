import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SUAI | Call Center & Département IT",
  description:
    "SUAI accompagne les entreprises avec des solutions Call Center, IT et Intelligence Artificielle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}