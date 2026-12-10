import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const oswald = localFont({
  src: "./fonts/oswald-latin.woff2",
  weight: "500 700",
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vinayak Bhawsar | Full-Stack Developer & AI Solutions",
  description:
    "Building Modern Web Applications & AI-Powered Solutions using Python, FastAPI, React.js, Next.js and RAG.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F9F8F4] text-[#111111] font-sans selection:bg-[#8B090B] selection:text-white">
        {children}
      </body>
    </html>
  );
}
