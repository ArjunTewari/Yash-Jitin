'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users, MessageSquare, TrendingUp, Zap,
  ArrowUpRight, ChevronRight, Megaphone, ArrowRight,
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { cn } from '@/lib/utils'
import { funnelData, activityFeed, dailyAnalytics, warmAlerts } from '@/lib/mock-data'
import Link from 'next/link'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
}
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
}

function useCountUp(target: number, duration = 1400) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const steps = 50
    const inc = target / steps
    let cur = 0
    const timer = setInterval(() => {
      cur += inc
      if (cur >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(cur))
    }, duration / steps)
    return () => clearInterval(timer)
  }, [target, duration])
  return count
}

function KpiCard({ title, value, suffix = '', change, icon: Icon, iconGradient }: {
  title: string; value: number; suffix?: string; change: string
  icon: React.ElementType; iconGradient: string
}) {
  const count = useCountUp(value)
  return (
    <motion.div
      variants={item}
      className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4 md:p-5 hover:border-slate-600/70 hover:bg-slate-800/70 transition-all duration-300 cursor-default"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0 bg-gradient-to-br', iconGradient)}>
          <Icon className="w-5 h-5 text-white" strokeWidth={2} />
        </div>
        <span className="flex items-center gap-1 text-green-400 text-xs font-semibold bg-green-500/10 border border-green-500/20 px-2 py-1 rounded-full whitespace-nowrap">
          <ArrowUpRight className="w-3 h-3 flex-shrink-0" />
          {change}
        </span>
      </div>
      <p className="text-2xl md:text-3xl font-bold text-white tracking-tight tabular-nums">
        {count.toLocaleString()}{suffix}
      </p>
      <p className="text-xs md:text-sm text-slate-400 mt-1">{title}</p>
    </motion.div>
  )
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-3 shadow-xl">
        <p className="text-slate-400 text-xs mb-2">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-sm font-semibold" style={{ color: p.color }}>{p.name}: {p.value}</p>
        ))}
      </div>
    )
  }
  return null
}

