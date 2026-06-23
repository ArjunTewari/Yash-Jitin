'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Mail, Phone, Linkedin, Tag, ChevronUp, ChevronDown, Upload } from 'lucide-react'
import { cn } from '@/lib/utils'
import { leads, Lead, LeadStatus } from '@/lib/mock-data'

const statusConfig: Record<LeadStatus, { label: string; color: string; bg: string }> = {
  cold: { label: 'Cold', color: 'text-slate-400', bg: 'bg-slate-700/50 border-slate-600/30' },
  contacted: { label: 'Contacted', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
  responding: { label: 'Responding', color: 'text-violet-400', bg: 'bg-violet-500/10 border-violet-500/20' },
  interested: { label: 'Interested', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
  warm: { label: 'Warm', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
  delivered: { label: 'Delivered', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
}

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'cold', label: 'Cold' },
  { key: 'warm', label: 'Warm' },
  { key: 'delivered', label: 'Delivered' },
]

export default function LeadsPage() {
  const [tab, setTab] = useState('all')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Lead | null>(null)
  const [sortAsc, setSortAsc] = useState(false)

  const filtered = leads
    .filter((l) => tab === 'all' || l.status === tab)
    .filter((l) =>
      [l.name, l.company, l.title, l.industry].some((f) => f.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => sortAsc ? a.warmScore - b.warmScore : b.warmScore - a.warmScore)

  return (
    <div className="px-4 md:px-8 py-5 md:py-8 min-h-screen">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between gap-3 mb-5 md:mb-7">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-white">Leads Database</h1>
          <p className="text-slate-400 text-xs md:text-sm mt-0.5 md:mt-1">{leads.length} total leads</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 text-sm font-medium px-3 md:px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer min-h-[44px] whitespace-nowrap">
          <Upload className="w-4 h-4 flex-shrink-0" />
          <span className="hidden sm:inline">Import Leads</span>
          <span className="sm:hidden">Import</span>
        </button>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-5 md:mb-6">
        {/* Status tabs */}
        <div className="flex items-center bg-slate-800/60 border border-slate-700/50 rounded-xl p-1 gap-1 flex-shrink-0">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                'text-xs font-semibold px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer min-h-[36px]',
                tab === t.key ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              )}
            >
              {t.label}
              <span className={cn('ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full', tab === t.key ? 'bg-slate-600' : 'bg-slate-700/50')}>
                {t.key === 'all' ? leads.length : leads.filter((l) => l.status === t.key).length}
              </span>
            </button>
          ))}
        </div>
        {/* Search */}
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, company, title…"
            className="w-full bg-slate-800/70 border border-slate-700/60 text-slate-200 placeholder-slate-500 text-sm rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-slate-600 transition-colors"
          />
        </div>
      </motion.div>

      {/* Table — horizontal scroll on mobile */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-slate-800/40 border border-slate-700/50 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[640px]">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-3 px-4 md:px-6 py-3 border-b border-slate-700/50 bg-slate-800/60">
              <div className="col-span-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Lead</div>
              <div className="col-span-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company</div>
              <div className="col-span-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">Source</div>
              <div className="col-span-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Campaign</div>
              <div className="col-span-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</div>
              <div
                className="col-span-2 text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1 cursor-pointer hover:text-slate-300 transition-colors select-none"
                onClick={() => setSortAsc(!sortAsc)}
              >
                Score
                {sortAsc ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </div>
            </div>
            <AnimatePresence>
              {filtered.map((lead, i) => {
                const sc = statusConfig[lead.status]
                return (
                  <motion.div
                    key={lead.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => setSelected(lead)}
                    className="grid grid-cols-12 gap-3 px-4 md:px-6 py-3 md:py-4 border-b border-slate-700/30 last:border-0 hover:bg-slate-800/50 transition-colors duration-150 cursor-pointer group min-h-[60px]"
                  >
                    <div className="col-span-3 flex items-center gap-2 md:gap-3">
                      <div className={cn('w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-[10px] md:text-xs font-bold flex-shrink-0', lead.color)}>
                        {lead.name.split(' ').map((w) => w[0]).join('')}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs md:text-sm font-semibold text-white truncate">{lead.name}</p>
                        <p className="text-[10px] md:text-xs text-slate-500 truncate">{lead.title}</p>
                      </div>
                    </div>
                    <div className="col-span-2 flex items-center">
                      <div className="min-w-0">
                        <p className="text-xs md:text-sm text-slate-300 truncate">{lead.company}</p>
                        <p className="text-[10px] md:text-xs text-slate-600 truncate">{lead.companySize}</p>
                      </div>
                    </div>
                    <div className="col-span-1 flex items-center">
                      <span className="text-[10px] md:text-xs text-slate-400 bg-slate-700/50 px-1.5 py-1 rounded-lg border border-slate-600/30 truncate">{lead.source}</span>
                    </div>
                    <div className="col-span-2 flex items-center">
                      <p className="text-[10px] md:text-xs text-slate-400 truncate">{lead.campaign}</p>
                    </div>
                    <div className="col-span-2 flex items-center">
                      <span className={cn('text-[10px] md:text-xs font-semibold px-2 py-1 rounded-full border whitespace-nowrap', sc.bg, sc.color)}>{sc.label}</span>
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full" style={{ width: `${lead.warmScore}%` }} />
                      </div>
                      <span className={cn('text-xs font-bold tabular-nums flex-shrink-0', lead.warmScore >= 70 ? 'text-green-400' : lead.warmScore >= 40 ? 'text-amber-400' : 'text-slate-500')}>
                        {lead.warmScore}%
                      </span>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
            {filtered.length === 0 && (
              <div className="py-16 text-center">
                <p className="text-slate-500 text-sm">No leads found</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Lead Detail Panel — full width on mobile */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onClick={() => setSelected(null)} />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed right-0 top-0 h-full w-full md:w-[400px] bg-slate-900 border-l border-slate-700/80 z-50 overflow-y-auto"
            >
              <div className="p-5 md:p-6">
                <div className="flex items-start justify-between mb-5 md:mb-6">
                  <div className="flex items-center gap-3">
                    <div className={cn('w-11 h-11 md:w-12 md:h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-white font-bold', selected.color)}>
                      {selected.name.split(' ').map((w) => w[0]).join('')}
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">{selected.name}</h2>
                      <p className="text-sm text-slate-400">{selected.title}</p>
                      <p className="text-xs text-slate-500">{selected.company}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelected(null)} aria-label="Close" className="text-slate-400 hover:text-white transition-colors p-2 rounded-xl hover:bg-slate-800 min-w-[40px] min-h-[40px] flex items-center justify-center">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4 mb-5">
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Warm Score</span>
                    <span className="text-green-400 font-bold">{selected.warmScore}%</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${selected.warmScore}%` }} transition={{ duration: 0.8 }}
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full" />
                  </div>
                </div>

                <div className="space-y-2 mb-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact Details</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5 text-sm text-slate-300 min-h-[36px]"><Mail className="w-4 h-4 text-slate-500 flex-shrink-0" /><span className="truncate">{selected.email}</span></div>
                    <div className="flex items-center gap-2.5 text-sm text-slate-300 min-h-[36px]"><Phone className="w-4 h-4 text-slate-500 flex-shrink-0" />{selected.phone}</div>
                    <div className="flex items-center gap-2.5 text-sm text-blue-400 min-h-[36px]"><Linkedin className="w-4 h-4 flex-shrink-0" /><span className="truncate">{selected.linkedin}</span></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-slate-800/60 border border-slate-700/40 rounded-xl p-3">
                    <p className="text-xs text-slate-500">Industry</p>
                    <p className="text-sm text-white font-medium mt-0.5">{selected.industry}</p>
                  </div>
                  <div className="bg-slate-800/60 border border-slate-700/40 rounded-xl p-3">
                    <p className="text-xs text-slate-500">Company Size</p>
                    <p className="text-sm text-white font-medium mt-0.5">{selected.companySize}</p>
                  </div>
                </div>

                <div className="mb-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Tags</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tags.map((tag) => (
                      <span key={tag} className="flex items-center gap-1 text-xs bg-slate-800 border border-slate-600/50 text-slate-300 px-2.5 py-1 rounded-full min-h-[28px]">
                        <Tag className="w-3 h-3 flex-shrink-0" />{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">AI Notes</p>
                  <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-3.5">
                    <p className="text-sm text-slate-300 leading-relaxed">{selected.aiNotes}</p>
                  </div>
                </div>

                {selected.lastMessage && (
                  <div className="mb-5">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Last Message</p>
                    <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-3.5">
                      <p className="text-sm text-slate-300 italic">"{selected.lastMessage}"</p>
                      <p className="text-[10px] text-slate-600 mt-2">{selected.lastContact}</p>
                    </div>
                  </div>
                )}

                <div className="space-y-2.5">
                  <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold py-3 rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all duration-200 shadow-lg shadow-green-900/30 cursor-pointer min-h-[48px]">
                    Accept as Warm Lead
                  </button>
                  <button className="w-full bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 text-sm font-medium py-3 rounded-xl transition-all duration-200 cursor-pointer min-h-[48px]">
                    View Full Conversation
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
