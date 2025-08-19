import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "A List CRE - Top Commercial Real Estate Brokers",
  description: "Discover top-performing commercial real estate brokers by location and track record. Find the right broker for your property.",
  keywords: "commercial real estate, CRE brokers, investment sales, multifamily, office, retail",
  authors: [{ name: "A List CRE" }],
  openGraph: {
    title: "A List CRE - Top Commercial Real Estate Brokers",
    description: "Discover top-performing commercial real estate brokers by location and track record.",
    type: "website",
    locale: "en_US",
    siteName: "A List CRE",
  },
  twitter: {
    card: "summary_large_image",
    title: "A List CRE - Top Commercial Real Estate Brokers",
    description: "Discover top-performing commercial real estate brokers by location and track record.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  )
}