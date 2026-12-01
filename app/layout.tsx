import "@/styles/globals.css"
import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Space_Mono, Syne } from "next/font/google"
import { content } from "@/data/content"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
})
const _syne = Syne({
  weight: ["400", "700", "800"],
  subsets: ["latin"],
  variable: "--font-syne",
})

const m = content.meta

export const metadata: Metadata = {
  title: m.title,
  description: m.description,
  keywords: m.keywords,
  authors: [{ name: m.authorName }],
  icons: {
    icon: "/artificial-intelligence.png",
    apple: "/artificial-intelligence.png",
  },
  openGraph: {
    title: m.shareTitle,
    description: m.shareDescription,
    url: m.siteUrl,
    siteName: m.siteName,
    type: "website",
    locale: m.locale,
    images: [
      {
        url: new URL(m.shareImage, m.siteUrl).toString(),
        width: 1200,
        height: 630,
        alt: m.title,
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_spaceMono.variable} ${_syne.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
