import type React from "react"
import type { Metadata } from "next"
import { Ubuntu, Ubuntu_Mono, Noto_Sans, Noto_Sans_Arabic, Noto_Sans_Devanagari } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { FluidCursor } from "@/components/fluid-cursor"

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-ubuntu",
})

const ubuntuMono = Ubuntu_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
})

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
})

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-arabic",
})

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "700"],
  variable: "--font-devanagari",
})

export const metadata: Metadata = {
  title: "Kunal Pahuja | Personal OS",
  description:
    "A computer science student at RPI interested in cyber security and data science, history enthusiast, and photographer.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${ubuntuMono.className} ${ubuntu.variable} ${notoSans.variable} ${notoSansArabic.variable} ${notoSansDevanagari.variable} antialiased`}
      >
        {children}
        <FluidCursor />
        <Analytics />
      </body>
    </html>
  )
}
