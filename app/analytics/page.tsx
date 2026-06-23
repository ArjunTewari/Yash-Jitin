'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell, FunnelChart, Funnel, LabelList,
} from 'recharts'
import { cn } from '@/lib/utils'
import { dailyAnalytics, channelData, funnelData, heatmapData } from '@/lib/mock-data'

const RANGES = ['7 days', '14 days', '30 days']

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

const heatIntensity = (v: number) => {
  if (v >= 12) return 'bg-green-500/90 text-white'
  if (v >= 9) return 'bg-green-500/60 text-green-100'
  if (v >= 6) return 'bg-green-500/35 text-green-300'
  if (v >= 3) return 'bg-green-500/18 text-green-400'
  if (v >= 1) return 'bg-slate-700/60 text-slate-400'
  return 'bg-slate-800/40 text-slate-700'
}

const HOURS = ['9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm', '4pm', '5pm']
const HOUR_KEYS = ['h9', 'h10', 'h11', 'h12', 'h13', 'h14', 'h15', 'h16', 'h17'] as const

export default function AnalyticsPage() {
  const [range, setRange] = useState('30 days')

  const sliceCount = range === '7 days' ? 7 : range === '14 days' ? 14 : 30
  const chartData = dailyAnalytics.slice(-sliceCount)

  const totalWarmed = chartData.reduce((s, d) => s + d.warmed, 0)
  const totalContacted = chartData.reduce((s, d) => s + d.contacted, 0)
  const convRate = Math.round((totalWarmed / totalContacted) * 100 * 10) / 10

  return (
    <div className="px-8 py-8 min-h-screen">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-slate-400 text-sm mt-1">Performance metrics across all campaigns</p>
        </div>
        <div className="flex items-center bg-slate-800/60 border border-slate-700/50 rounded-xl p-1 gap-1">
          {RANGES.map((r) => (
            <button key={r} onClick={() => setRange(r)}
              className={cn('text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer',
                range === r ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200')}>
              {r}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Summary Cards */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="grid grid-cols-3 gap-5 mb-8">
        {[
          { label: 'Leads Warmed', value: totalWarmed, color: 'text-green-400', highlight: true },
          { label: 'Leads Contacted', value: totalContacted, color: 'text-blue-400' },
          { label: 'Conversion Rate', value: `${convRate}%`, color: 'text-amber-400' },
        ].map((s) => (
          <div key={s.label} className={cn('bg-slate-800/50 border rounded-xl p-5', s.highlight ? 'border-green-500/20' : 'border-slate-700/50')}>
            <p className={cn('text-3xl font-bold tabular-nums', s.color)}>{s.value}</p>
            <p className="text-sm text-slate-400 mt-1">{s.label} · last {range}</p>
          </div>
        ))}
      </motion.div>

      {/* Area Chart */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 mb-5">
        <h2 className="text-base font-semibold text-white mb-1">Daily Lead Activity</h2>
        <p className="text-slate-400 text-xs mb-5">Contacts, replies, and warm conversions per day</p>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gw" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} interval={Math.floor(sliceCount / 7)} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="contacted" name="Contacted" stroke="#3b82f6" strokeWidth={2} fill="url(#gc)" dot={false} />
            <Area type="monotone" dataKey="replies" name="Replies" stroke="#8b5cf6" strokeWidth={2} fill="url(#gr)" dot={false} />
            <Area type="monotone" dataKey="warmed" name="Warmed" stroke="#22c55e" strokeWidth={2} fill="url(#gw)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
        <div className="flex items-center gap-6 mt-3">
          {[{ c: '#3b82f6', l: 'Contacted' }, { c: '#8b5cf6', l: 'Replies' }, { c: '#22c55e', l: 'Warmed' }].map((x) => (
            <div key={x.l} className="flex items-center gap-2"><div className="w-4 h-0.5 rounded" style={{ backgroundColor: x.c }} /><span className="text-xs text-slate-400">{x.l}</span></div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-12 gap-5 mb-5">
        {/* Channel Performance */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="col-span-5 bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6">
          <h2 className="text-base font-semibold text-white mb-1">Channel Performance</h2>
          <p className="text-slate-400 text-xs mb-5">Contacts, replies & warm leads by channel</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={channelData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={12} barCategoryGap="30%">
              <XAxis dataKey="channel" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="contacted" name="Contacted" radius={[4, 4, 0, 0]} fill="#3b82f6" opacity={0.7} />
              <Bar dataKey="replies" name="Replies" radius={[4, 4, 0, 0]} fill="#8b5cf6" opacity={0.7} />
              <Bar dataKey="warm" name="Warm" radius={[4, 4, 0, 0]} fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pipeline Funnel */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="col-span-7 bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6">
          <h2 className="text-base font-semibold text-white mb-1">Conversion Funnel</h2>
          <p className="text-slate-400 text-xs mb-5">Drop-off at each stage of the pipeline</p>
          <div className="space-y-2">
            {funnelData.map((stage, i) => {
              const pct = Math.round((stage.count / funnelData[0].count) * 100)
              const dropoff = i > 0 ? Math.round(((funnelData[i - 1].count - stage.count) / funnelData[i - 1].count) * 100) : 0
              return (
                <div key={stage.stage} className="flex items-center gap-4">
                  <div className="w-20 text-xs text-slate-400 text-right flex-shrink-0">{stage.stage}</div>
                  <div className="flex-1 h-7 bg-slate-800 rounded-lg overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className="h-full rounded-lg flex items-center justify-end pr-3"
                      style={{ backgroundColor: stage.color + '50', borderRight: `2px solid ${stage.color}` }}
                    >
                      <span className="text-xs font-bold text-white">{stage.count.toLocaleString()}</span>
                    </motion.div>
                  </div>
                  <div className="w-16 text-right flex-shrink-0">
                    {dropoff > 0
                      ? <span className="text-xs text-red-400 font-medium">-{dropoff}%</span>
                      : <span className="text-xs text-slate-600">—</span>}
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Heatmap */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6">
        <h2 className="text-base font-semibold text-white mb-1">Best Time to Outreach</h2>
        <p className="text-slate-400 text-xs mb-5">Average response rate by day and hour</p>
        <div className="overflow-x-auto">
          <div className="min-w-max">
            {/* Hour header */}
            <div className="flex gap-1 mb-1.5 ml-12">
              {HOURS.map((h) => <div key={h} className="w-12 text-center text-[10px] text-slate-600 font-medium">{h}</div>)}
            </div>
            {heatmapData.map((row) => (
              <div key={row.day} className="flex items-center gap-1 mb-1">
                <div className="w-10 text-right text-[10px] text-slate-500 font-medium pr-2">{row.day}</div>
                {HOUR_KEYS.map((hk) => {
                  const v = row[hk] as number
                  return (
                    <div key={hk} title={`${v} responses`}
                      className={cn('w-12 h-8 rounded-lg flex items-center justify-center text-[10px] font-semibold transition-all duration-150 cursor-default', heatIntensity(v))}>
                      {v > 0 ? v : ''}
                    </div>
                  )
                })}
              </div>
            ))}
            <div className="flex items-center gap-3 mt-4 ml-12">
              <span className="text-xs text-slate-600">Low</span>
              {['bg-slate-800/40', 'bg-green-500/18', 'bg-green-500/35', 'bg-green-500/60', 'bg-green-500/90'].map((bg, i) => (
                <div key={i} className={cn('w-8 h-5 rounded', bg)} />
              ))}
              <span className="text-xs text-slate-600">High</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