export default function DashboardPage() {
  const [activityIndex, setActivityIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActivityIndex((p) => (p + 1) % activityFeed.length), 3500)
    return () => clearInterval(t)
  }, [])

  const warmLeadPreviews = warmAlerts.filter((a) => a.status === 'new').slice(0, 3)
  const chartData = dailyAnalytics.slice(-14)

  return (
    <div className="px-4 md:px-8 py-5 md:py-8 min-h-screen">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-6 md:mb-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">Good morning, Arjun</h1>
            <p className="text-slate-400 text-sm mt-1">
              Your AI has warmed <span className="text-green-400 font-semibold">7 leads</span> today.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/campaigns" className="flex items-center gap-2 bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 text-sm font-medium px-3 md:px-4 py-2.5 rounded-xl transition-all duration-200 min-h-[44px]">
              <Megaphone className="w-4 h-4 flex-shrink-0" />
              <span className="hidden sm:inline">Launch Campaign</span>
              <span className="sm:hidden">Campaign</span>
            </Link>
            <Link href="/warm-alerts" className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold px-3 md:px-4 py-2.5 rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all duration-200 shadow-lg shadow-green-900/30 min-h-[44px]">
              <BellIcon className="w-4 h-4 flex-shrink-0" />
              <span className="hidden sm:inline">Warm Alerts</span>
              <span className="sm:hidden">Alerts</span>
              <span className="bg-white/20 text-xs px-1.5 py-0.5 rounded-full">4</span>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* KPI Cards — 2 cols on mobile, 4 on desktop */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 mb-5 md:mb-8">
        <KpiCard title="Total Leads" value={847} change="+12%" icon={Users} iconGradient="from-blue-500 to-cyan-600" />
        <KpiCard title="Active Chats" value={23} change="+5 today" icon={MessageSquare} iconGradient="from-violet-500 to-purple-600" />
        <KpiCard title="Warm Today" value={7} change="↑ 3" icon={Zap} iconGradient="from-green-500 to-emerald-600" />
        <KpiCard title="Conversion" value={18} suffix="%" change="+2.1%" icon={TrendingUp} iconGradient="from-amber-500 to-orange-600" />
      </motion.div>

      {/* Chart + Activity Feed */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 mb-4 md:mb-5">
        {/* Area Chart */}
        <motion.div variants={item} className="md:col-span-8 bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4 md:p-6">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <div>
              <h2 className="text-sm md:text-base font-semibold text-white">Lead Activity (Last 14 Days)</h2>
              <p className="text-slate-400 text-xs mt-0.5 hidden sm:block">Contacts, replies, and warm leads per day</p>
            </div>
            <span className="text-xs text-slate-500 bg-slate-700/50 px-3 py-1 rounded-full border border-slate-600/50 whitespace-nowrap">14 days</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
              <defs>
                <linearGradient id="gContacted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gWarmed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} interval={3} />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="contacted" name="Contacted" stroke="#3b82f6" strokeWidth={2} fill="url(#gContacted)" dot={false} />
              <Area type="monotone" dataKey="warmed" name="Warmed" stroke="#22c55e" strokeWidth={2} fill="url(#gWarmed)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-5 mt-3">
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-blue-500 rounded" /><span className="text-xs text-slate-400">Contacted</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-green-500 rounded" /><span className="text-xs text-slate-400">Warmed</span></div>
          </div>
        </motion.div>

        {/* Activity Feed */}
        <motion.div variants={item} className="md:col-span-4 bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4 md:p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm md:text-base font-semibold text-white">Live Activity</h2>
            <span className="flex items-center gap-1.5 text-xs text-green-400 font-medium">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              Live
            </span>
          </div>
          <div className="space-y-3 overflow-hidden" style={{ height: 180 }}>
            <AnimatePresence mode="popLayout">
              {[...activityFeed.slice(activityIndex), ...activityFeed.slice(0, activityIndex)].slice(0, 5).map((act, i) => (
                <motion.div
                  key={act.id + activityIndex}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="flex items-start gap-3"
                >
                  <div className={cn('w-2 h-2 rounded-full mt-1.5 flex-shrink-0', act.color)} />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">{act.message}</p>
                    <p className="text-[10px] text-slate-600 mt-0.5">{act.time}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>

      {/* Funnel + Warm Leads */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
        {/* Funnel */}
        <motion.div variants={item} className="md:col-span-5 bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4 md:p-6">
          <h2 className="text-sm md:text-base font-semibold text-white mb-4 md:mb-5">Pipeline Funnel</h2>
          <div className="space-y-2.5">
            {funnelData.map((stage, i) => {
              const pct = Math.round((stage.count / funnelData[0].count) * 100)
              return (
                <div key={stage.stage}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-slate-400 font-medium">{stage.stage}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">{pct}%</span>
                      <span className="text-sm font-bold text-white tabular-nums">{stage.count.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-700/60 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: stage.color }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Warm Leads Preview */}
        <motion.div variants={item} className="md:col-span-7 bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4 md:p-6">
          <div className="flex items-center justify-between mb-4 md:mb-5">
            <div>
              <h2 className="text-sm md:text-base font-semibold text-white">New Warm Leads</h2>
              <p className="text-slate-400 text-xs mt-0.5 hidden sm:block">Ready for your review</p>
            </div>
            <Link href="/warm-alerts" className="flex items-center gap-1 text-green-400 text-xs font-medium hover:text-green-300 transition-colors min-h-[44px] flex items-center">
              View all <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </div>
          <div className="space-y-2.5">
            {warmLeadPreviews.map((alert) => (
              <Link href="/warm-alerts" key={alert.id} className="flex items-center gap-3 md:gap-4 p-3 md:p-3.5 bg-slate-700/30 border border-slate-600/40 rounded-xl hover:bg-slate-700/50 hover:border-slate-500/50 transition-all duration-200 cursor-pointer group min-h-[64px]">
                <div className={cn('w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs md:text-sm font-bold flex-shrink-0', alert.color)}>
                  {alert.leadName.split(' ').map((w) => w[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-white truncate">{alert.leadName}</p>
                    <p className="text-xs text-slate-400 truncate hidden sm:block">{alert.company}</p>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">{alert.excerpts[0]}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="text-right hidden sm:block">
                    <div className="text-xs text-green-400 font-bold">{alert.warmScore}%</div>
                    <div className="text-[10px] text-slate-500">warm</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

function BellIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  )
}
