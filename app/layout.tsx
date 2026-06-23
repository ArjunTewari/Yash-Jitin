import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Sidebar from '@/components/layout/Sidebar'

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakarta.variable} font-sans bg-[#020617] text-slate-50 antialiased`}>
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <main className="flex-1 ml-64 overflow-y-auto overflow-x-hidden relative">
            {/* Ambient green glow */}
            <div
              aria-hidden
              className="pointer-events-none fixed top-0 left-64 right-0 h-[400px] z-0"
              style={{ background: 'radial-gradient(ellipse at 60% 0%, rgba(34,197,94,0.06) 0%, transparent 65%)' }}
            />
            <div className="relative z-10">{children}</div>
          </main>
        </div>
      </body>
    </html>
  )
}
