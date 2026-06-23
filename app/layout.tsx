import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import LayoutShell from '@/components/layout/LayoutShell'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'OutreachAI — Automated Lead Conversion',
  description: 'AI-powered cold-to-warm lead conversion platform. Automate outreach, qualify leads, and close deals faster.',
  keywords: ['lead generation', 'AI outreach', 'sales automation', 'CRM', 'cold to warm'],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakarta.variable} font-sans bg-[#020617] text-slate-50 antialiased`}>
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  )
}
