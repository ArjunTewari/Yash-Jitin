'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Mail, Phone, Linkedin, Tag, MessageSquare, Filter } from 'lucide-react'
import { cn } from '@/lib/utils'
import { leads, Lead, LeadStatus } from '@/lib/mock-data'

const STAGES: { key: LeadStatus; label: string; color: string; borderColor: string; bgColor: string }[] = [
  { key: 'cold', label: 'Cold', color: 'text-slate-400', borderColor: 'border-slate-600', bgColor: 'bg-slate-500' },
  { key: 'contacted', label: 'Contacted', color: 'text-blue-400', borderColor: 'border-blue-500/40', bgColor: 'bg-blue-500' },
  { key: 'responding', label: 'Responding', color: 'text-violet-400', borderColor: 'border-violet-500/40', bgColor: 'bg-violet-500' },
  { key: 'interested', label: 'Interested', color: 'text-amber-400', borderColor: 'border-amber-500/40', bgColor: 'bg-amber-500' },
  { key: 'warm', label: 'Warm', color: 'text-green-400', borderColor: 'border-green-500/40', bgColor: 'bg-green-500' },
  { key: 'delivered', label: 'Delivered', color: 'text-emerald-400', borderColor: 'border-emerald-500/40', bgColor: 'bg-emerald-500' },
]

const sentimentIcon: Record<string, string> = { positive: '↑', neutral: '→', negative: '↓' }
const sentimentColor: Record<string, string> = { positive: 'text-green-400', neutral: 'text-slate-400', negative: 'text-red-400' }

const FILTERS = ['all', 'linkedin', 'email', 'whatsapp']

