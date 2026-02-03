import type { Metadata } from "next";
// Import font dari Google
import { Inter, Space_Grotesk, Fira_Code } from "next/font/google";
import "./globals.css";

// 1. Setup Font Inter (untuk Body)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter", // Variable ini dipanggil di globals.css
  display: "swap",
});

// 2. Setup Font Space Grotesk (untuk Heading)
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

// 3. Setup Font Fira Code (untuk Coding/Tech elements)
const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rizal | Satria Piningit",
  description: "Web Developer & System Analyst Portfolio",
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
