import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import "aos/dist/aos.css";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${interSans.className}`}>
      <body
        className="antialiased p-4 bg-gray-100"
      >
        {children}
      </body>
    </html>
  );
}
