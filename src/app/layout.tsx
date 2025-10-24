import type { Metadata } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css"

import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { ToastProvider } from "@/components/providers/ToastProvider"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Noor Veil | Elegancia que honra tu esencia",
  description:
    "Noor Veil ofrece hijabs, kaftans y modest wear premium-accesible para mujeres musulmanas modernas.",
  metadataBase: new URL("https://noor-veil-demo.vercel.app"),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${cormorant.variable}`}>
        <div className="flex min-h-screen flex-col bg-noor-bg text-noor-text">
          <Header />
          <main>{children}</main>
          <Footer />
          <ToastProvider />
          <Analytics />
          <SpeedInsights />
        </div>
      </body>
    </html>
  )
}
