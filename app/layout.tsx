import type { Metadata } from "next";
import { DM_Serif_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const displaySerif = DM_Serif_Display({
  variable: "--font-display-en",
  weight: "400",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-en",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sodium-ion Battery · Group 6",
  description:
    "MIT Technology Review 2026 Breakthrough Technologies — Sodium-ion Battery 발표 자료 · 고려대학교 대학원 첨단기술비즈니스101 6조",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${displaySerif.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
