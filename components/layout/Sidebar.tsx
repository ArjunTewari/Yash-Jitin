'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  GitMerge,
  MessageSquare,
  Megaphone,
  Users,
  BarChart3,
  Bell,
  Settings,
  Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Pipeline', href: '/pipeline', icon: GitMerge },
  { name: 'Conversations', href: '/conversations', icon: MessageSquare, badge: 23, badgeVariant: 'blue' as const },
  { name: 'Campaigns', href: '/campaigns', icon: Megaphone },
  { name: 'Leads', href: '/leads', icon: Users },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Warm Alerts', href: '/warm-alerts', icon: Bell, badge: 4, badgeVariant: 'green' as const },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-slate-900 border-r border-slate-800/80 flex flex-col z-40">
      {/* Logo */}
      <div className="flex items-center gap-3 h-16 px-5 border-b border-slate-800/80">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-900/40 flex-shrink-0">
          <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
        </div>
        <div className="min-w-0">
          <p className="text-white font-bold text-[15px] tracking-tight leading-tight">OutreachAI</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" />
            <span className="text-green-400 text-[10px] font-semibold tracking-wide">AI ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-widest px-3 mb-3">
          Platform
        </p>
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer',
                isActive
                  ? 'bg-green-500/10 text-green-400 border border-green-500/20 shadow-sm'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70'
              )}
            >
              <item.icon
                className={cn(
                  'w-[18px] h-[18px] flex-shrink-0 transition-colors duration-200',
                  isActive
                    ? 'text-green-400'
                    : 'text-slate-500 group-hover:text-slate-300'
                )}
              />
              <span className="flex-1 truncate">{item.name}</span>
              {item.badge && (
                <span
                  className={cn(
                    'text-[11px] font-bold px-2 py-0.5 rounded-full flex-shrink-0',
                    item.badgeVariant === 'green'
                      ? 'bg-green-500/15 text-green-400 border border-green-500/20'
                      : 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      <div className="p-4 border-t border-slate-800/80">
        <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-800 transition-colors duration-200 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-md">
            AT
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-200 truncate leading-tight">Arjun Tewari</p>
            <p className="text-[11px] text-slate-500 truncate leading-tight">Pro Plan · 500 leads/mo</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
        </div>
      </div>
    </aside>
  )
}
