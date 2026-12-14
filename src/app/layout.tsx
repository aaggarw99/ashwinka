import type React from "react"
import type { Metadata } from "next"
import { Raleway } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-raleway",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://ashwinka.com"),
  title: "Ashwin Aggarwal - Software Engineer",
  description:
    "Personal website of Ashwin Aggarwal, Software Engineer at Waymo working on Simulation Realism, World Models & Evaluation.",
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Ashwin Aggarwal - Software Engineer",
    description:
      "Software Engineer at Waymo working on generative world models, synthetic sensor simulation, and large-scale ML systems.",
    url: "https://ashwinka.com",
    siteName: "Ashwin Aggarwal",
    images: [
      {
        url: "/headshot_closeup.png",
        width: 800,
        height: 800,
        alt: "Ashwin Aggarwal",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Ashwin Aggarwal - Software Engineer",
    description:
      "Software Engineer at Waymo working on generative world models, synthetic sensor simulation, and large-scale ML systems.",
    images: ["/headshot_closeup.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${raleway.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
