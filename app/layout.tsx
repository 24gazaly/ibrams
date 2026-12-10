import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import ScrollReveal from "@/components/ScrollReveal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Alghazaly Ibhram Santoso - Portofolio",
  description: "Portofolio UI/UX Designer & Social Media Specialist - Alghazaly Ibhram Santoso",
  keywords: [
    "UI/UX Designer",
    "Social Media Specialist",
    "UI/UX Design",
    "Social Media Strategy",
    "Content Planning",
    "Portfolio",
    "Alghazaly Ibhram Santoso",
  ],
  authors: [{ name: "Alghazaly Ibhram Santoso" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`scroll-smooth ${inter.variable} ${manrope.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="bg-background text-on-background font-body-md antialiased selection:bg-primary-container selection:text-on-surface">
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
