import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VELOCITY — Premium Racing Platform",
  description:
    "VELOCITY is a next-generation luxury racing platform. Cinematic glassmorphism experience inspired by AAA game launchers. Explore services, compare plans, and enter the future of speed.",
  keywords: [
    "VELOCITY",
    "racing platform",
    "luxury automotive",
    "glassmorphism",
    "AAA gaming",
    "cinematic",
    "futuristic",
    "premium",
  ],
  authors: [{ name: "VELOCITY" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "VELOCITY — Premium Racing Platform",
    description:
      "Enter a next-generation luxury racing platform with a cinematic glassmorphism experience.",
    url: "https://chat.z.ai",
    siteName: "VELOCITY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VELOCITY — Premium Racing Platform",
    description:
      "Enter a next-generation luxury racing platform with a cinematic glassmorphism experience.",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
        <SonnerToaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "rgba(12,12,18,0.85)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#f4f7ff",
              backdropFilter: "blur(24px)",
            },
          }}
        />
      </body>
    </html>
  );
}
