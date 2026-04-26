import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ScrollReveal from "./components/ScrollReveal";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TUF — Transilvania Ultimate Frisbee",
  description: "Transilvania Ultimate Frisbee Club — Est. 2019, Cluj-Napoca, Romania. Join us on the field.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full bg-[#00111f] text-[#f0f4f8] antialiased">
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
