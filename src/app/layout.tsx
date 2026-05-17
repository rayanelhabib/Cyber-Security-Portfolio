import type { Metadata } from "next";
import { Archivo, Inter, Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/lib/lenis-provider";
import AnimatedCursor from "@/components/animated-cursor";
import Header from "@/components/header";

const archivo = Archivo({
  variable: "--font-display-archivo",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const shareTechMono = Share_Tech_Mono({
  variable: "--font-mono-share-tech",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Rayan El Habib — Full-Stack Engineer & Cybersecurity Specialist",
  description:
    "Full-stack engineer and cybersecurity specialist. Building secure, performant systems with modern technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${shareTechMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-body" suppressHydrationWarning>
        <LenisProvider>
          <Header />
          <AnimatedCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
