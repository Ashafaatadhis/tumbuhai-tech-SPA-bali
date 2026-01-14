import { Playfair_Display, Lato } from "next/font/google";
import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: {
    default: "Saraswati Spa Bali",
    template: "%s | Saraswati Spa Bali",
  },
  description:
    "Spa bertema Bali dengan ritual penyembuhan tradisional, suasana hening, dan pelayanan hangat di Ubud.",
  metadataBase: new URL("https://saraswati-spa-bali.example"),
  openGraph: {
    title: "Saraswati Spa Bali",
    description:
      "Ritual penyembuhan tradisional Bali, suasana spiritual, dan relaksasi menyeluruh.",
    type: "website",
    locale: "id_ID",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      {/* 2. Pasang variable disini */}
      <body
        className={`${playfair.variable} ${lato.variable} font-sans bg-stone-50`}
      >
        {children}
      </body>
    </html>
  );
}
