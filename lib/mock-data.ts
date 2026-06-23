export type LeadStatus = 'cold' | 'contacted' | 'responding' | 'interested' | 'warm' | 'delivered'
export type Source = 'LinkedIn' | 'Email' | 'WhatsApp'
export type Sentiment = 'positive' | 'neutral' | 'negative'

export interface Lead {
  id: string
  name: string
  company: string
  title: string
  email: string
  phone: string
  linkedin: string
  industry: string
  companySize: string
  website: string
  status: LeadStatus
  source: Source
  campaign: string
  warmScore: number
  sentiment: Sentiment
  lastContact: string
  lastMessage: string
  aiNotes: string
  tags: string[]
  color: string
}

export interface Message {
  id: string
  role: 'ai' | 'lead'
  content: string
  timestamp: string
}

export interface Conversation {
  id: string
  leadId: string
  leadName: string
  company: string
  title: string
  status: 'active' | 'waiting' | 'warm' | 'needs_review'
  lastMessage: string
  lastTime: string
  unread: boolean
  messages: Message[]
  sentiment: Sentiment
  color: string
}

export interface Campaign {
  id: string
  name: string
  channels: string[]
  leadsTargeted: number
  contacted: number
  replies: number
  warmGenerated: number
  status: 'active' | 'paused' | 'completed' | 'draft'
  startDate: string
  goal: string
  tone: string
  dailyData: number[]
}

export interface WarmAlert {
  id: string
  leadName: string
  company: string
  title: string
  warmScore: number
  summary: string
  excerpts: string[]
  nextStep: string
  timestamp: string
  status: 'new' | 'accepted' | 'scheduled' | 'closed'
  color: string
  source: string
}

export interface ActivityItem {
  id: string
  type: 'conversation_started' | 'lead_warmed' | 'campaign_milestone' | 'reply_received' | 'lead_delivered'
  message: string
  time: string
  color: string
}

// ─── Leads ────────────────────────────────────────────────────────────────────

