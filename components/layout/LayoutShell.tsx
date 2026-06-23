'use client'

import { useState } from 'react'
import { Menu, Zap } from 'lucide-react'
import Sidebar from './Sidebar'

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen">
      {/* Mobile top bar — hidden on md+ */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-30 h-14 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800/80 flex items-center justify-between px-4">
        <button
          onClick={() => setSidebarOpen(true)}
          aria-label="Open navigation"
          className="w-11 h-11 flex items-center justify-center text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors duration-200"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center flex-shrink-0">
            <Zap className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-white font-bold text-sm tracking-tight">OutreachAI</span>
        </div>
        {/* Balance spacer */}
        <div className="w-11" />
      </header>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main — offset for sidebar on desktop, offset for top bar on mobile */}
      <main className="md:ml-64 pt-14 md:pt-0 min-h-screen relative">
        {/* Ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none fixed top-0 left-0 md:left-64 right-0 h-[400px] z-0"
          style={{ background: 'radial-gradient(ellipse at 60% 0%, rgba(34,197,94,0.06) 0%, transparent 65%)' }}
        />
        <div className="relative z-10">{children}</div>
      </main>
    </div>
  )
}
