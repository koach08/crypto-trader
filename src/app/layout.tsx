import Link from "next/link";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NavBar from "@/components/NavBar";
import KillSwitch from "@/components/KillSwitch";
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
  title: "AI Crypto Trader (academic challenge: prove the research wrong)",
  description: "An AI crypto auto-trader attempting to swing-trade against the structural odds. Research says retail loses; this is the attempt to be the exception. Academic challenge / 学術実証.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100">
        <header className="sticky top-0 z-50 bg-zinc-900/80 backdrop-blur border-b border-zinc-800">
          <div className="flex items-center justify-between gap-3 px-4 py-3 max-w-6xl mx-auto">
            <Link href="/" className="min-w-0 font-semibold tracking-tight"><span className="block text-base sm:text-xl">Crypto Trader</span><span className="block text-[10px] font-normal tracking-widest text-zinc-400 sm:text-xs">運用状況・取引記録</span></Link>
            <KillSwitch />
          </div>
        </header>
        <main className="flex-1 px-4 py-6 max-w-6xl mx-auto w-full">
          {children}
        </main>
        <NavBar />
      </body>
    </html>
  );
}