export const leads: Lead[] = [
  {
    id: 'l1', name: 'Priya Sharma', company: 'FinEdge Technologies', title: 'VP of Engineering',
    email: 'priya@finedge.io', phone: '+91 98765 43210', linkedin: 'linkedin.com/in/priyasharma',
    industry: 'Fintech', companySize: '51–200', website: 'finedge.io',
    status: 'warm', source: 'LinkedIn', campaign: 'B2B SaaS Outreach Q4',
    warmScore: 87, sentiment: 'positive', lastContact: '2 hours ago',
    lastMessage: "Yes, I'd love to schedule a demo. When are you available this week?",
    aiNotes: 'Expressed strong interest in enterprise plan. Mentioned Q1 budget allocation. Decision-maker with signing authority.',
    tags: ['Decision Maker', 'Budget Confirmed', 'Hot Lead'],
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 'l2', name: 'Rahul Mehta', company: 'CloudStack India', title: 'CTO',
    email: 'rahul@cloudstack.in', phone: '+91 87654 32109', linkedin: 'linkedin.com/in/rahulmehta',
    industry: 'SaaS', companySize: '201–500', website: 'cloudstack.in',
    status: 'interested', source: 'Email', campaign: 'Enterprise Decision Makers',
    warmScore: 72, sentiment: 'positive', lastContact: '5 hours ago',
    lastMessage: 'Can you share the pricing for the 500-seat plan? We have a Q2 deployment in mind.',
    aiNotes: 'High-intent signal. Asked about pricing and timeline. Follow up with a case study.',
    tags: ['CTO', 'Enterprise', 'Q2 Target'],
    color: 'from-blue-500 to-cyan-600',
  },
  {
    id: 'l3', name: 'Ananya Krishnan', company: 'EduTech Pro', title: 'Head of Growth',
    email: 'ananya@edutechpro.com', phone: '+91 76543 21098', linkedin: 'linkedin.com/in/ananyak',
    industry: 'EdTech', companySize: '11–50', website: 'edutechpro.com',
    status: 'responding', source: 'WhatsApp', campaign: 'Startup Founders Jan',
    warmScore: 55, sentiment: 'positive', lastContact: '1 day ago',
    lastMessage: "Interesting! We've been looking for exactly this. What's your onboarding process?",
    aiNotes: 'Positive engagement. Asking about onboarding — move conversation toward demo booking.',
    tags: ['Startup', 'Growth Stage', 'Warm Signal'],
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'l4', name: 'Vikram Nair', company: 'MedSync Solutions', title: 'Co-founder & CEO',
    email: 'vikram@medsync.io', phone: '+91 65432 10987', linkedin: 'linkedin.com/in/vikramnair',
    industry: 'HealthTech', companySize: '11–50', website: 'medsync.io',
    status: 'delivered', source: 'LinkedIn', campaign: 'B2B SaaS Outreach Q4',
    warmScore: 93, sentiment: 'positive', lastContact: '3 days ago',
    lastMessage: "Let's connect this Thursday. I'll bring our ops team as well.",
    aiNotes: 'Extremely high intent. Meeting scheduled with full team. Ready for close.',
    tags: ['CEO', 'Closing Stage', 'Team Buy-in'],
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 'l5', name: 'Sneha Patel', company: 'RetailMind AI', title: 'Director of Operations',
    email: 'sneha@retailmind.ai', phone: '+91 54321 09876', linkedin: 'linkedin.com/in/snehapatel',
    industry: 'Retail Tech', companySize: '201–500', website: 'retailmind.ai',
    status: 'warm', source: 'Email', campaign: 'Enterprise Decision Makers',
    warmScore: 81, sentiment: 'positive', lastContact: '6 hours ago',
    lastMessage: "Our team loves the concept. Can we get a trial access for 2 weeks?",
    aiNotes: 'Team has been briefed. Trial request indicates strong buying intent.',
    tags: ['Trial Request', 'Team Approved', 'Decision Maker'],
    color: 'from-rose-500 to-pink-600',
  },
  {
    id: 'l6', name: 'Arjun Desai', company: 'LogiFlow Systems', title: 'VP Product',
    email: 'arjun@logiflow.com', phone: '+91 43210 98765', linkedin: 'linkedin.com/in/arjundesai',
    industry: 'Logistics', companySize: '51–200', website: 'logiflow.com',
    status: 'contacted', source: 'LinkedIn', campaign: 'B2B SaaS Outreach Q4',
    warmScore: 32, sentiment: 'neutral', lastContact: '2 days ago',
    lastMessage: "Thanks for reaching out. I'll take a look at your deck.",
    aiNotes: 'Polite response but low engagement. Schedule a follow-up in 3 days.',
    tags: ['VP Product', 'Follow-up Needed'],
    color: 'from-slate-500 to-slate-600',
  },
  {
    id: 'l7', name: 'Nisha Kapoor', company: 'BrandForge Agency', title: 'Managing Partner',
    email: 'nisha@brandforge.in', phone: '+91 32109 87654', linkedin: 'linkedin.com/in/nishakapoor',
    industry: 'Marketing', companySize: '11–50', website: 'brandforge.in',
    status: 'responding', source: 'WhatsApp', campaign: 'Startup Founders Jan',
    warmScore: 61, sentiment: 'positive', lastContact: '18 hours ago',
    lastMessage: 'We manage 40+ client accounts. This could be a game-changer for us.',
    aiNotes: 'Agency with multiple accounts = high LTV potential. Push for agency plan demo.',
    tags: ['Agency', 'High LTV', 'Multi-account'],
    color: 'from-fuchsia-500 to-violet-600',
  },
  {
    id: 'l8', name: 'Karan Singh', company: 'DeepData Analytics', title: 'Head of Sales',
    email: 'karan@deepdata.io', phone: '+91 21098 76543', linkedin: 'linkedin.com/in/karansingh',
    industry: 'Analytics', companySize: '51–200', website: 'deepdata.io',
    status: 'cold', source: 'Email', campaign: 'Enterprise Decision Makers',
    warmScore: 12, sentiment: 'neutral', lastContact: '4 days ago',
    lastMessage: '',
    aiNotes: 'Not yet contacted. High-fit company based on ICP match. Initiate outreach.',
    tags: ['High ICP Fit', 'Not Contacted'],
    color: 'from-sky-500 to-blue-600',
  },
  {
    id: 'l9', name: 'Meera Joshi', company: 'GreenGrid Energy', title: 'COO',
    email: 'meera@greengrid.in', phone: '+91 10987 65432', linkedin: 'linkedin.com/in/meerajoshi',
    industry: 'CleanTech', companySize: '201–500', website: 'greengrid.in',
    status: 'cold', source: 'LinkedIn', campaign: 'B2B SaaS Outreach Q4',
    warmScore: 8, sentiment: 'neutral', lastContact: '5 days ago',
    lastMessage: '',
    aiNotes: 'In queue for first outreach. Strong title match (COO).',
    tags: ['COO', 'CleanTech', 'ICP Match'],
    color: 'from-lime-500 to-green-600',
  },
  {
    id: 'l10', name: 'Rohan Tiwari', company: 'SecureVault Cyber', title: 'Founder & CEO',
    email: 'rohan@securevault.io', phone: '+91 99887 76655', linkedin: 'linkedin.com/in/rohantiwari',
    industry: 'Cybersecurity', companySize: '11–50', website: 'securevault.io',
    status: 'interested', source: 'Email', campaign: 'Startup Founders Jan',
    warmScore: 68, sentiment: 'positive', lastContact: '8 hours ago',
    lastMessage: 'What integrations do you support? We use HubSpot and Salesforce.',
    aiNotes: 'Technical founder. Asking about integrations — good sign. Send integration docs.',
    tags: ['Founder', 'Technical', 'Integration Query'],
    color: 'from-red-500 to-rose-600',
  },
  {
    id: 'l11', name: 'Pooja Agarwal', company: 'TalentBridge HR', title: 'Chief People Officer',
    email: 'pooja@talentbridge.com', phone: '+91 88776 65544', linkedin: 'linkedin.com/in/poojaagarwal',
    industry: 'HR Tech', companySize: '51–200', website: 'talentbridge.com',
    status: 'contacted', source: 'WhatsApp', campaign: 'Startup Founders Jan',
    warmScore: 28, sentiment: 'neutral', lastContact: '3 days ago',
    lastMessage: 'Will check with my team and get back.',
    aiNotes: 'Lukewarm response. Team check suggests committee decision. Follow up in 5 days.',
    tags: ['CPO', 'Committee Decision', 'Slow Mover'],
    color: 'from-indigo-500 to-blue-600',
  },
  {
    id: 'l12', name: 'Sameer Khan', company: 'PropVista Realty', title: 'Tech Director',
    email: 'sameer@propvista.in', phone: '+91 77665 54433', linkedin: 'linkedin.com/in/sameerkhan',
    industry: 'PropTech', companySize: '201–500', website: 'propvista.in',
    status: 'cold', source: 'Email', campaign: 'Enterprise Decision Makers',
    warmScore: 5, sentiment: 'neutral', lastContact: '6 days ago',
    lastMessage: '',
    aiNotes: 'Not yet contacted. Large enterprise in PropTech.',
    tags: ['Enterprise', 'PropTech', 'Not Contacted'],
    color: 'from-cyan-500 to-teal-600',
  },
  {
    id: 'l13', name: 'Divya Menon', company: 'TravelBot Platform', title: 'Growth Lead',
    email: 'divya@travelbot.io', phone: '+91 66554 43322', linkedin: 'linkedin.com/in/divyamenon',
    industry: 'Travel Tech', companySize: '11–50', website: 'travelbot.io',
    status: 'responding', source: 'LinkedIn', campaign: 'Startup Founders Jan',
    warmScore: 58, sentiment: 'positive', lastContact: '22 hours ago',
    lastMessage: "We've tried 3 outreach tools before and nothing stuck. Show me what's different.",
    aiNotes: 'Battle-tested prospect with high expectations. Use social proof and ROI data.',
    tags: ['Growth Stage', 'Skeptical', 'High Standards'],
    color: 'from-orange-500 to-amber-600',
  },
  {
    id: 'l14', name: 'Ajay Bhatt', company: 'AutoScale SaaS', title: 'VP Sales',
    email: 'ajay@autoscale.io', phone: '+91 55443 32211', linkedin: 'linkedin.com/in/ajaybhatt',
    industry: 'SaaS', companySize: '51–200', website: 'autoscale.io',
    status: 'warm', source: 'Email', campaign: 'B2B SaaS Outreach Q4',
    warmScore: 79, sentiment: 'positive', lastContact: '4 hours ago',
    lastMessage: "Your ROI calculator blew my mind. When can we talk implementation?",
    aiNotes: 'Extremely high engagement with content. Ready for sales handoff.',
    tags: ['VP Sales', 'ROI Focused', 'Ready to Close'],
    color: 'from-yellow-500 to-amber-600',
  },
  {
    id: 'l15', name: 'Ritu Bansal', company: 'HealthSync App', title: 'Product Manager',
    email: 'ritu@healthsync.in', phone: '+91 44332 21100', linkedin: 'linkedin.com/in/ritubansal',
    industry: 'HealthTech', companySize: '11–50', website: 'healthsync.in',
    status: 'cold', source: 'WhatsApp', campaign: 'Startup Founders Jan',
    warmScore: 9, sentiment: 'neutral', lastContact: '7 days ago',
    lastMessage: '',
    aiNotes: 'Queued for outreach. PM title — good influencer even if not decision maker.',
    tags: ['Product Manager', 'Influencer', 'Queued'],
    color: 'from-pink-500 to-rose-600',
  },
]

