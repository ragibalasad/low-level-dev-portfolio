import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google"; // Import JetBrains Mono
import "./globals.css";
import SystemBoot from "@/components/SystemBoot";
import TerminalNav from "@/components/TerminalNav";

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: '--font-jetbrains-mono' // Define a CSS variable for Tailwind
});

export const metadata: Metadata = {
  title: "System Portfolio",
  description: "Low-level systems developer portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jetbrainsMono.variable} font-mono antialiased bg-black text-green-500 selection:bg-green-500/30 overflow-x-hidden`}>
        <SystemBoot>
          <TerminalNav />
          {children}
        </SystemBoot>
      </body>
    </html>
  );
}
