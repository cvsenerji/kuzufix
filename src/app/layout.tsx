import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KUZUFIX — Modern Entansif Koyunculuk Tesisi",
  description:
    "Türkiye'nin öncü modern entansif koyunculuk tesisi. Planlı üretim, yüksek ikizlik oranı ve kapalı sistem padok teknolojisi. Damızlık koyun ve koç satışı.",
  keywords: [
    "koyunculuk",
    "entansif koyunculuk",
    "anaç koyun satışı",
    "koç satışı",
    "modern koyun tesisi",
    "kuzufix",
    "sürü yönetimi",
  ],
  openGraph: {
    title: "KUZUFIX — Modern Entansif Koyunculuk Tesisi",
    description:
      "Türkiye'nin öncü modern entansif koyunculuk tesisi. Planlı üretim ve yüksek ikizlik oranıyla öne çıkan damızlık koyunculuk.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white">
        {children}
      </body>
    </html>
  );
}
