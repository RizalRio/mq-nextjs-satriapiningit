import type { Metadata } from "next";
// Import font
import { Inter, Space_Grotesk, Fira_Code } from "next/font/google";
import "./globals.css";

// 1. Font Setup (Tetap sama)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

// 2. SETUP BASE URL UNTUK VPS (PENTING!)
// Kita gunakan logika:
// A. Cek apakah ada di file .env (NEXT_PUBLIC_APP_URL)
// B. Jika tidak ada, pakai domain hardcoded kamu (projectwebify.my.id)
// C. Jika masih development (localhost), pakai localhost
const baseUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : process.env.NEXT_PUBLIC_APP_URL || "https://satriapiningit.my.id";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Rizal | System Analyst & Full Stack Developer",
    template: "%s | Rizal Portfolio",
  },
  description:
    "Portofolio Rizal (Ryxen). System Analyst & Full Stack Developer spesialis Next.js, Laravel, dan Arsitektur Sistem Skalabel.",

  keywords: [
    "System Analyst",
    "Full Stack Developer",
    "Next.js",
    "Laravel",
    "Rizal",
    "Web Developer Indonesia",
  ],

  authors: [{ name: "Rizal", url: baseUrl }],
  creator: "Rizal",

  // OpenGraph (Tampilan Link di WA/IG)
  openGraph: {
    title: "Rizal | The Satria Piningit of Tech",
    description:
      "System Analyst & Full Stack Developer. Lihat karya digital dan 'Artifacts' saya di sini.",
    url: baseUrl,
    siteName: "Rizal Portfolio",
    locale: "id_ID",
    type: "website",
    // Pastikan file opengraph-image.png ada di folder app
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Rizal Portfolio Preview",
      },
    ],
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${firaCode.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
