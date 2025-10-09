import type { Metadata } from "next"
import { Geist, Geist_Mono, Dancing_Script, Lato } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
})

const lato = Lato({
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "ATSReady - Resume ATS Checker",
  description:
    "Optimize your resume for Applicant Tracking Systems with AI-powered analysis",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${dancingScript.variable} ${lato.variable} antialiased font-[family-name:var(--font-lato)]`}
      >
        {children}
      </body>
    </html>
  )
}
