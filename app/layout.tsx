import "./css/style.css";

import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { LanguageProvider } from "./contexts/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "AI Automatize",
  description: "Nous otpimizons ton entreprise avec l'IA",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <Analytics />
      <body
        className={`${inter.variable} bg-gray-50 font-inter tracking-tight text-gray-900 antialiased`}
      >
        <LanguageProvider>
          <div
            className="flex min-h-screen flex-col overflow-hidden supports-[overflow:clip]:overflow-clip"
            id="root"
          >
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