// ─── Conversations ─────────────────────────────────────────────────────────────

export const conversations: Conversation[] = [
  {
    id: 'c1', leadId: 'l1', leadName: 'Priya Sharma', company: 'FinEdge Technologies',
    title: 'VP of Engineering', status: 'warm', sentiment: 'positive',
    lastMessage: "Yes, I'd love to schedule a demo. When are you available?",
    lastTime: '2h ago', unread: true, color: 'from-violet-500 to-purple-600',
    messages: [
      { id: 'm1', role: 'ai', content: "Hi Priya! I noticed FinEdge Technologies recently raised a Series B — congrats! I'm reaching out because we've helped 3 similar fintech platforms reduce their sales cycle by 40% using AI-driven outreach. Would a quick 15-min intro call make sense?", timestamp: '3 days ago, 10:00 AM' },
      { id: 'm2', role: 'lead', content: "Thanks! Yes, we're always looking for tools that can scale our pipeline. What exactly does your platform do?", timestamp: '3 days ago, 11:30 AM' },
      { id: 'm3', role: 'ai', content: "Great question! We automate the entire cold-to-warm lead journey — our AI holds intelligent conversations with prospects, qualifies them, and only hands off warm, sales-ready leads to your team. On average, clients see 3x more qualified meetings with 60% less manual effort. I'd love to show you a quick demo tailored to FinEdge's funnel.", timestamp: '3 days ago, 11:45 AM' },
      { id: 'm4', role: 'lead', content: "That's interesting. We have a big Q1 push coming up. What does onboarding look like?", timestamp: '2 days ago, 9:00 AM' },
      { id: 'm5', role: 'ai', content: "Onboarding takes just 2–3 days. We connect to your CRM, import your ICP, and the AI starts outreach immediately. Your team only sees leads that have been qualified. For a company of your size, we typically start with 500 leads/month and scale from there. Should I send over a proposal?", timestamp: '2 days ago, 9:20 AM' },
      { id: 'm6', role: 'lead', content: "Yes please! Also — what's the pricing? We have budget approved for Q1.", timestamp: '1 day ago, 2:00 PM' },
      { id: 'm7', role: 'ai', content: "Perfect timing! I'll send over the proposal today. Our Enterprise plan starts at ₹85,000/month for up to 2,000 leads and unlimited seats. Given your Series B, you'd likely qualify for our Growth Partner pricing. Shall I include a 14-day trial in the proposal?", timestamp: '1 day ago, 2:15 PM' },
      { id: 'm8', role: 'lead', content: "Yes, I'd love to schedule a demo. When are you available this week?", timestamp: '2 hours ago, 10:00 AM' },
    ],
  },
  {
    id: 'c2', leadId: 'l3', leadName: 'Ananya Krishnan', company: 'EduTech Pro',
    title: 'Head of Growth', status: 'active', sentiment: 'positive',
    lastMessage: "Interesting! We've been looking for exactly this. What's your onboarding process?",
    lastTime: '1d ago', unread: false, color: 'from-emerald-500 to-teal-600',
    messages: [
      { id: 'm1', role: 'ai', content: "Hey Ananya! EduTech Pro's growth numbers are impressive — 200% YoY is no joke. I wanted to share how we've helped EdTech companies like yours automate outreach to institutions and accelerate their B2B pipeline. Quick question: are you currently doing outreach to colleges and corporate L&D teams manually?", timestamp: '4 days ago, 9:00 AM' },
      { id: 'm2', role: 'lead', content: "Hi! Yes, most of it is manual right now. It's taking up way too much of my team's time.", timestamp: '4 days ago, 11:00 AM' },
      { id: 'm3', role: 'ai', content: "That's exactly the problem we solve. Our AI handles 100% of cold outreach — from personalised first contact to follow-ups and objection handling — and only escalates leads once they've shown buying intent. Your team can focus purely on closing. Interested in seeing how it works?", timestamp: '4 days ago, 11:30 AM' },
      { id: 'm4', role: 'lead', content: "Interesting! We've been looking for exactly this. What's your onboarding process?", timestamp: '1 day ago, 3:00 PM' },
    ],
  },
  {
    id: 'c3', leadId: 'l7', leadName: 'Nisha Kapoor', company: 'BrandForge Agency',
    title: 'Managing Partner', status: 'active', sentiment: 'positive',
    lastMessage: "We manage 40+ client accounts. This could be a game-changer for us.",
    lastTime: '18h ago', unread: true, color: 'from-fuchsia-500 to-violet-600',
    messages: [
      { id: 'm1', role: 'ai', content: "Hi Nisha! I see BrandForge manages outreach for several enterprise clients. We work with agencies that want to white-label AI outreach as a service — do you think your clients would benefit from AI-driven cold-to-warm lead conversion?", timestamp: '2 days ago, 10:00 AM' },
      { id: 'm2', role: 'lead', content: "We manage 40+ client accounts. This could be a game-changer for us.", timestamp: '18 hours ago, 2:00 PM' },
    ],
  },
  {
    id: 'c4', leadId: 'l10', leadName: 'Rohan Tiwari', company: 'SecureVault Cyber',
    title: 'Founder & CEO', status: 'active', sentiment: 'positive',
    lastMessage: 'What integrations do you support? We use HubSpot and Salesforce.',
    lastTime: '8h ago', unread: true, color: 'from-red-500 to-rose-600',
    messages: [
      { id: 'm1', role: 'ai', content: "Hi Rohan! Cybersecurity founders have one of the hardest sales cycles — your buyers are CISOs who get 200 cold emails a day. We specialise in breaking through that noise with AI-personalized outreach. Would love to show you our CISO outreach playbook.", timestamp: '3 days ago, 11:00 AM' },
      { id: 'm2', role: 'lead', content: "That's our exact problem. How does the AI personalise at scale?", timestamp: '2 days ago, 9:00 AM' },
      { id: 'm3', role: 'ai', content: "Great question! The AI pulls public signals — LinkedIn activity, company news, funding rounds, tech stack — and crafts a contextual opening line for each prospect. It then follows a dynamic conversation flow based on their replies. No templates, just real dialogue. Want to see a sample sequence we'd run for SecureVault?", timestamp: '2 days ago, 9:30 AM' },
      { id: 'm4', role: 'lead', content: "What integrations do you support? We use HubSpot and Salesforce.", timestamp: '8 hours ago, 1:00 PM' },
    ],
  },
  {
    id: 'c5', leadId: 'l13', leadName: 'Divya Menon', company: 'TravelBot Platform',
    title: 'Growth Lead', status: 'needs_review', sentiment: 'neutral',
    lastMessage: "We've tried 3 outreach tools before and nothing stuck. Show me what's different.",
    lastTime: '22h ago', unread: false, color: 'from-orange-500 to-amber-600',
    messages: [
      { id: 'm1', role: 'ai', content: "Hi Divya! I noticed TravelBot has been growing its enterprise partnerships — our platform has helped similar travel-tech companies book 2x more B2B meetings in 90 days. Worth a quick look?", timestamp: '3 days ago, 10:00 AM' },
      { id: 'm2', role: 'lead', content: "We've tried 3 outreach tools before and nothing stuck. Show me what's different.", timestamp: '22 hours ago, 11:00 AM' },
    ],
  },
]

