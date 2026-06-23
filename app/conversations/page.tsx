'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Zap, UserCheck, AlertTriangle, Clock, Send, ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { conversations, Conversation } from '@/lib/mock-data'

const statusConfig = {
  active: { label: 'Active', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
  waiting: { label: 'Waiting', color: 'text-slate-400', bg: 'bg-slate-700/50 border-slate-600/30' },
  warm: { label: 'Warm', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
  needs_review: { label: 'Review', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
}

const sentimentMeter = {
  positive: { label: 'Positive', bg: 'bg-green-500/15 text-green-400 border-green-500/20' },
  neutral: { label: 'Neutral', bg: 'bg-slate-700/50 text-slate-400 border-slate-600/30' },
  negative: { label: 'Negative', bg: 'bg-red-500/15 text-red-400 border-red-500/20' },
}

export default function ConversationsPage() {
  const [selected, setSelected] = useState<Conversation>(conversations[0])
  const [search, setSearch] = useState('')
  const [markedWarm, setMarkedWarm] = useState<string[]>([])
  const [takenOver, setTakenOver] = useState<string[]>([])
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list')

  const filtered = conversations.filter(
    (c) =>
      c.leadName.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase())
  )

  const handleMarkWarm = (id: string) => setMarkedWarm((p) => [...p, id])
  const handleTakeOver = (id: string) => setTakenOver((p) => [...p, id])

  const isWarm = markedWarm.includes(selected.id)
  const isTakenOver = takenOver.includes(selected.id)

  const handleSelectConv = (conv: Conversation) => {
    setSelected(conv)
    setMobileView('chat')
  }

  return (
    <div className="flex flex-col h-[calc(100vh-56px)] md:h-screen">
      {/* Page header — desktop only (mobile uses top bar) */}
      <div className="hidden md:block px-8 py-4 border-b border-slate-800/80 bg-slate-900/40 backdrop-blur-sm flex-shrink-0">
        <h1 className="text-xl font-bold text-white">AI Conversations</h1>
        <p className="text-slate-400 text-xs mt-0.5">Monitor and manage every lead conversation in real time</p>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel — Conversation List */}
        <div className={cn(
          'border-r border-slate-800/80 flex-col bg-slate-900/20 flex-shrink-0 w-full md:w-80',
          // Mobile: show list view; hide when in chat view
          mobileView === 'list' ? 'flex' : 'hidden md:flex'
        )}>
          {/* Mobile header for list view */}
          <div className="md:hidden px-4 py-3 border-b border-slate-800/60">
            <h1 className="text-base font-bold text-white">Conversations</h1>
          </div>
          <div className="p-3 md:p-4 border-b border-slate-800/60">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search conversations..."
                className="w-full bg-slate-800/70 border border-slate-700/60 text-slate-200 placeholder-slate-500 text-sm rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-slate-600 transition-colors"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filtered.map((conv) => {
              const sc = statusConfig[conv.status]
              const isSelected = selected.id === conv.id
              const warm = markedWarm.includes(conv.id)
              return (
                <button
                  key={conv.id}
                  onClick={() => handleSelectConv(conv)}
                  className={cn(
                    'w-full text-left p-3.5 rounded-xl transition-all duration-200 min-h-[72px]',
                    isSelected
                      ? 'bg-slate-800 border border-slate-600/60'
                      : 'hover:bg-slate-800/50 border border-transparent'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative flex-shrink-0">
                      <div className={cn('w-9 h-9 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs font-bold', conv.color)}>
                        {conv.leadName.split(' ').map((w) => w[0]).join('')}
                      </div>
                      {conv.unread && !warm && (
                        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-slate-900" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <p className="text-sm font-semibold text-white truncate">{conv.leadName}</p>
                        <span className="text-[10px] text-slate-600 flex-shrink-0">{conv.lastTime}</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate">{conv.company}</p>
                      <p className="text-xs text-slate-400 truncate mt-1">{conv.lastMessage}</p>
                      <div className="mt-2">
                        <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full border', warm ? 'bg-green-500/10 text-green-400 border-green-500/20' : cn(sc.bg, sc.color))}>
                          {warm ? 'Warm' : sc.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Panel — Chat View */}
        <div className={cn(
          'flex-1 flex-col overflow-hidden',
          mobileView === 'chat' ? 'flex' : 'hidden md:flex'
        )}>
          {/* Chat Header */}
          <div className="px-4 md:px-6 py-3 md:py-4 border-b border-slate-800/80 bg-slate-900/30 flex-shrink-0">
            <div className="flex items-center gap-3 mb-2 md:mb-0">
              {/* Back button mobile */}
              <button
                onClick={() => setMobileView('list')}
                aria-label="Back to conversations"
                className="md:hidden w-9 h-9 flex items-center justify-center text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors flex-shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className={cn('w-9 h-9 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold text-sm flex-shrink-0', selected.color)}>
                {selected.leadName.split(' ').map((w) => w[0]).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{selected.leadName}</p>
                <p className="text-xs text-slate-400 truncate">{selected.title} · {selected.company}</p>
              </div>
              {/* Sentiment — hidden on small mobile */}
              <span className={cn('hidden sm:flex text-xs font-semibold px-2 py-1 rounded-full border flex-shrink-0', sentimentMeter[selected.sentiment].bg)}>
                {sentimentMeter[selected.sentiment].label}
              </span>
            </div>
            {/* Action buttons row */}
            <div className="flex items-center gap-2 mt-2 md:mt-0 md:absolute md:top-4 md:right-6">
              <button
                onClick={() => handleTakeOver(selected.id)}
                disabled={isTakenOver || isWarm}
                className={cn(
                  'flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border transition-all duration-200 min-h-[36px]',
                  isTakenOver
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 cursor-default'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white hover:border-slate-600 cursor-pointer'
                )}
              >
                <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="hidden sm:inline">{isTakenOver ? 'Taken Over' : 'Take Over'}</span>
              </button>
              <button
                onClick={() => handleMarkWarm(selected.id)}
                disabled={isWarm}
                className={cn(
                  'flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl transition-all duration-200 min-h-[36px]',
                  isWarm
                    ? 'bg-green-500/15 text-green-400 border border-green-500/20 cursor-default'
                    : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-400 hover:to-emerald-500 cursor-pointer shadow-lg shadow-green-900/30'
                )}
              >
                <UserCheck className="w-3.5 h-3.5 flex-shrink-0" />
                {isWarm ? 'Warm' : 'Mark Warm'}
              </button>
            </div>
          </div>

          {/* AI banner */}
          {!isTakenOver && (
            <div className="mx-3 md:mx-6 mt-3 md:mt-4 bg-blue-500/8 border border-blue-500/20 rounded-xl px-3 md:px-4 py-2.5 flex items-center gap-2.5 flex-shrink-0">
              <Zap className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <p className="text-xs text-blue-300">
                <span className="font-semibold">AI is managing this conversation.</span>
                <span className="hidden sm:inline"> Messages are sent automatically based on lead responses.</span>
              </p>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 md:p-6 space-y-4">
            <AnimatePresence initial={false}>
              {selected.messages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className={cn('flex', msg.role === 'ai' ? 'justify-start' : 'justify-end')}
                >
                  <div className="max-w-[85%] md:max-w-[75%]">
                    {msg.role === 'ai' && (
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                          <Zap className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-[10px] text-blue-400 font-semibold">OutreachAI</span>
                      </div>
                    )}
                    <div className={cn(
                      'rounded-2xl px-3 md:px-4 py-2.5 md:py-3 text-sm leading-relaxed',
                      msg.role === 'ai'
                        ? 'bg-blue-500/10 border border-blue-500/20 text-slate-200 rounded-tl-sm'
                        : 'bg-slate-700/70 border border-slate-600/40 text-slate-100 rounded-tr-sm'
                    )}>
                      {msg.content}
                    </div>
                    <p className={cn('text-[10px] text-slate-600 mt-1', msg.role === 'lead' && 'text-right')}>
                      <Clock className="w-2.5 h-2.5 inline mr-1" />
                      {msg.timestamp}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isWarm && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center">
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl px-6 py-3 text-center">
                  <p className="text-green-400 font-semibold text-sm">Lead marked as warm</p>
                  <p className="text-slate-400 text-xs mt-0.5">A warm alert has been sent to your inbox</p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Reply bar */}
          <div className="px-3 md:px-6 py-3 md:py-4 border-t border-slate-800/80 flex-shrink-0">
            <div className="flex items-center gap-3 bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-3 min-h-[48px]">
              <input
                placeholder={isTakenOver ? 'Type your reply…' : 'AI is managing this conversation…'}
                disabled={!isTakenOver}
                className="flex-1 bg-transparent text-sm text-slate-300 placeholder-slate-600 focus:outline-none disabled:cursor-not-allowed"
              />
              <button disabled={!isTakenOver} className={cn('p-1.5 rounded-lg transition-all min-w-[32px] min-h-[32px] flex items-center justify-center', isTakenOver ? 'text-blue-400 hover:text-blue-300 hover:bg-blue-500/10' : 'text-slate-700')}>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
