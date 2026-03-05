import type { Metadata, Viewport } from "next"
import { DM_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "Archicad Add-On Store",
  description:
    "Discover, install, and publish add-ons that extend the power of Archicad. Built for professional architects.",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#00a0d1",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="font-sans antialiased">{children}
        <Analytics />
      </body>
    </html>
  )
}
