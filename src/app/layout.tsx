import type { Metadata } from "next";
import { Inter } from "next/font/google";
import React from "react";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Saziya Naaz - Frontend Developer",
  description: "Portfolio of Saziya Naaz - Frontend Developer specializing in Vue.js, Nuxt.js, React.js, and Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-slate-900`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

