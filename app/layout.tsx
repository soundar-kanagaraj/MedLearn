import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "../styles/globals.css"

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  title: "MedLearn Neuro MRI Fellowship",
  description:
    "A 6-month CPD-accredited Neuro MRI Fellowship by global faculty. 150+ hours, 150+ real-life cases, live query clearing, report writing sessions, and DICOM emulator.",
  generator: 'v0.app',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png'
  }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased scroll-smooth`}>
      <body className="font-sans bg-background text-foreground">{children}</body>
    </html>
  )
}