// ─── Campaigns ────────────────────────────────────────────────────────────────

export const campaigns: Campaign[] = [
  {
    id: 'camp1',
    name: 'B2B SaaS Outreach Q4',
    channels: ['LinkedIn', 'Email'],
    leadsTargeted: 380,
    contacted: 312,
    replies: 89,
    warmGenerated: 23,
    status: 'active',
    startDate: 'Dec 1, 2025',
    goal: 'Book Demo Call',
    tone: 'Professional',
    dailyData: [3, 5, 4, 7, 6, 8, 5, 9, 7, 11, 8, 6, 10, 12, 9, 7, 8, 13, 10, 11, 9, 8, 12, 14, 10, 11, 13, 12, 15, 14],
  },
  {
    id: 'camp2',
    name: 'Enterprise Decision Makers',
    channels: ['LinkedIn'],
    leadsTargeted: 150,
    contacted: 98,
    replies: 21,
    warmGenerated: 8,
    status: 'paused',
    startDate: 'Nov 15, 2025',
    goal: 'Book Demo Call',
    tone: 'Professional',
    dailyData: [2, 3, 4, 3, 5, 4, 6, 5, 4, 7, 6, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  {
    id: 'camp3',
    name: 'Startup Founders Jan',
    channels: ['WhatsApp', 'Email'],
    leadsTargeted: 220,
    contacted: 187,
    replies: 64,
    warmGenerated: 18,
    status: 'active',
    startDate: 'Jan 3, 2026',
    goal: 'Book Discovery Call',
    tone: 'Friendly',
    dailyData: [5, 7, 9, 8, 11, 10, 13, 11, 9, 12, 14, 13, 11, 15, 12, 14, 16, 13, 15, 17, 14, 13, 16, 18, 15, 14, 17, 19, 16, 18],
  },
]

// ─── Warm Alerts ──────────────────────────────────────────────────────────────

export const warmAlerts: WarmAlert[] = [
  {
    id: 'wa1',
    leadName: 'Priya Sharma',
    company: 'FinEdge Technologies',
    title: 'VP of Engineering',
    warmScore: 87,
    summary: "Priya has confirmed Q1 budget, requested a proposal, and is now asking to schedule a demo. She is a decision-maker with signing authority and has shown consistent high engagement across 8 AI messages.",
    excerpts: [
      '"We have budget approved for Q1 — please send the proposal."',
      '"Yes, I\'d love to schedule a demo. When are you available this week?"',
    ],
    nextStep: 'Schedule a product demo with enterprise pricing',
    timestamp: '2 hours ago',
    status: 'new',
    color: 'from-violet-500 to-purple-600',
    source: 'LinkedIn',
  },
  {
    id: 'wa2',
    leadName: 'Sneha Patel',
    company: 'RetailMind AI',
    title: 'Director of Operations',
    warmScore: 81,
    summary: "Sneha's team has reviewed the product and is requesting a 2-week trial. The team buy-in indicates a committee-approved purchase decision. She is operationally focused and highly engaged.",
    excerpts: [
      '"Our team loves the concept. Can we get trial access for 2 weeks?"',
      '"I\'ve already shared this with our CTO — he\'s very interested."',
    ],
    nextStep: 'Set up a 14-day trial account and onboarding call',
    timestamp: '6 hours ago',
    status: 'new',
    color: 'from-rose-500 to-pink-600',
    source: 'Email',
  },
  {
    id: 'wa3',
    leadName: 'Ajay Bhatt',
    company: 'AutoScale SaaS',
    title: 'VP Sales',
    warmScore: 79,
    summary: "Ajay is asking directly about implementation timelines after engaging with ROI content. As VP Sales, he has authority and urgency — team is in active growth mode with a Q1 target.",
    excerpts: [
      '"Your ROI calculator blew my mind. When can we talk implementation?"',
      '"We\'re trying to hit 150% of target by March. This looks like the tool."',
    ],
    nextStep: 'Send implementation timeline and connect with their RevOps team',
    timestamp: '4 hours ago',
    status: 'accepted',
    color: 'from-yellow-500 to-amber-600',
    source: 'Email',
  },
  {
    id: 'wa4',
    leadName: 'Vikram Nair',
    company: 'MedSync Solutions',
    title: 'Co-founder & CEO',
    warmScore: 93,
    summary: "Vikram has scheduled a meeting and is bringing his ops team — a strong close signal. At 93% warm score, this lead has the highest engagement in the current pipeline. Meeting is confirmed for Thursday.",
    excerpts: [
      '"Let\'s connect this Thursday. I\'ll bring our ops team as well."',
      '"We\'ve been looking for this for 6 months. Very excited about the timeline."',
    ],
    nextStep: 'Prepare enterprise proposal with MedSync-specific ROI projections',
    timestamp: '3 days ago',
    status: 'scheduled',
    color: 'from-amber-500 to-orange-600',
    source: 'LinkedIn',
  },
]

// ─── Activity Feed ─────────────────────────────────────────────────────────────

export const activityFeed: ActivityItem[] = [
  { id: 'a1', type: 'lead_warmed', message: 'Priya Sharma (FinEdge) marked as warm by AI', time: '2 min ago', color: 'bg-green-500' },
  { id: 'a2', type: 'reply_received', message: 'Rohan Tiwari replied to campaign "Startup Founders Jan"', time: '8 min ago', color: 'bg-blue-500' },
  { id: 'a3', type: 'conversation_started', message: 'AI started conversation with 5 new leads', time: '15 min ago', color: 'bg-violet-500' },
  { id: 'a4', type: 'lead_warmed', message: 'Ajay Bhatt (AutoScale) reached warm threshold', time: '22 min ago', color: 'bg-green-500' },
  { id: 'a5', type: 'campaign_milestone', message: 'Campaign "B2B SaaS Q4" hit 300 contacts milestone', time: '1 hour ago', color: 'bg-amber-500' },
  { id: 'a6', type: 'reply_received', message: 'Divya Menon replied — assigned for human review', time: '1 hour ago', color: 'bg-orange-500' },
  { id: 'a7', type: 'lead_delivered', message: 'Vikram Nair delivered to your inbox — meeting scheduled', time: '3 hours ago', color: 'bg-emerald-500' },
  { id: 'a8', type: 'reply_received', message: 'Ananya Krishnan asked about onboarding — AI responding', time: '5 hours ago', color: 'bg-blue-500' },
  { id: 'a9', type: 'conversation_started', message: 'New campaign "Startup Founders Jan" started — 220 leads queued', time: '6 hours ago', color: 'bg-violet-500' },
  { id: 'a10', type: 'lead_warmed', message: 'Sneha Patel (RetailMind) requested trial — marked warm', time: '6 hours ago', color: 'bg-green-500' },
  { id: 'a11', type: 'campaign_milestone', message: 'Enterprise Decision Makers paused — 21 replies recorded', time: '8 hours ago', color: 'bg-amber-500' },
  { id: 'a12', type: 'reply_received', message: 'Nisha Kapoor (BrandForge) responded with agency context', time: '18 hours ago', color: 'bg-blue-500' },
]

// ─── Funnel Data ─────────────────────────────────────────────────────────────

export const funnelData = [
  { stage: 'Cold', count: 847, color: '#64748b' },
  { stage: 'Contacted', count: 597, color: '#3b82f6' },
  { stage: 'Responding', count: 214, color: '#8b5cf6' },
  { stage: 'Interested', count: 98, color: '#f59e0b' },
  { stage: 'Warm', count: 49, color: '#22c55e' },
  { stage: 'Delivered', count: 31, color: '#10b981' },
]

// ─── Daily Analytics Data ────────────────────────────────────────────────────

export const dailyAnalytics = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 4, i + 1)
  const label = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return {
    date: label,
    warmed: Math.floor(Math.random() * 8 + 3),
    contacted: Math.floor(Math.random() * 25 + 15),
    replies: Math.floor(Math.random() * 12 + 5),
  }
})

