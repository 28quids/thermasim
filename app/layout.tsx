import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Thermasim - Part O Compliance Made Simple',
  description: 'Professional Part O compliance assessments and TM59 overheating reports for UK builders and developers. Fast, reliable thermal analysis using IESVE.',
  keywords: ['Part O compliance', 'TM59 overheating', 'thermal compliance', 'building regulations UK', 'IESVE consultant'],
  authors: [{ name: 'Thermasim' }],
  openGraph: {
    title: 'Thermasim - Part O Compliance Made Simple',
    description: 'Professional Part O compliance assessments and TM59 overheating reports',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
