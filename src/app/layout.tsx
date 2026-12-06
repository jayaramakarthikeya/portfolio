import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import "./globals.css"
import { Navbar } from "../components/navbar"
import Analytics from '@/components/google-analytics';
import { Analytics as VercelAnalytics } from "@vercel/analytics/next"


const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
})

const description =
  "Software engineer working across robotics, machine learning and inference. Software Engineer at Algorized in Campbell, California."

export const metadata: Metadata = {
  metadataBase: new URL("https://jkarthik.com"),
  title: {
    default: "Karthikeya Jayarama",
    template: "%s | Karthikeya Jayarama",
  },
  description,
  openGraph: {
    title: "Karthikeya Jayarama",
    description,
    url: "/",
    siteName: "Karthikeya Jayarama",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og/home", width: 1200, height: 630 }],
  },
  twitter: {
    title: "Karthikeya Jayarama",
    description,
    card: "summary_large_image",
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
    <html lang="en">
      <body
        className={`${geistMono.variable} antialiased min-h-screen font-mono`}
      >
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <Navbar />
          {children}
        </div>
        <Analytics />
        <VercelAnalytics />
      </body>
    </html>
  )
}
