'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, Linkedin, Mail, MessageCircle, Play, Pause, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { campaigns } from '@/lib/mock-data'

const statusConfig = {
  active: { label: 'Active', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20', dot: 'bg-green-400' },
  paused: { label: 'Paused', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20', dot: 'bg-amber-400' },
  completed: { label: 'Completed', color: 'text-slate-400', bg: 'bg-slate-700/50 border-slate-600/30', dot: 'bg-slate-500' },
  draft: { label: 'Draft', color: 'text-slate-400', bg: 'bg-slate-700/50 border-slate-600/30', dot: 'bg-slate-500' },
}

const channelIcon: Record<string, React.ElementType> = {
  LinkedIn: Linkedin,
  Email: Mail,
  WhatsApp: MessageCircle,
  SMS: MessageCircle,
}

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * 80
    const y = 20 - (v / max) * 18
    return `${x},${y}`
  }).join(' ')
  return (
    <svg viewBox="0 0 80 20" className="w-20 h-5">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

const CHANNELS = ['LinkedIn', 'Email', 'WhatsApp', 'SMS']
const TONES = ['Professional', 'Friendly', 'Assertive']
const GOALS = ['Book Demo Call', 'Book Discovery Call', 'Partnership Inquiry', 'Survey Response']

export default function CampaignsPage() {
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name: '', audience: '', channels: [] as string[], tone: 'Professional', goal: 'Book Demo Call', dailyLimit: '30' })
  const [created, setCreated] = useState(false)

  const handleCreate = () => {
    setCreated(true)
    setTimeout(() => { setShowModal(false); setCreated(false); setForm({ name: '', audience: '', channels: [], tone: 'Professional', goal: 'Book Demo Call', dailyLimit: '30' }) }, 1200)
  }

  const toggleChannel = (ch: string) => {
    setForm((f) => ({
      ...f,
      channels: f.channels.includes(ch) ? f.channels.filter((c) => c !== ch) : [...f.channels, ch],
    }))
  }

  const totalLeads = campaigns.reduce((s, c) => s + c.leadsTargeted, 0)
  const totalWarm = campaigns.reduce((s, c) => s + c.warmGenerated, 0)
  const totalReplies = campaigns.reduce((s, c) => s + c.replies, 0)

  return (
    <div className="px-4 md:px-8 py-5 md:py-8 min-h-screen">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between gap-4 mb-6 md:mb-8">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-white">Campaigns</h1>
          <p className="text-slate-400 text-xs md:text-sm mt-0.5 md:mt-1">Manage your AI outreach sequences</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold px-3 md:px-4 py-2.5 rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all duration-200 shadow-lg shadow-green-900/30 cursor-pointer min-h-[44px] whitespace-nowrap"
        >
          <Plus className="w-4 h-4 flex-shrink-0" />
          <span className="hidden sm:inline">New Campaign</span>
          <span className="sm:hidden">New</span>
        </button>
      </motion.div>

      {/* Stats — 1 col on mobile, 3 on desktop */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-5 mb-6 md:mb-8">
        {[
          { label: 'Total Leads Targeted', value: totalLeads.toLocaleString() },
          { label: 'Total Replies', value: totalReplies.toLocaleString() },
          { label: 'Warm Leads Generated', value: totalWarm.toLocaleString(), highlight: true },
        ].map((stat) => (
          <div key={stat.label} className={cn('bg-slate-800/50 border rounded-xl p-4 md:p-5', stat.highlight ? 'border-green-500/20 bg-green-500/5' : 'border-slate-700/50')}>
            <p className={cn('text-2xl font-bold', stat.highlight ? 'text-green-400' : 'text-white')}>{stat.value}</p>
            <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Campaigns Table — horizontal scroll on mobile */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-slate-800/40 border border-slate-700/50 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[700px]">
            {/* Table header */}
            <div className="grid grid-cols-12 gap-4 px-4 md:px-6 py-3 border-b border-slate-700/50 bg-slate-800/40">
              {['Campaign', 'Channels', 'Targeted', 'Replies', 'Warm', 'Progress', 'Status', ''].map((h) => (
                <div key={h} className={cn('text-xs font-semibold text-slate-500 uppercase tracking-wider', h === 'Campaign' ? 'col-span-3' : 'col-span-1')}>
                  {h}
                </div>
              ))}
            </div>
            {campaigns.map((camp, i) => {
              const sc = statusConfig[camp.status]
              return (
                <motion.div
                  key={camp.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.07 }}
                  className="grid grid-cols-12 gap-4 px-4 md:px-6 py-4 md:py-5 border-b border-slate-700/30 last:border-0 hover:bg-slate-800/40 transition-colors duration-150"
                >
                  <div className="col-span-3">
                    <p className="text-sm font-semibold text-white truncate">{camp.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">Goal: {camp.goal}</p>
                  </div>
                  <div className="col-span-1 flex items-center gap-1">
                    {camp.channels.map((ch) => {
                      const Icon = channelIcon[ch] || Mail
                      return <Icon key={ch} className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    })}
                  </div>
                  <div className="col-span-1 flex items-center">
                    <span className="text-sm font-medium text-white">{camp.leadsTargeted}</span>
                  </div>
                  <div className="col-span-1 flex items-center">
                    <span className="text-sm font-medium text-white">{camp.replies}</span>
                  </div>
                  <div className="col-span-1 flex items-center">
                    <span className="text-sm font-bold text-green-400">{camp.warmGenerated}</span>
                  </div>
                  <div className="col-span-1 flex items-center">
                    <MiniSparkline data={camp.dailyData} color={camp.status === 'paused' ? '#475569' : '#22c55e'} />
                  </div>
                  <div className="col-span-1 flex items-center">
                    <span className={cn('flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-full border whitespace-nowrap', sc.bg, sc.color)}>
                      <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', sc.dot, camp.status === 'active' && 'animate-pulse')} />
                      {sc.label}
                    </span>
                  </div>
                  <div className="col-span-1 flex items-center justify-end">
                    <button className="p-2 text-slate-500 hover:text-slate-200 hover:bg-slate-700 rounded-lg transition-all duration-150 cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center">
                      {camp.status === 'active' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>

      {/* Create Campaign Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40" onClick={() => setShowModal(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed inset-0 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4"
            >
              <div className="bg-slate-900 border border-slate-700/80 rounded-t-3xl sm:rounded-2xl w-full sm:max-w-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
                <div className="flex items-center justify-between px-5 md:px-6 py-4 md:py-5 border-b border-slate-800 flex-shrink-0">
                  <h2 className="text-base font-bold text-white">New Outreach Campaign</h2>
                  <button onClick={() => setShowModal(false)} aria-label="Close" className="text-slate-400 hover:text-white transition-colors p-2 rounded-xl hover:bg-slate-800 min-h-[40px] min-w-[40px] flex items-center justify-center">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-5 md:p-6 space-y-4 md:space-y-5 overflow-y-auto">
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Campaign Name</label>
                    <input
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="e.g. B2B SaaS Q1 Push"
                      className="w-full bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-600 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-slate-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Target Audience</label>
                    <textarea
                      value={form.audience}
                      onChange={(e) => setForm((f) => ({ ...f, audience: e.target.value }))}
                      placeholder="Describe your ideal customer — industry, title, company size, region…"
                      rows={2}
                      className="w-full bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-600 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-slate-500 transition-colors resize-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Channels</label>
                    <div className="flex gap-2 flex-wrap">
                      {CHANNELS.map((ch) => {
                        const Icon = channelIcon[ch] || Mail
                        const active = form.channels.includes(ch)
                        return (
                          <button key={ch} onClick={() => toggleChannel(ch)}
                            className={cn('flex items-center gap-1.5 text-xs font-medium px-3 py-2.5 rounded-xl border transition-all duration-150 cursor-pointer min-h-[44px]',
                              active ? 'bg-blue-500/10 text-blue-400 border-blue-500/30' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200')}>
                            <Icon className="w-3.5 h-3.5" />{ch}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Tone</label>
                      <select value={form.tone} onChange={(e) => setForm((f) => ({ ...f, tone: e.target.value }))}
                        className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-slate-500 transition-colors cursor-pointer">
                        {TONES.map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Goal</label>
                      <select value={form.goal} onChange={(e) => setForm((f) => ({ ...f, goal: e.target.value }))}
                        className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-slate-500 transition-colors cursor-pointer">
                        {GOALS.map((g) => <option key={g}>{g}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Daily Send Limit</label>
                    <input type="number" value={form.dailyLimit} onChange={(e) => setForm((f) => ({ ...f, dailyLimit: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-slate-500 transition-colors" />
                  </div>
                </div>
                <div className="px-5 md:px-6 py-4 border-t border-slate-800 flex gap-3 flex-shrink-0">
                  <button onClick={() => setShowModal(false)}
                    className="flex-1 text-sm font-medium text-slate-400 hover:text-white bg-slate-800 border border-slate-700 hover:border-slate-600 py-3 rounded-xl transition-all duration-200 cursor-pointer min-h-[48px]">
                    Cancel
                  </button>
                  <button onClick={handleCreate} disabled={!form.name}
                    className={cn('flex-1 flex items-center justify-center gap-2 text-sm font-semibold py-3 rounded-xl transition-all duration-200 cursor-pointer min-h-[48px]',
                      created
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : form.name ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-400 hover:to-emerald-500 shadow-lg shadow-green-900/30' : 'bg-slate-700 text-slate-500 cursor-not-allowed')}>
                    {created ? <><Check className="w-4 h-4" /> Launched!</> : 'Launch Campaign'}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
