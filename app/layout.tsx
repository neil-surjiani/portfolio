import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neil Surjiani — Builder · Musician · Founder",
  description: "16-year-old founder, AI builder, guitarist & music producer from Pune. Building KreatorAI Studio, TripWise, EVMate & FolioAI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
