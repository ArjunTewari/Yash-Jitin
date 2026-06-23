'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Calendar, MessageSquare, Users, X, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { warmAlerts, WarmAlert } from '@/lib/mock-data'

const TABS = [
  { key: 'new', label: 'New' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'scheduled', label: 'Scheduled' },
  { key: 'closed', label: 'Closed' },
] as const

type AlertStatus = typeof TABS[number]['key']

function WarmScore({ score }: { score: number }) {
  const stars = Math.round((score / 100) * 5)
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={cn('w-3.5 h-3.5', i < stars ? 'text-amber-400 fill-amber-400' : 'text-slate-700')} />
      ))}
      <span className="text-sm font-bold text-green-400 ml-1.5">{score}%</span>
    </div>
  )
}

export default function WarmAlertsPage() {
  const [tab, setTab] = useState<AlertStatus>('new')
  const [statuses, setStatuses] = useState<Record<string, AlertStatus>>(() =>
    Object.fromEntries(warmAlerts.map((a) => [a.id, a.status as AlertStatus]))
  )
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const handleAccept = (id: string) => {
    setStatuses((prev) => ({ ...prev, [id]: 'accepted' }))
    showToast('Lead accepted — moved to Accepted queue')
    if (tab === 'new') setTab('accepted')
  }

  const handleSchedule = (id: string) => {
    setStatuses((prev) => ({ ...prev, [id]: 'scheduled' }))
    showToast('Calendar invite sent — lead moved to Scheduled')
  }

  const filtered = warmAlerts.filter((a) => statuses[a.id] === tab)
  const newCount = warmAlerts.filter((a) => statuses[a.id] === 'new').length

  return (
    <div className="px-4 md:px-8 py-5 md:py-8 min-h-screen">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-6 md:mb-8">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-white">Warm Lead Alerts</h1>
          <p className="text-slate-400 text-xs md:text-sm mt-0.5 md:mt-1">
            {newCount > 0 ? (
              <><span className="text-green-400 font-semibold">{newCount} new warm leads</span> ready for your review</>
            ) : 'All warm leads have been processed'}
          </p>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="flex items-center bg-slate-800/60 border border-slate-700/50 rounded-xl p-1 gap-1 w-fit mb-6 md:mb-8">
        {TABS.map((t) => {
          const count = warmAlerts.filter((a) => statuses[a.id] === t.key).length
          return (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={cn('flex items-center gap-1.5 text-xs md:text-sm font-semibold px-3 md:px-5 py-2 md:py-2.5 rounded-lg transition-all duration-200 cursor-pointer min-h-[40px]',
                tab === t.key ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200')}>
              {t.label}
              {count > 0 && (
                <span className={cn('text-xs px-2 py-0.5 rounded-full font-bold',
                  t.key === 'new' ? 'bg-green-500/20 text-green-400' : 'bg-slate-600/80 text-slate-300')}>
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </motion.div>

      {/* Alert Cards */}
      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-800/60 border border-slate-700/50 flex items-center justify-center mb-4">
              <Users className="w-7 h-7 text-slate-600" />
            </div>
            <p className="text-slate-400 font-medium">No {tab} leads</p>
            <p className="text-slate-600 text-sm mt-1">
              {tab === 'new' ? 'New warm alerts will appear here as the AI converts leads' : `No leads in ${tab} status yet`}
            </p>
          </motion.div>
        ) : (
          <div className="space-y-5">
            {filtered.map((alert, i) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                status={statuses[alert.id]}
                index={i}
                onAccept={() => handleAccept(alert.id)}
                onSchedule={() => handleSchedule(alert.id)}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-4 md:bottom-8 left-4 right-4 md:left-auto md:right-8 md:w-auto bg-green-500/10 border border-green-500/30 backdrop-blur-sm text-green-300 text-sm font-medium px-5 py-3.5 rounded-2xl flex items-center gap-3 shadow-xl z-50"
          >
            <div className="w-6 h-6 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center flex-shrink-0">
              <Check className="w-3.5 h-3.5 text-green-400" />
            </div>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function AlertCard({ alert, status, index, onAccept, onSchedule }: {
  alert: WarmAlert; status: AlertStatus; index: number
  onAccept: () => void; onSchedule: () => void
}) {
  const [expanded, setExpanded] = useState(index === 0)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className={cn(
        'border rounded-2xl overflow-hidden transition-all duration-300',
        status === 'new'
          ? 'bg-slate-800/50 border-green-500/20 shadow-glow-green'
          : 'bg-slate-800/40 border-slate-700/50'
      )}
    >
      {/* Card header */}
      <div
        className="p-4 md:p-5 cursor-pointer hover:bg-slate-700/20 transition-colors duration-150"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1 min-w-0">
            {/* Avatar with gradient border */}
            <div className={cn('relative flex-shrink-0', status === 'new' && 'p-0.5 rounded-full')}>
              {status === 'new' && <div className="absolute inset-0 rounded-full gradient-border opacity-70" />}
              <div className={cn('w-12 h-12 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold relative z-10', alert.color)}>
                {alert.leadName.split(' ').map((w) => w[0]).join('')}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="text-base font-bold text-white">{alert.leadName}</h3>
                {status === 'new' && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 uppercase tracking-wide">
                    New
                  </span>
                )}
                <span className="text-xs text-slate-600">{alert.timestamp}</span>
              </div>
              <p className="text-sm text-slate-400 mt-0.5">{alert.title} · {alert.company}</p>
              <div className="mt-2">
                <WarmScore score={alert.warmScore} />
              </div>
            </div>
          </div>

          {/* Source badge */}
          <span className="text-xs text-slate-500 bg-slate-700/50 border border-slate-600/30 px-3 py-1.5 rounded-xl flex-shrink-0">
            {alert.source}
          </span>
        </div>
      </div>

      {/* Expanded content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-slate-700/40 pt-5 space-y-4">
              {/* AI Summary */}
              <div className="bg-green-500/5 border border-green-500/15 rounded-xl p-4">
                <p className="text-xs font-semibold text-green-400 uppercase tracking-wider mb-2">AI Summary</p>
                <p className="text-sm text-slate-300 leading-relaxed">{alert.summary}</p>
              </div>

              {/* Conversation excerpts */}
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">Key Quotes</p>
                <div className="space-y-2">
                  {alert.excerpts.map((excerpt, i) => (
                    <div key={i} className="flex items-start gap-3 bg-slate-700/30 border border-slate-600/30 rounded-xl p-3.5">
                      <div className="w-1 h-full min-h-4 rounded-full bg-green-500/60 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-slate-300 italic">{excerpt}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Step */}
              <div className="bg-blue-500/5 border border-blue-500/15 rounded-xl p-3.5 flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Star className="w-2.5 h-2.5 text-blue-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-blue-400 mb-0.5">Suggested Next Step</p>
                  <p className="text-sm text-slate-300">{alert.nextStep}</p>
                </div>
              </div>

              {/* CTAs */}
              {status === 'new' && (
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    onClick={(e) => { e.stopPropagation(); onAccept() }}
                    className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all duration-200 shadow-lg shadow-green-900/30 cursor-pointer min-h-[44px]"
                  >
                    <Check className="w-4 h-4" /> Accept Lead
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); onSchedule() }}
                    className="flex items-center gap-2 bg-slate-700 border border-slate-600 text-slate-200 hover:text-white hover:border-slate-500 text-sm font-medium px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer min-h-[44px]"
                  >
                    <Calendar className="w-4 h-4" /> Schedule
                  </button>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 bg-slate-700/50 border border-slate-700 text-slate-400 hover:text-slate-200 text-sm font-medium px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer min-h-[44px]"
                  >
                    <MessageSquare className="w-4 h-4" /> View Chat
                  </button>
                </div>
              )}
              {status === 'accepted' && (
                <div className="flex gap-3 pt-1">
                  <button
                    onClick={(e) => { e.stopPropagation(); onSchedule() }}
                    className="flex items-center gap-2 bg-slate-700 border border-slate-600 text-slate-200 hover:text-white hover:border-slate-500 text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" /> Schedule Call
                  </button>
                </div>
              )}
              {status === 'scheduled' && (
                <div className="flex items-center gap-2 px-1">
                  <Calendar className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-green-400 font-medium">Call scheduled — awaiting confirmation</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