export const channelData = [
  { channel: 'LinkedIn', contacted: 312, replies: 89, warm: 23, color: '#3b82f6' },
  { channel: 'Email', contacted: 187, replies: 54, warm: 17, color: '#8b5cf6' },
  { channel: 'WhatsApp', contacted: 98, replies: 41, warm: 9, color: '#22c55e' },
]

export const heatmapData = [
  { day: 'Mon', h9: 2, h10: 5, h11: 8, h12: 4, h13: 3, h14: 7, h15: 9, h16: 6, h17: 4 },
  { day: 'Tue', h9: 3, h10: 7, h11: 11, h12: 6, h13: 4, h14: 9, h15: 12, h16: 8, h17: 5 },
  { day: 'Wed', h9: 1, h10: 4, h11: 9, h12: 7, h13: 3, h14: 8, h15: 10, h16: 7, h17: 3 },
  { day: 'Thu', h9: 4, h10: 8, h11: 13, h12: 9, h13: 5, h14: 11, h15: 14, h16: 10, h17: 6 },
  { day: 'Fri', h9: 2, h10: 6, h11: 10, h12: 8, h13: 4, h14: 7, h15: 9, h16: 5, h17: 2 },
  { day: 'Sat', h9: 1, h10: 2, h11: 3, h12: 2, h13: 1, h14: 2, h15: 3, h17: 1, h16: 1 },
  { day: 'Sun', h9: 0, h10: 1, h11: 2, h12: 1, h13: 0, h14: 1, h15: 2, h16: 1, h17: 0 },
]
