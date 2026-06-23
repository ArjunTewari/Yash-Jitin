'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Linkedin, Mail, MessageCircle, Slack, Globe, Users, CreditCard, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

const TABS = [
  { key: 'ai', label: 'AI Persona', icon: Zap },
  { key: 'channels', label: 'Channels', icon: Globe },
  { key: 'qualification', label: 'Qualification', icon: Check },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'integrations', label: 'Integrations', icon: Slack },
  { key: 'team', label: 'Team', icon: Users },
  { key: 'billing', label: 'Billing', icon: CreditCard },
] as const

type Tab = typeof TABS[number]['key']

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none cursor-pointer',
        checked ? 'bg-green-500' : 'bg-slate-700 border border-slate-600'
      )}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={cn('inline-block h-4 w-4 rounded-full shadow-sm', checked ? 'bg-white ml-6' : 'bg-slate-400 ml-1')}
      />
    </button>
  )
}

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 space-y-5">
      <div>
        <h3 className="text-base font-bold text-white">{title}</h3>
        {description && <p className="text-sm text-slate-400 mt-0.5">{description}</p>}
      </div>
      {children}
    </div>
  )
}

function SettingRow({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-6 py-3 border-t border-slate-700/40 first:border-0 first:pt-0">
      <div>
        <p className="text-sm font-medium text-slate-200">{label}</p>
        {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
      </div>
      {children}
    </div>
  )
}

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>('ai')

  const [aiName, setAiName] = useState('Alex')
  const [aiTone, setAiTone] = useState('Professional')
  const [aiGoal, setAiGoal] = useState('Book Demo Call')

  const [channels, setChannels] = useState({ linkedin: true, email: true, whatsapp: false, sms: false })
  const [notifications, setNotifications] = useState({ email: true, sms: false, inApp: true, slack: false })

  const [qualCriteria, setQualCriteria] = useState({
    budgetConfirmed: true,
    decisionMaker: true,
    timeline3mo: true,
    replyPositive: true,
    mentionedPain: false,
    requestedDemo: true,
  })

  const TONES = ['Professional', 'Friendly', 'Assertive', 'Consultative']
  const GOALS = ['Book Demo Call', 'Book Discovery Call', 'Partnership Inquiry', 'Survey Response']

  const integrations = [
    { name: 'HubSpot', icon: '🟠', connected: true, desc: 'CRM sync enabled' },
    { name: 'Salesforce', icon: '☁️', connected: false, desc: 'Connect to sync leads' },
    { name: 'Slack', icon: '💬', connected: true, desc: 'Warm alert notifications' },
    { name: 'Google Calendar', icon: '📅', connected: false, desc: 'Auto-schedule meetings' },
    { name: 'Pipedrive', icon: '🟢', connected: false, desc: 'Pipeline management' },
  ]

  const teamMembers = [
    { name: 'Arjun Tewari', email: 'arjun@outreachai.io', role: 'Admin', color: 'from-violet-500 to-purple-600' },
    { name: 'Yash Kumar', email: 'yash@outreachai.io', role: 'Reviewer', color: 'from-blue-500 to-cyan-600' },
    { name: 'Jitin Singh', email: 'jitin@outreachai.io', role: 'Viewer', color: 'from-emerald-500 to-teal-600' },
  ]

  return (
    <div className="px-8 py-8 min-h-screen">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 text-sm mt-1">Configure your AI agent and platform preferences</p>
      </motion.div>

      <div className="flex gap-6">
        {/* Tab Navigation */}
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 }}
          className="w-52 flex-shrink-0 space-y-1">
          {TABS.map((t) => {
            const Icon = t.icon
            return (
              <button key={t.key} onClick={() => setTab(t.key)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left cursor-pointer',
                  tab === t.key
                    ? 'bg-slate-800 text-white border border-slate-700/60'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                )}>
                <Icon className={cn('w-4 h-4', tab === t.key ? 'text-green-400' : 'text-slate-600')} />
                {t.label}
              </button>
            )
          })}
        </motion.div>

        {/* Content */}
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="flex-1 space-y-5">

          {/* AI Persona */}
          {tab === 'ai' && (
            <>
              <Section title="AI Identity" description="Customize how your AI agent presents itself to leads">
                <SettingRow label="AI Name" description="The name your agent uses in outreach messages">
                  <input value={aiName} onChange={(e) => setAiName(e.target.value)}
                    className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-4 py-2 focus:outline-none focus:border-slate-600 transition-colors w-48" />
                </SettingRow>
                <SettingRow label="Communication Tone" description="How the AI speaks to leads">
                  <select value={aiTone} onChange={(e) => setAiTone(e.target.value)}
                    className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-4 py-2 focus:outline-none focus:border-slate-600 transition-colors w-48 cursor-pointer">
                    {TONES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </SettingRow>
                <SettingRow label="Primary Goal" description="What the AI tries to achieve in each conversation">
                  <select value={aiGoal} onChange={(e) => setAiGoal(e.target.value)}
                    className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-4 py-2 focus:outline-none focus:border-slate-600 transition-colors w-48 cursor-pointer">
                    {GOALS.map((g) => <option key={g}>{g}</option>)}
                  </select>
                </SettingRow>
              </Section>

              <Section title="AI Signature" description="How the AI signs off in email conversations">
                <textarea defaultValue={`Best regards,\nAlex from OutreachAI\n\nP.S. This outreach is powered by AI — reply to speak with a human anytime.`}
                  rows={4}
                  className="w-full bg-slate-800 border border-slate-700 text-slate-300 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-slate-600 transition-colors resize-none" />
              </Section>
            </>
          )}

          {/* Channels */}
          {tab === 'channels' && (
            <Section title="Outreach Channels" description="Connect and configure your messaging channels">
              {[
                { key: 'linkedin' as const, icon: Linkedin, label: 'LinkedIn', desc: 'OAuth connected · 312 sent this month', color: 'text-blue-400' },
                { key: 'email' as const, icon: Mail, label: 'Email (Gmail)', desc: 'SMTP connected · arjun@outreachai.io', color: 'text-slate-400' },
                { key: 'whatsapp' as const, icon: MessageCircle, label: 'WhatsApp Business', desc: 'Not connected', color: 'text-green-400' },
                { key: 'sms' as const, icon: MessageCircle, label: 'SMS', desc: 'Not connected', color: 'text-slate-400' },
              ].map(({ key, icon: Icon, label, desc, color }) => (
                <SettingRow key={key} label={label} description={desc}>
                  <div className="flex items-center gap-4">
                    <Icon className={cn('w-5 h-5', color)} />
                    <Toggle checked={channels[key]} onChange={(v) => setChannels((p) => ({ ...p, [key]: v }))} />
                    <button className={cn('text-xs font-medium px-3 py-1.5 rounded-lg border transition-all duration-150 cursor-pointer',
                      channels[key] ? 'text-slate-400 border-slate-700 hover:text-slate-200 hover:border-slate-600' : 'text-blue-400 border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20')}>
                      {channels[key] ? 'Disconnect' : 'Connect'}
                    </button>
                  </div>
                </SettingRow>
              ))}
            </Section>
          )}

          {/* Qualification */}
          {tab === 'qualification' && (
            <Section title="Lead Qualification Criteria" description="Define what makes a lead 'warm'. AI escalates leads that meet these criteria.">
              {[
                { key: 'budgetConfirmed' as const, label: 'Budget confirmed', desc: 'Lead has mentioned or confirmed available budget' },
                { key: 'decisionMaker' as const, label: 'Decision maker', desc: 'Lead holds a senior title (VP, Director, C-Suite, Founder)' },
                { key: 'timeline3mo' as const, label: 'Timeline within 3 months', desc: 'Lead has indicated a near-term implementation timeline' },
                { key: 'replyPositive' as const, label: 'Positive sentiment reply', desc: 'Lead replied with clear interest or positive language' },
                { key: 'mentionedPain' as const, label: 'Mentioned a pain point', desc: 'Lead described a problem your product solves' },
                { key: 'requestedDemo' as const, label: 'Requested demo or pricing', desc: 'Lead explicitly asked for a demo, trial, or pricing information' },
              ].map(({ key, label, desc }) => (
                <SettingRow key={key} label={label} description={desc}>
                  <Toggle checked={qualCriteria[key]} onChange={(v) => setQualCriteria((p) => ({ ...p, [key]: v }))} />
                </SettingRow>
              ))}
            </Section>
          )}

          {/* Notifications */}
          {tab === 'notifications' && (
            <Section title="Notification Preferences" description="Choose how you receive warm lead alerts and activity updates">
              {[
                { key: 'inApp' as const, label: 'In-app notifications', desc: 'Alerts in the dashboard notification center' },
                { key: 'email' as const, label: 'Email digest', desc: 'Daily summary of warm leads and campaign stats' },
                { key: 'slack' as const, label: 'Slack alerts', desc: 'Instant warm lead pings in your Slack workspace' },
                { key: 'sms' as const, label: 'SMS alerts', desc: 'Text message when a high-score lead is warmed' },
              ].map(({ key, label, desc }) => (
                <SettingRow key={key} label={label} description={desc}>
                  <Toggle checked={notifications[key]} onChange={(v) => setNotifications((p) => ({ ...p, [key]: v }))} />
                </SettingRow>
              ))}
            </Section>
          )}

          {/* Integrations */}
          {tab === 'integrations' && (
            <Section title="Integrations" description="Connect your CRM and productivity tools">
              <div className="space-y-3">
                {integrations.map((intg) => (
                  <div key={intg.name} className="flex items-center justify-between p-4 bg-slate-700/30 border border-slate-600/30 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-slate-700/60 rounded-xl flex items-center justify-center text-xl">{intg.icon}</div>
                      <div>
                        <p className="text-sm font-semibold text-white">{intg.name}</p>
                        <p className="text-xs text-slate-500">{intg.desc}</p>
                      </div>
                    </div>
                    <button className={cn('text-xs font-semibold px-4 py-2 rounded-xl border transition-all duration-150 cursor-pointer',
                      intg.connected
                        ? 'text-green-400 border-green-500/20 bg-green-500/10 hover:bg-green-500/15'
                        : 'text-slate-300 border-slate-600 bg-slate-700/50 hover:text-white hover:border-slate-500')}>
                      {intg.connected ? (
                        <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5" /> Connected</span>
                      ) : 'Connect'}
                    </button>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Team */}
          {tab === 'team' && (
            <Section title="Team Members" description="Manage who has access to the platform">
              <div className="space-y-3">
                {teamMembers.map((member) => (
                  <div key={member.email} className="flex items-center justify-between p-4 bg-slate-700/30 border border-slate-600/30 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className={cn('w-9 h-9 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs font-bold', member.color)}>
                        {member.name.split(' ').map((w) => w[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{member.name}</p>
                        <p className="text-xs text-slate-500">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium text-slate-400 bg-slate-700/50 border border-slate-600/30 px-3 py-1 rounded-lg">
                        {member.role}
                      </span>
                    </div>
                  </div>
                ))}
                <button className="w-full flex items-center justify-center gap-2 text-sm font-medium text-slate-400 hover:text-white border border-dashed border-slate-700 hover:border-slate-600 rounded-xl py-3 transition-all duration-200 cursor-pointer">
                  + Invite Team Member
                </button>
              </div>
            </Section>
          )}

          {/* Billing */}
          {tab === 'billing' && (
            <>
              <Section title="Current Plan" description="OutreachAI Pro">
                <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xl font-bold text-white">Pro Plan</p>
                      <p className="text-sm text-slate-400 mt-1">500 leads/month · 3 team seats · All channels</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-400">₹12,000</p>
                      <p className="text-xs text-slate-500">/month</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-green-500/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-slate-400">Leads used this month</span>
                      <span className="text-xs font-semibold text-slate-300">312 / 500</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full" style={{ width: '62.4%' }} />
                    </div>
                  </div>
                </div>
                <button className="text-sm font-semibold text-white bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 px-5 py-2.5 rounded-xl transition-all duration-200 shadow-lg shadow-green-900/30 cursor-pointer">
                  Upgrade to Business (2,000 leads)
                </button>
              </Section>
            </>
          )}

          {/* Save button (for forms) */}
          {['ai', 'channels', 'qualification', 'notifications'].includes(tab) && (
            <div className="flex justify-end">
              <button className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all duration-200 shadow-lg shadow-green-900/30 cursor-pointer">
                <Check className="w-4 h-4" /> Save Changes
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

function Bell({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  )
}