function LeadCardComp({ lead, onClick }: { lead: Lead; onClick: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-4 cursor-pointer hover:border-slate-500/70 hover:bg-slate-800 hover:-translate-y-0.5 transition-all duration-200 group"
    >
      <div className="flex items-start gap-3 mb-3">
        <div className={cn('w-9 h-9 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs font-bold flex-shrink-0', lead.color)}>
          {lead.name.split(' ').map((w) => w[0]).join('')}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate leading-tight">{lead.name}</p>
          <p className="text-xs text-slate-400 truncate">{lead.company}</p>
        </div>
        <span className={cn('text-xs font-bold', sentimentColor[lead.sentiment])}>
          {sentimentIcon[lead.sentiment]}
        </span>
      </div>
      <p className="text-[11px] text-slate-500 mb-3 line-clamp-2 leading-relaxed">
        {lead.lastMessage || 'No message yet — queued for outreach'}
      </p>
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-slate-500 bg-slate-700/50 px-2 py-0.5 rounded-full border border-slate-600/40">
          {lead.source}
        </span>
        <div className="flex items-center gap-1">
          <div className="h-1 w-12 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 rounded-full" style={{ width: `${lead.warmScore}%` }} />
          </div>
          <span className="text-[10px] text-slate-500">{lead.warmScore}%</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function PipelinePage() {
  const [selected, setSelected] = useState<Lead | null>(null)
  const [filter, setFilter] = useState<string>('all')
  const [showFilters, setShowFilters] = useState(false)

  const filteredLeads = filter === 'all' ? leads : leads.filter((l) => l.source.toLowerCase() === filter)

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="px-4 md:px-8 py-4 md:py-5 border-b border-slate-800/80 bg-slate-900/40 backdrop-blur-sm sticky top-0 z-20 flex-shrink-0">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-lg md:text-xl font-bold text-white">Lead Pipeline</h1>
            <p className="text-slate-400 text-xs md:text-sm mt-0.5">{leads.length} leads · {STAGES.length} stages</p>
          </div>
          {/* Desktop filters */}
          <div className="hidden sm:flex items-center gap-2 flex-wrap justify-end">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  'text-xs font-medium px-3 py-2 rounded-lg transition-all duration-200 capitalize min-h-[36px]',
                  filter === f
                    ? 'bg-slate-700 text-white border border-slate-600'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                )}
              >
                {f === 'all' ? 'All Sources' : f}
              </button>
            ))}
          </div>
          {/* Mobile filter toggle */}
          <button
            onClick={() => setShowFilters((v) => !v)}
            className="sm:hidden w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <Filter className="w-4 h-4" />
          </button>
        </div>
        {/* Mobile filter dropdown */}
        {showFilters && (
          <div className="sm:hidden flex flex-wrap gap-2 pt-3 mt-3 border-t border-slate-800/60">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => { setFilter(f); setShowFilters(false) }}
                className={cn(
                  'text-xs font-medium px-3 py-2 rounded-lg transition-all duration-200 capitalize min-h-[36px]',
                  filter === f
                    ? 'bg-slate-700 text-white border border-slate-600'
                    : 'text-slate-400 bg-slate-800/60 border border-slate-700/50 hover:text-slate-200'
                )}
              >
                {f === 'all' ? 'All Sources' : f}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Kanban — horizontal scroll */}
      <div className="flex-1 overflow-x-auto overscroll-contain">
        <div className="flex gap-3 md:gap-4 p-4 md:p-6 min-w-max h-full">
          {STAGES.map((stage) => {
            const stageLeads = filteredLeads.filter((l) => l.status === stage.key)
            return (
              <div key={stage.key} className="w-56 md:w-64 flex-shrink-0">
                <div className="flex items-center gap-2.5 mb-3 px-1">
                  <div className={cn('w-2 h-2 rounded-full', stage.bgColor)} />
                  <span className={cn('text-xs font-bold uppercase tracking-widest', stage.color)}>{stage.label}</span>
                  <span className="ml-auto text-xs font-semibold text-slate-500 bg-slate-800/80 px-2 py-0.5 rounded-full border border-slate-700/50">
                    {stageLeads.length}
                  </span>
                </div>
                <div className={cn('min-h-[300px] md:min-h-[400px] rounded-xl p-2 md:p-2.5 space-y-2.5 border', stage.borderColor, 'bg-slate-900/30')}>
                  <AnimatePresence>
                    {stageLeads.map((lead) => (
                      <LeadCardComp key={lead.id} lead={lead} onClick={() => setSelected(lead)} />
                    ))}
                  </AnimatePresence>
                  {stageLeads.length === 0 && (
                    <div className="flex items-center justify-center h-24 text-slate-600 text-xs">
                      No leads
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Side Panel — full width on mobile, 420px on desktop */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setSelected(null)}
            />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed right-0 top-0 h-full w-full md:w-[420px] bg-slate-900 border-l border-slate-700/80 z-50 overflow-y-auto"
            >
              <div className="p-5 md:p-6">
                {/* Panel header */}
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
                  <button onClick={() => setSelected(null)} aria-label="Close" className="text-slate-400 hover:text-white transition-colors p-2 -mr-1 rounded-xl hover:bg-slate-800 min-w-[40px] min-h-[40px] flex items-center justify-center">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Warm Score */}
                <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4 mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Warm Score</span>
                    <span className="text-green-400 font-bold text-lg">{selected.warmScore}%</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${selected.warmScore}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                    />
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-2.5 mb-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</p>
                  <a href={`mailto:${selected.email}`} className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white transition-colors min-h-[36px]">
                    <Mail className="w-4 h-4 text-slate-500 flex-shrink-0" /><span className="truncate">{selected.email}</span>
                  </a>
                  <div className="flex items-center gap-2.5 text-sm text-slate-300 min-h-[36px]">
                    <Phone className="w-4 h-4 text-slate-500 flex-shrink-0" />{selected.phone}
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-blue-400 hover:text-blue-300 transition-colors cursor-pointer min-h-[36px]">
                    <Linkedin className="w-4 h-4 flex-shrink-0" /><span className="truncate">{selected.linkedin}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="mb-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.tags.map((tag) => (
                      <span key={tag} className="flex items-center gap-1 text-xs bg-slate-800 border border-slate-600/50 text-slate-300 px-2.5 py-1 rounded-full min-h-[28px]">
                        <Tag className="w-3 h-3 flex-shrink-0" />{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AI Notes */}
                <div className="mb-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">AI Notes</p>
                  <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-3.5">
                    <p className="text-sm text-slate-300 leading-relaxed">{selected.aiNotes}</p>
                  </div>
                </div>

                {/* Last Message */}
                {selected.lastMessage && (
                  <div className="mb-5">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Last Message</p>
                    <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-3.5">
                      <p className="text-sm text-slate-300 italic leading-relaxed">"{selected.lastMessage}"</p>
                      <p className="text-[10px] text-slate-600 mt-2">{selected.lastContact}</p>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2.5">
                  <button className="flex-1 flex items-center justify-center gap-2 bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 text-sm font-medium py-3 rounded-xl transition-all duration-200 min-h-[48px]">
                    <MessageSquare className="w-4 h-4" /> View Chat
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold py-3 rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all duration-200 shadow-lg shadow-green-900/30 min-h-[48px]">
                    <ExternalLink className="w-4 h-4" /> Accept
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
