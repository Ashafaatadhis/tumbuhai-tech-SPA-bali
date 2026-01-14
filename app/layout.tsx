// app/layout.tsx
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

// 1. Definisi Font
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair", // Variable ini harus sama dengan di tailwind.config.js
});

const lato = Lato({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* 2. Pasang variable disini */}
      <body
        className={`${playfair.variable} ${lato.variable} font-sans bg-stone-50`}
      >
        {children}
      </body>
    </html>
  );
}
