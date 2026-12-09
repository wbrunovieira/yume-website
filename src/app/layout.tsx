import type { Metadata } from "next";
import { Barlow_Condensed, Geist, Geist_Mono, Noto_Serif_JP } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Header } from "@/components/header/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
});

// Only used for the 夢 glyph in the hero; loaded on demand via unicode-range.
const notoJp = Noto_Serif_JP({
  variable: "--font-jp",
  weight: "900",
  preload: false,
});

export const metadata: Metadata = {
  title: "Yume Escola de Lutas | Osasco",
  description:
    "Jiu-Jitsu, Muay Thai, MMA, Taekwondo e Hapkido em Novo Osasco. Turmas infantis e adultas, aulas coletivas e particulares.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} ${barlow.variable} ${notoJp.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div aria-hidden className="atmosphere" />
        <SmoothScroll>
          <Header />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
