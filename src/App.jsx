import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'
import { supabase, hasSupabaseConfig } from './lib/supabaseClient.js'

const seedJobRequests = [
  {
    id: 'req-1',
    title: 'Weekly lawn rescue',
    requester: 'Avery · Willow Glen',
    description:
      '800 sq ft front lawn needs mow + edge before Saturday open house. Bring your own battery gear (we have outdoor plug).',
    budget: '$75 - $95 / visit',
    timeframe: 'Tomorrow · 7:00-10:00 AM arrival',
    location: 'San Jose, CA',
    tags: ['Lawn care', 'Recurring', 'Eco-friendly'],
    highlights: [
      'Tip bonus for walkway cleanup',
      'Gate + bin codes unlock after match',
      'HOA is cool with early start before 9am',
    ],
    bids: [
      {
        id: 'bid-1',
        name: 'BrightSide Yards',
        amount: '$82',
        eta: '7:30 AM arrival',
        rating: 4.9,
        reviews: 87,
        badges: ['Top bid', 'Insured'],
      },
      {
        id: 'bid-2',
        name: 'SwiftCut Crew',
        amount: '$90',
        eta: 'Equipment on-site',
        rating: 4.8,
        reviews: 52,
        badges: ['Recurring ready'],
      },
      {
        id: 'bid-3',
        name: "Toro's Yard Lab",
        amount: '$88',
        eta: 'Flexible arrival',
        rating: 5,
        reviews: 31,
        badges: ['Combo trim', 'Pet-safe'],
      },
    ],
    stats: [
      { label: 'Watchers', value: '12' },
      { label: 'Shortlisted', value: '5' },
      { label: 'Live bids', value: '3' },
    ],
  },
  {
    id: 'req-2',
    title: 'Backyard string lights install',
    requester: 'Noah · Temescal',
    description:
      'Need 48 ft of bistro lights hung over a redwood deck. Poles + hardware ready, just need a careful ladder human.',
    budget: '$350 labor + materials reimbursed',
    timeframe: 'Saturday sunset setup',
    location: 'Oakland, CA',
    tags: ['Handyman', 'Lighting', 'One-time'],
    highlights: [
      'Stud finder + drill available on-site',
      'Will approve material receipts instantly',
      'Need tidy cable management for reels',
    ],
    bids: [
      {
        id: 'bid-4',
        name: 'Anchor & Beam',
        amount: '$360',
        eta: 'Arrive 3:45 PM',
        rating: 4.9,
        reviews: 111,
        badges: ['Lighting wiz'],
      },
      {
        id: 'bid-5',
        name: 'Glowline Pros',
        amount: '$385',
        eta: 'Crew of two',
        rating: 5,
        reviews: 64,
        badges: ['2-year warranty'],
      },
    ],
    stats: [
      { label: 'Watchers', value: '18' },
      { label: 'Shortlisted', value: '9' },
      { label: 'Live bids', value: '2' },
    ],
  },
  {
    id: 'req-3',
    title: 'Sunday pop-up brunch prep',
    requester: 'Lena · Mission District',
    description:
      'Need a culinary pro to prep mise en place + plating for a 35-person brunch pop-up. Commercial kitchen reserved.',
    budget: '$420 flat + tips',
    timeframe: 'Sunday · 6 AM call time',
    location: 'San Francisco, CA',
    tags: ['Chef', 'Event', 'Rush job'],
    highlights: [
      'Menu + prep list ready to share',
      'Need someone comfortable delegating food runners',
      'Health permit + ServSafe badge preferred',
    ],
    bids: [
      {
        id: 'bid-6',
        name: 'Brunch Cartel',
        amount: '$450',
        eta: 'Culinary duo',
        rating: 4.95,
        reviews: 203,
        badges: ['Event specialist'],
      },
      {
        id: 'bid-7',
        name: 'Garde Manger Lab',
        amount: '$430',
        eta: 'Prep done night before',
        rating: 4.7,
        reviews: 47,
        badges: ['ServSafe'],
      },
    ],
    stats: [
      { label: 'Watchers', value: '24' },
      { label: 'Shortlisted', value: '11' },
      { label: 'Live bids', value: '2' },
    ],
  },
  {
    id: 'req-4',
    title: 'Nursery mural + accent wall',
    requester: 'Priya · Fremont',
    description:
      'Looking for a painter/artist to create a soft botanical mural + apply limewash on an accent wall before baby arrives.',
    budget: '$820 - $950',
    timeframe: 'Anytime this week',
    location: 'Fremont, CA',
    tags: ['Painting', 'Decor', 'Family home'],
    highlights: [
      'Low-odor paint only',
      'Pinterest board ready for inspo',
      'Room cleared + drop cloths provided',
    ],
    bids: [
      {
        id: 'bid-8',
        name: 'Bloomwall Studio',
        amount: '$900',
        eta: 'Two visits',
        rating: 5,
        reviews: 71,
        badges: ['Kid-safe'],
      },
    ],
    stats: [
      { label: 'Watchers', value: '15' },
      { label: 'Shortlisted', value: '6' },
      { label: 'Live bids', value: '1' },
    ],
  },
]

const seedServicePros = [
  {
    id: 'pro-1',
    title: 'Sunset Electric Co.',
    owner: 'Marisol Vega',
    description:
      'EV charger installs, mood lighting, service-panel cleanups. Text-first updates with before/after photos.',
    rating: 4.9,
    reviews: 143,
    specialties: ['EV chargers', 'Panel upgrades', 'Lighting'],
    badges: ['Permit ready', 'EV rebate paperwork', 'Boot covers'],
    boosts: [
      'Same-day permit runner available',
      'Carry $2M liability + workers comp',
      'Will test every outlet before leaving',
    ],
    availability: '2 Friday openings',
    minBid: 'From $120 / hour',
    lastWin: 'Kitchen lighting upgrade · 22m ago',
    travel: '15 mi radius',
    vibe: 'Detail obsessed, prefers text',
    wins: 48,
    stats: [
      { label: 'Win rate', value: '72%' },
      { label: 'Avg response', value: '12m' },
      { label: 'Avg bid', value: '$540' },
    ],
    recentWins: [
      {
        id: 'win-1',
        job: 'Townhome EV charger',
        payout: '$780',
        rating: '5.0★',
        time: '1h ago',
      },
      {
        id: 'win-2',
        job: 'Patio mood lights',
        payout: '$520',
        rating: '4.9★',
        time: '3h ago',
      },
    ],
    profileImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=350&q=80',
    coverImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    abilities: [
      'EV charger paperwork concierge',
      'Arc-fault troubleshooting lab',
      'Drone roof inspections',
    ],
    workSamples: [
      {
        id: 'sample-ev',
        title: 'Dual EV wallbox',
        description: 'Sub-panel reroute + load balancing',
        scope: 'Cupertino · $4.8k',
        image:
          'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'sample-lights',
        title: 'Mood lighting retrofit',
        description: 'Smart scenes + hidden raceways',
        scope: 'Menlo Park · $7.1k',
        image:
          'https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=600&q=80',
      },
    ],
    workflowTools: [
      'Jobs&bids reminder engine auto-texts clients 24h ahead',
      'Material pairing recaps pushed to field tablets',
      'Photo punch list exports',
    ],
    productivityUpgrades: [
      { label: 'CRM sync', detail: 'HubSpot + Notion updates' },
      { label: 'Procurement bot', detail: 'Tracks conduit + breaker stock' },
      { label: 'Crew briefing', detail: 'Pre-shift Loom videos' },
    ],
  },
  {
    id: 'pro-2',
    title: 'GreenGrit Cleanup Crew',
    owner: 'Kai Romero',
    description:
      'Post-construction + move-out cleanup team. We bring HEPA vacs, plant-based degreasers, and playlist-friendly vibes.',
    rating: 4.85,
    reviews: 211,
    specialties: ['Deep clean', 'Short-term rental reset', 'Haul-away'],
    badges: ['Same-day rush', '3-person crew', 'Photo receipts'],
    boosts: [
      'Inventory tracking sheet included',
      'Will launder linens + steam sofa',
      'Haul-away up to 1/4 truck included',
    ],
    availability: 'Open Saturday afternoon',
    minBid: 'Packages from $260',
    lastWin: 'Victorian move-out · 45m ago',
    travel: 'Entire Bay core',
    vibe: 'Communicates via voice notes',
    wins: 63,
    stats: [
      { label: 'Win rate', value: '68%' },
      { label: 'Avg response', value: '9m' },
      { label: 'Avg bid', value: '$480' },
    ],
    recentWins: [
      {
        id: 'win-3',
        job: '4bd remodel dust-out',
        payout: '$1.1k',
        rating: '5.0★',
        time: 'Today',
      },
      {
        id: 'win-4',
        job: 'Duplex turnover',
        payout: '$610',
        rating: '4.8★',
        time: 'Yesterday',
      },
    ],
    profileImage: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=350&q=80',
    coverImage: 'https://images.unsplash.com/photo-1455778977538-0421dfbfbf38?auto=format&fit=crop&w=1200&q=80',
    abilities: [
      'HEPA-certified containment',
      'Short-term rental turnovers',
      'Eco detergent lab',
    ],
    workSamples: [
      {
        id: 'sample-clean-1',
        title: 'Victorian move-out reset',
        description: 'Lathe/dust abatement + polish',
        scope: 'Oakland · $3.2k',
        image:
          'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'sample-clean-2',
        title: 'Rental flip kit',
        description: '4-hour strike team + laundry',
        scope: 'Berkeley · $1.1k',
        image:
          'https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?auto=format&fit=crop&w=600&q=80',
      },
    ],
    workflowTools: [
      'Inventory tracker with QR restock',
      'Crew scoring board auto-shares feedback',
      'Damage escalation hotline',
    ],
    productivityUpgrades: [
      { label: 'Ops timeline', detail: 'Client-shared Kanban view' },
      { label: 'Supply locker', detail: 'RFID-tracked caddies' },
      { label: 'Crew health check', detail: 'Air quality logs' },
    ],
  },
  {
    id: 'pro-3',
    title: 'Baja Builds & Repair',
    owner: 'Jay Sandoval',
    description:
      'Licensed handyman tackling decks, drywall fixes, tile punch lists, and smart-lock installs.',
    rating: 4.92,
    reviews: 189,
    specialties: ['Carpentry', 'Smart home', 'Tile + grout'],
    badges: ['Licensed + bonded', 'On-time streak', 'Milestone photos'],
    boosts: [
      'Owns trailer workshop stocked w/ cedar + fasteners',
      'Up to 3 small fixes bundled per visit',
      'Offers weekend twilight slots',
    ],
    availability: 'Next opening · Tuesday 8 AM',
    minBid: 'Half-day from $420',
    lastWin: 'Deck stair rebuild · 1d ago',
    travel: '20 mi radius',
    vibe: 'Brings coffee + playlists',
    wins: 71,
    stats: [
      { label: 'Win rate', value: '77%' },
      { label: 'Avg response', value: '15m' },
      { label: 'Avg bid', value: '$640' },
    ],
    recentWins: [
      {
        id: 'win-5',
        job: 'Smart lock rollout',
        payout: '$420',
        rating: '5.0★',
        time: '3h ago',
      },
      {
        id: 'win-6',
        job: 'Deck railing swap',
        payout: '$910',
        rating: '4.9★',
        time: 'Yesterday',
      },
    ],
    profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=350&q=80',
    coverImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    abilities: [
      'Custom millwork trailer',
      'Tile leveling lasers',
      'Smart lock provisioning',
    ],
    workSamples: [
      {
        id: 'sample-build-1',
        title: 'Cedar deck refresh',
        description: 'Hidden fasteners + low-voltage lights',
        scope: 'San Mateo · $12k',
        image:
          'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80',
      },
    ],
    workflowTools: [
      'Live site cams embedded in dashboard',
      'Same-day change order approvals',
      '3D scan viewer for punch lists',
    ],
    productivityUpgrades: [
      { label: 'Material tracker', detail: 'Auto notifies when stock < 3' },
      { label: 'Client portal', detail: 'Approvals + payouts in one view' },
      { label: 'Crew routing', detail: 'Traffic-aware dispatch' },
    ],
  },
]

const buildId = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 9)}`

const toArray = (value, fallback = []) => {
  if (!value && value !== 0) return [...fallback]
  if (Array.isArray(value)) return value
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (!trimmed) return [...fallback]
    try {
      const parsed = JSON.parse(trimmed)
      if (Array.isArray(parsed)) return parsed
    } catch {
      return trimmed
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
    }
  }
  if (typeof value === 'object' && value !== null) return [value]
  return [...fallback]
}

const toObjectArray = (value, fallback = []) =>
  toArray(value, fallback)
    .map((item, index) =>
      typeof item === 'object' && item !== null
        ? item
        : { label: String(item ?? `Item ${index + 1}`), value: '' },
    )
    .filter((entry) => entry.label || entry.value)

const toWorkSamples = (value) =>
  toArray(value)
    .map((sample, index) => ({
      id: sample?.id ?? buildId(`sample-${index}`),
      title: sample?.title ?? `Project ${index + 1}`,
      description: sample?.description ?? 'Scope coming soon.',
      scope: sample?.scope ?? sample?.location ?? '',
      image: sample?.image ?? sample?.photo ?? '',
    }))
    .filter((sample) => sample.title || sample.description || sample.image)

const toUpgradeList = (value, fallback = []) =>
  toArray(value, fallback).map((entry, index) =>
    typeof entry === 'object' && entry !== null
      ? entry
      : { label: String(entry ?? `Upgrade ${index + 1}`), detail: '' },
  )

const normalizeRequestRow = (row = {}) => {
  const bids = toArray(row.bids).map((bid, index) => ({
    ...bid,
    id: bid?.id ?? buildId(`bid-${index}`),
    badges: toArray(bid?.badges),
  }))

  return {
    id: row.id ?? row.slug ?? buildId('req'),
    title: row.title ?? 'Untitled request',
    requester: row.requester ?? row.created_by ?? 'Neighbor',
    description: row.description ?? 'Awaiting description...',
    budget: row.budget ?? row.budget_hint ?? 'Budget TBD',
    timeframe: row.timeframe ?? row.schedule_window ?? 'Flexible',
    location: row.location ?? 'Remote',
    tags: toArray(row.tags, ['General']),
    highlights: toArray(row.highlights),
    bids,
    stats: toObjectArray(row.stats, [
      { label: 'Watchers', value: row.watchers ?? '0' },
      { label: 'Shortlisted', value: row.shortlisted ?? '0' },
    ]),
  }
}

const normalizeProRow = (row = {}) => {
  const recentWins = toArray(row.recentWins ?? row.recent_wins).map((win, index) => ({
    ...win,
    id: win?.id ?? buildId(`win-${index}`),
  }))

  return {
    id: row.id ?? buildId('pro'),
    title: row.title ?? row.business_name ?? 'Service Pro',
    owner: row.owner ?? row.point_of_contact ?? 'Owner name',
    description: row.description ?? 'Service summary coming soon.',
    rating: row.rating ?? 5,
    reviews: row.reviews ?? 0,
    specialties: toArray(row.specialties, ['Generalist']),
    badges: toArray(row.badges),
    boosts: toArray(row.boosts),
    availability: row.availability ?? 'DM for openings',
    minBid: row.minBid ?? row.min_bid ?? 'Custom quote',
    lastWin: row.lastWin ?? row.last_win ?? 'Win a new job today',
    travel: row.travel ?? 'Local',
    vibe: row.vibe ?? 'Prefers chat',
    wins: row.wins ?? 0,
    stats: toObjectArray(row.stats, [
      { label: 'Win rate', value: row.win_rate ?? '—' },
      { label: 'Avg bid', value: row.avg_bid ?? '—' },
    ]),
    recentWins,
    profileImage: row.profileImage ?? row.profile_image ?? '',
    coverImage: row.coverImage ?? row.cover_image ?? '',
    abilities: toArray(row.abilities),
    workSamples: toWorkSamples(row.workSamples ?? row.work_samples),
    workflowTools: toArray(row.workflowTools ?? row.workflow_tools),
    productivityUpgrades: toUpgradeList(
      row.productivityUpgrades ?? row.productivity_upgrades,
      row.productivityUpgrades ?? [
        { label: 'Client hub', detail: 'Shared dashboard with approvals' },
        { label: 'Crew sync', detail: 'Automated check-ins + recaps' },
      ],
    ),
  }
}

const deckConfig = {
  requests: {
    tabLabel: 'Hire a pro',
    tabDescription: 'Swipe open homeowner jobs',
    kicker: 'Job Request',
    subtitle:
      'Neighbors are launching jobs and expect a fast response. Swipe right to send a bid + start a chat.',
  },
  pros: {
    tabLabel: 'Find crews',
    tabDescription: 'Recruit rated pros',
    kicker: 'Service Pro',
    subtitle:
      'Tap into power users with receipts, ratings, and win streaks. Swipe right to invite them to your job.',
  },
}

const swipeLabels = {
  left: 'Skipped',
  up: 'Saved for later',
  right: 'Match sent',
}

const actionButtons = [
  { id: 'left', label: 'Skip', detail: 'Not a fit', emoji: '✋' },
  { id: 'up', label: 'Shortlist', detail: 'Circle back later', emoji: '📌' },
  { id: 'right', label: 'Match', detail: 'Open a chat', emoji: '⚡️' },
]

const platformTools = [
  {
    id: 'reminders',
    status: 'Live',
    title: 'Reminder Engine',
    tagline: 'SMS + push nudges',
    description: 'Auto text homeowners 24h before arrival with read receipts + escalation rules.',
  },
  {
    id: 'sourcing',
    status: 'Beta',
    title: 'Source Concierge',
    tagline: 'Curated material carts',
    description:
      'Share interactive product/source lists powered by your preferred suppliers + availability data.',
  },
  {
    id: 'invoicing',
    status: 'Live',
    title: 'Instant Invoices',
    tagline: 'ACH + card + tipping',
    description:
      'Generate invoices from bids, auto-send reminders, and deposit payouts next-day with W-9 tracking.',
  },
  {
    id: 'docs',
    status: 'New',
    title: 'Ops Desk',
    tagline: 'Docs, checklists, timelines',
    description:
      'Store permits, annotated photo logs, and crew briefings in one workspace synced to every job.',
  },
]

const sampleThreads = [
  {
    id: 'thread-avery',
    name: 'Avery · Willow Glen',
    job: 'Weekly lawn rescue',
    deck: 'requests',
    lastActive: '2m ago',
    status: 'Awaiting ETA confirm',
    messages: [
      { id: buildId('msg'), from: 'client', text: 'Hey! Can you still make 7:15 tomorrow?', timestamp: '7:58 PM' },
      { id: buildId('msg'), from: 'pro', text: 'Yep, crew will roll up 7:10. Any gate codes changed?', timestamp: '7:59 PM' },
      { id: buildId('msg'), from: 'client', text: 'Same keypad. I’ll leave tip in the app.', timestamp: '8:00 PM' },
    ],
  },
  {
    id: 'thread-noah',
    name: 'Noah · Temescal',
    job: 'Backyard string lights',
    deck: 'requests',
    lastActive: '1h ago',
    status: 'Proposal sent',
    messages: [
      { id: buildId('msg'), from: 'pro', text: 'Uploading a sketch now 👇', timestamp: '6:30 PM' },
    ],
  },
]

function App() {
  const [activeDeck, setActiveDeck] = useState('requests')
  const [requestDeck, setRequestDeck] = useState(seedJobRequests)
  const [prosDeck, setProsDeck] = useState(seedServicePros)
  const [cardIndices, setCardIndices] = useState({ requests: 0, pros: 0 })
  const [swipeDirection, setSwipeDirection] = useState(null)
  const [streak, setStreak] = useState(0)
  const [matchesSent, setMatchesSent] = useState(0)
  const [savedCount, setSavedCount] = useState(0)
  const [recentMatches, setRecentMatches] = useState([])
  const [syncing, setSyncing] = useState(false)
  const [syncError, setSyncError] = useState(null)
  const [activityStatus, setActivityStatus] = useState('idle')
  const [activityError, setActivityError] = useState(null)
  const [session, setSession] = useState(null)
  const [authView, setAuthView] = useState('signIn')
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState(null)
  const [authSuccess, setAuthSuccess] = useState(null)
  const [authCredentials, setAuthCredentials] = useState({
    email: '',
    password: '',
    business: '',
  })
  const [personaChoice, setPersonaChoice] = useState('pro')
  const [userPersona, setUserPersona] = useState(null)
  const [proProfile, setProProfile] = useState(null)
  const [profileLoading, setProfileLoading] = useState(false)
  const [profileError, setProfileError] = useState(null)
  const [profileOnboarding, setProfileOnboarding] = useState(false)
  const [messageThreads, setMessageThreads] = useState(sampleThreads)
  const [selectedThreadId, setSelectedThreadId] = useState(sampleThreads[0]?.id ?? null)
  const [messageInput, setMessageInput] = useState('')
  const [betaOptIns, setBetaOptIns] = useState({})
  const [mobileView, setMobileView] = useState('swipe')
  const [isMobile, setIsMobile] = useState(false)

  const cards = activeDeck === 'requests' ? requestDeck : prosDeck
  const deckLength = cards.length || 1
  const isRequestDeck = activeDeck === 'requests'
  const activeIndex = cardIndices[activeDeck] % deckLength
  const activeCard = cards[activeIndex] ?? cards[0]
  const nextCard = cards[(activeIndex + 1) % deckLength] ?? cards[0]
  const deckInfo = deckConfig[activeDeck]
  const queueProgress = ((activeIndex + 1) / deckLength) * 100

  const deckHint = isRequestDeck
    ? 'Swipe right to lock in a bid. Your rating, badges, and ETA are what homeowners see first.'
    : 'Swipe right to invite this pro. Share a job link and they can bid back instantly.'

  const cardTags = isRequestDeck ? activeCard?.tags ?? [] : activeCard?.specialties ?? []
  const highlightList = isRequestDeck ? activeCard?.highlights ?? [] : activeCard?.boosts ?? []
  const statsEntries = Array.isArray(activeCard?.stats) ? activeCard.stats : []
  const bidEntries = isRequestDeck
    ? Array.isArray(activeCard?.bids) ? activeCard.bids : []
    : Array.isArray(activeCard?.recentWins) ? activeCard.recentWins : []
  const nextCardTags = isRequestDeck ? nextCard?.tags ?? [] : nextCard?.specialties ?? []
  const workSamples = !isRequestDeck ? activeCard?.workSamples ?? [] : []
  const abilities = !isRequestDeck ? activeCard?.abilities ?? [] : []
  const workflowTools = !isRequestDeck ? activeCard?.workflowTools ?? [] : []
  const productivityUpgrades = !isRequestDeck ? activeCard?.productivityUpgrades ?? [] : []
  const [sessionId] = useState(() => {
    const fallback = buildId('session')
    if (typeof window === 'undefined') return fallback
    try {
      const stored = window.localStorage.getItem('jobs_and_bids_session')
      if (stored) return stored
      const generated = window.crypto?.randomUUID?.() ?? fallback
      window.localStorage.setItem('jobs_and_bids_session', generated)
      return generated
    } catch {
      return fallback
    }
  })

  useEffect(() => {
    if (!supabase) return
    let ignore = false

    const syncDecks = async () => {
      setSyncing(true)
      setSyncError(null)

      try {
        const [{ data: requestRows, error: requestError }, { data: proRows, error: proError }] =
          await Promise.all([
            supabase.from('job_requests').select('*'),
            supabase.from('service_pros').select('*'),
          ])

        if (requestError || proError) {
          throw requestError ?? proError
        }

        if (!ignore) {
          if (Array.isArray(requestRows) && requestRows.length) {
            setRequestDeck(requestRows.map((row) => normalizeRequestRow(row)))
          }
          if (Array.isArray(proRows) && proRows.length) {
            setProsDeck(proRows.map((row) => normalizeProRow(row)))
          }
        }
      } catch (error) {
        if (!ignore) {
          setSyncError(error?.message ?? 'Failed to sync Supabase data')
        }
      } finally {
        if (!ignore) {
          setSyncing(false)
        }
      }
    }

    syncDecks()

    return () => {
      ignore = true
    }
  }, [supabase])

  useEffect(() => {
    if (!supabase) return
    let active = true

    const loadSession = async () => {
      const { data } = await supabase.auth.getSession()
      if (active) {
        setSession(data.session)
        setUserPersona(data.session?.user?.user_metadata?.persona ?? null)
        if (!data.session) {
          setProProfile(null)
          setProfileOnboarding(false)
        }
      }
    }

    loadSession()

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
      setUserPersona(newSession?.user?.user_metadata?.persona ?? null)
      if (!newSession) {
        setAuthCredentials((creds) => ({ ...creds, password: '' }))
        setProProfile(null)
        setProfileOnboarding(false)
      }
    })

    return () => {
      active = false
      listener?.subscription?.unsubscribe?.()
    }
  }, [supabase])

  useEffect(() => {
    if (!supabase) return
    let ignore = false

    const loadActivity = async () => {
      try {
        const { data, error } = await supabase
          .from('swipe_events')
          .select(
            'id, action, deck, card_title, card_requester, card_owner, card_rating, card_summary, created_at',
          )
          .order('created_at', { ascending: false })
          .limit(60)

        if (error) throw error

        if (!ignore && Array.isArray(data)) {
          const matches = data.filter((event) => event.action === 'right')
          const saved = data.filter((event) => event.action === 'up')

          setMatchesSent(matches.length)
          setSavedCount(saved.length)
          setRecentMatches(
            matches.slice(0, 4).map((event) => ({
              id: event.id ?? buildId('match'),
              title: event.card_title ?? 'Match',
              subtitle:
                event.deck === 'requests'
                  ? event.card_requester ?? 'Neighbor'
                  : `${event.card_owner ?? 'Service pro'} · ${event.card_rating ?? '—'}★`,
              detail: event.card_summary ?? '',
              deck: event.deck,
              time: new Date(event.created_at ?? Date.now()).toLocaleTimeString([], {
                hour: 'numeric',
                minute: '2-digit',
              }),
            })),
          )
        }
      } catch (error) {
        if (!ignore) {
          setActivityError(error?.message ?? 'Failed to load swipe history')
        }
      }
    }

    loadActivity()

    return () => {
      ignore = true
    }
  }, [supabase])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mediaQuery = window.matchMedia('(max-width: 900px)')
    const handleChange = (event) => setIsMobile(event.matches)
    setIsMobile(mediaQuery.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (!supabase || !session || userPersona !== 'pro') return
    let active = true
    setProfileLoading(true)
    setProfileError(null)

    const loadProfile = async () => {
      try {
        const { data, error } = await supabase
          .from('service_pros')
          .select('*')
          .eq('auth_user', session.user.id)
          .maybeSingle()

        if (error && error.code !== 'PGRST116') {
          throw error
        }

        if (active) {
          if (data) {
            setProProfile(data)
            setProfileOnboarding(false)
          } else {
            setProProfile(null)
            setProfileOnboarding(true)
          }
        }
      } catch (error) {
        if (active) {
          setProfileError(error?.message ?? 'Failed to load your pro profile')
        }
      } finally {
        if (active) {
          setProfileLoading(false)
        }
      }
    }

    loadProfile()

    return () => {
      active = false
    }
  }, [session, supabase, userPersona])

  const persistSwipeEvent = useCallback(
    async (payload) => {
      if (!supabase) return
      setActivityStatus('saving')
      setActivityError(null)
      try {
        await supabase.from('swipe_events').insert([
          {
            session_id: sessionId,
            ...payload,
            metadata: payload.metadata ?? payload,
          },
        ])
        setActivityStatus('synced')
        window.setTimeout(() => setActivityStatus('idle'), 1200)
      } catch (error) {
        setActivityStatus('error')
        setActivityError(error?.message ?? 'Failed to log swipe action')
      }
    },
    [sessionId, supabase],
  )

  const handleAuthSubmit = async (event) => {
    event.preventDefault()
    if (!supabase) return
    setAuthLoading(true)
    setAuthError(null)
    setAuthSuccess(null)

    try {
      if (authView === 'signUp') {
        if (personaChoice === 'pro' && !authCredentials.business) {
          throw new Error('Business name required for pro accounts.')
        }
        const { error } = await supabase.auth.signUp({
          email: authCredentials.email,
          password: authCredentials.password,
          options: {
            data: {
              business_name: personaChoice === 'pro' ? authCredentials.business : undefined,
              persona: personaChoice,
            },
          },
        })
        if (error) throw error
        setAuthSuccess('Check your inbox to confirm your pro account.')
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: authCredentials.email,
          password: authCredentials.password,
        })
        if (error) throw error
        setAuthSuccess('Signed in — welcome back!')
      }
    } catch (error) {
      setAuthError(error?.message ?? 'Auth request failed')
    } finally {
      setAuthLoading(false)
    }
  }

  const handleSignOut = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    setAuthSuccess(null)
  }

  const handleCredentialChange = (field, value) => {
    setAuthCredentials((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleCreateProProfile = async (mode) => {
    if (!supabase || !session || userPersona !== 'pro') return
    setProfileLoading(true)
    setProfileError(null)

    const sampleSource = seedServicePros[0]
    const payload =
      mode === 'sample'
        ? {
            title: sampleSource.title,
            owner: sampleSource.owner,
            description: sampleSource.description,
            rating: sampleSource.rating,
            reviews: sampleSource.reviews,
            specialties: sampleSource.specialties,
            badges: sampleSource.badges,
            boosts: sampleSource.boosts,
            availability: sampleSource.availability,
            min_bid: sampleSource.minBid,
            last_win: sampleSource.lastWin,
            travel: sampleSource.travel,
            stats: sampleSource.stats,
            recent_wins: sampleSource.recentWins,
            profile_image: sampleSource.profileImage,
            cover_image: sampleSource.coverImage,
            abilities: sampleSource.abilities,
            work_samples: sampleSource.workSamples,
            workflow_tools: sampleSource.workflowTools,
            productivity_upgrades: sampleSource.productivityUpgrades,
          }
        : {
            title: authCredentials.business || 'New business',
            owner: authCredentials.business || 'Owner',
            description: 'Update your services from the Ops Suite.',
            rating: 5,
            reviews: 0,
            specialties: [],
            badges: [],
            boosts: [],
            availability: 'Set availability',
            min_bid: 'Set min bid',
            last_win: 'Log your first win',
            travel: 'Local',
            stats: [],
            recent_wins: [],
            profile_image: '',
            cover_image: '',
            abilities: [],
            work_samples: [],
            workflow_tools: [],
            productivity_upgrades: [],
          }

    try {
      const { data, error } = await supabase
        .from('service_pros')
        .insert([{ ...payload, auth_user: session.user.id }])
        .select()
        .maybeSingle()

      if (error) throw error
      setProProfile(data)
      setProfileOnboarding(false)
    } catch (error) {
      setProfileError(error?.message ?? 'Unable to create profile')
    } finally {
      setProfileLoading(false)
    }
  }

  const handleThreadSelect = (threadId) => {
    setSelectedThreadId(threadId)
    if (isMobile) {
      setMobileView('messages')
    }
  }

  const handleSendMessage = (event) => {
    event?.preventDefault?.()
    const trimmed = messageInput.trim()
    if (!trimmed || !selectedThread) return

    const outgoing = {
      id: buildId('msg'),
      from: 'pro',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
    }

    setMessageThreads((prev) =>
      prev.map((thread) =>
        thread.id === selectedThread.id
          ? {
              ...thread,
              messages: [...thread.messages, outgoing],
              lastActive: 'Just now',
              status: 'Reply sent',
            }
          : thread,
      ),
    )
    setMessageInput('')
  }

  const handleBetaOptIn = (toolId) => {
    setBetaOptIns((prev) => ({
      ...prev,
      [toolId]: !prev[toolId],
    }))
  }

  const handleAction = (direction) => {
    if (swipeDirection) return
    const liked = direction === 'right'
    const saved = direction === 'up'
    const cardSnapshot = {
      id: activeCard.id,
      title: activeCard.title,
      requester: activeCard.requester,
      owner: activeCard.owner,
      summary: isRequestDeck ? activeCard.timeframe : activeCard.lastWin,
      deck: activeDeck,
      rating: activeCard.rating,
    }

    setSwipeDirection(direction)
    persistSwipeEvent({
      deck: activeDeck,
      action: direction,
      card_id: cardSnapshot.id,
      card_title: cardSnapshot.title,
      card_requester: cardSnapshot.requester,
      card_owner: cardSnapshot.owner,
      card_rating: cardSnapshot.rating,
      card_summary: cardSnapshot.summary,
      metadata: {
        tags: cardTags,
        highlightList,
        location: isRequestDeck ? activeCard.location : activeCard.travel,
        stats: statsEntries,
        bids: bidEntries,
      },
    })

    window.setTimeout(() => {
      setCardIndices((prev) => ({
        ...prev,
        [activeDeck]: (prev[activeDeck] + 1) % deckLength,
      }))
      setSwipeDirection(null)

      if (liked) {
        setMatchesSent((count) => count + 1)
        setStreak((prev) => prev + 1)
        setRecentMatches((prev) => {
          const timestamp = new Date().toLocaleTimeString([], {
            hour: 'numeric',
            minute: '2-digit',
          })
          const entry = {
            id: `${cardSnapshot.id}-${Date.now()}`,
            title: cardSnapshot.title,
            subtitle:
              cardSnapshot.deck === 'requests'
                ? cardSnapshot.requester
                : `${cardSnapshot.owner} · ${cardSnapshot.rating ?? '—'}★`,
            detail: cardSnapshot.summary,
            deck: cardSnapshot.deck,
            time: timestamp,
          }
          return [entry, ...prev].slice(0, 4)
        })
      } else if (direction === 'left') {
        setStreak(0)
      }

      if (saved) {
        setSavedCount((count) => count + 1)
      }
    }, 240)
  }

  const deckStats = useMemo(
    () => [
      { label: 'Matches sent', value: matchesSent },
      { label: 'Shortlist', value: savedCount },
      { label: 'Deck size', value: deckLength },
    ],
    [matchesSent, savedCount, deckLength],
  )

  const authDisabled = !supabase
  const isSignUpView = authView === 'signUp'
  const isProPersona = userPersona === 'pro'
  const selectedThread =
    messageThreads.find((thread) => thread.id === selectedThreadId) ?? messageThreads[0] ?? null
  const canSendMessage = Boolean(messageInput.trim())
  const renderMessagingPanel = (variant = 'desktop') => (
    <div className={`messages-card ${variant}`}>
      <div className="messages-list">
        {messageThreads.map((thread) => (
          <button
            key={thread.id}
            type="button"
            className={`thread-item ${thread.id === selectedThread?.id ? 'active' : ''}`}
            onClick={() => handleThreadSelect(thread.id)}
          >
            <div>
              <strong>{thread.name}</strong>
              <span>{thread.job}</span>
            </div>
            <div className="thread-meta">
              <span>{thread.status}</span>
              <span>{thread.lastActive}</span>
            </div>
          </button>
        ))}
      </div>
      <div className="thread-panel">
        {selectedThread ? (
          <>
            <div className="thread-head">
              <div>
                <strong>{selectedThread.name}</strong>
                <span>{selectedThread.job}</span>
              </div>
              <span>{selectedThread.status}</span>
            </div>
            <div className="thread-body">
              {selectedThread.messages.map((message) => (
                <div
                  key={message.id}
                  className={`chat-bubble ${message.from === 'pro' ? 'self' : 'client'}`}
                >
                  <p>{message.text}</p>
                  <span>{message.timestamp}</span>
                </div>
              ))}
            </div>
            <form className="chat-input" onSubmit={handleSendMessage}>
              <input
                type="text"
                value={messageInput}
                onChange={(event) => setMessageInput(event.target.value)}
                placeholder="Drop a note…"
              />
              <button type="submit" disabled={!canSendMessage}>
                Send
              </button>
            </form>
          </>
        ) : (
          <p className="muted">Select a chat to start messaging.</p>
        )}
      </div>
    </div>
  )

  return (
    <div className={`app-shell theme-${activeDeck}`}>
      <header className="app-header">
        <div className="branding">
          <div className="logo-mark">
            jobs<span>&</span>bids
          </div>
          <span className="beta-pill">beta</span>
        </div>
        <p className="deck-subtitle">{deckInfo.subtitle}</p>
        <div className="tab-group">
          {Object.entries(deckConfig).map(([deckId, config]) => (
            <button
              key={deckId}
              type="button"
              className={`tab ${deckId === activeDeck ? 'active' : ''}`}
              onClick={() => setActiveDeck(deckId)}
            >
              <span className="tab-label">{config.tabLabel}</span>
              <span className="tab-description">{config.tabDescription}</span>
            </button>
          ))}
        </div>
        <div className="sync-status">
          <span>
            {syncing
              ? 'Syncing Supabase…'
              : hasSupabaseConfig
                ? 'Supabase live data active'
                : 'Using local sample deck'}
          </span>
          {syncError && <span className="sync-error">{syncError}</span>}
          {supabase && (
            <span>
              {activityStatus === 'saving'
                ? 'Logging swipe…'
                : activityStatus === 'error'
                  ? 'Activity log error'
                  : 'Activity log ready'}
            </span>
          )}
          {activityError && <span className="sync-error">{activityError}</span>}
        </div>
      </header>

      <main className={`layout ${isMobile ? 'layout-mobile' : ''}`}>
        {(!isMobile || mobileView === 'swipe') && (
        <section className="stage">
          <div className="progress-bar">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${queueProgress}%` }} />
            </div>
            <span className="progress-label">
              {activeIndex + 1}/{deckLength} in deck
            </span>
          </div>

          <article className={`swipe-card ${swipeDirection ? `swipe-${swipeDirection}` : ''}`}>
            <div className="card-top">
              <span className="pill">{deckInfo.kicker}</span>
              <span className="pill ghost">
                {isRequestDeck ? activeCard.location : activeCard.travel}
              </span>
            </div>
            <h1>{activeCard.title}</h1>
            <p className="card-subtitle">
              {isRequestDeck
                ? activeCard.requester
                : `${activeCard.owner} · ${activeCard.rating}★ (${activeCard.reviews} reviews)`}
            </p>
            <p className="card-body">{activeCard.description}</p>

            <div className="tag-row">
              {cardTags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="info-grid">
              {isRequestDeck ? (
                <>
                  <div>
                    <span className="label">Budget</span>
                    <strong>{activeCard.budget}</strong>
                  </div>
                  <div>
                    <span className="label">When</span>
                    <strong>{activeCard.timeframe}</strong>
                  </div>
                  <div>
                    <span className="label">Vibe</span>
                    <strong>Wants a go-to partner</strong>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <span className="label">Availability</span>
                    <strong>{activeCard.availability}</strong>
                  </div>
                  <div>
                    <span className="label">Typical bid</span>
                    <strong>{activeCard.minBid}</strong>
                  </div>
                  <div>
                    <span className="label">Last win</span>
                    <strong>{activeCard.lastWin}</strong>
                  </div>
                </>
              )}
            </div>

            <ul className="highlight-list">
              {highlightList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {!isRequestDeck && (
              <div className="profile-panel">
                <div
                  className="profile-hero"
                  style={{
                    backgroundImage: activeCard.coverImage ? `url(${activeCard.coverImage})` : undefined,
                  }}
                >
                  {activeCard.profileImage && (
                    <img
                      src={activeCard.profileImage}
                      alt={`${activeCard.owner} avatar`}
                      className="profile-avatar"
                    />
                  )}
                  <div>
                    <strong>{activeCard.owner}</strong>
                    <p>{activeCard.vibe}</p>
                  </div>
                  <div className="profile-metrics">
                    <span>{activeCard.reviews}+ reviews</span>
                    <span>{activeCard.wins} wins</span>
                  </div>
                </div>

                {abilities.length > 0 && (
                  <div>
                    <span className="label">Signature abilities</span>
                    <div className="tag-row compact abilities-row">
                      {abilities.map((ability) => (
                        <span key={ability} className="tag">
                          {ability}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {workSamples.length > 0 && (
                  <div className="work-samples">
                    {workSamples.map((sample) => (
                      <div key={sample.id} className="work-card">
                        {sample.image && <img src={sample.image} alt={sample.title} />}
                        <div>
                          <strong>{sample.title}</strong>
                          <p>{sample.description}</p>
                          <span>{sample.scope}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="stats-row">
              {statsEntries.map((metric) => (
                <div key={metric.label}>
                  <span className="label">{metric.label}</span>
                  <strong>{metric.value}</strong>
                </div>
              ))}
            </div>

            {!isRequestDeck && (
              <div className="workflow-grid">
                <div className="workflow-card">
                  <div className="workflow-head">
                    <strong>Workflow autopilot</strong>
                    <span>Boost response + CSAT</span>
                  </div>
                  <ul>
                    {workflowTools.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="workflow-card accent">
                  <div className="workflow-head">
                    <strong>Productivity upgrades</strong>
                    <span>Teams stay in flow</span>
                  </div>
                  <ul>
                    {productivityUpgrades.map((upgrade) => (
                      <li key={upgrade.label}>
                        <strong>{upgrade.label}</strong>
                        <span>{upgrade.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="bid-board">
              <div className="bid-header">
                <h3>{isRequestDeck ? 'Live bids' : 'Recent wins'}</h3>
                <span>
                  {isRequestDeck
                    ? `${bidEntries.length} pros responding`
                    : `${bidEntries.length} jobs this week`}
                </span>
              </div>
              <div className="bid-list">
                {isRequestDeck
                  ? bidEntries.map((bid) => (
                      <div key={bid.id} className="bid-pill">
                        <div className="bid-title">
                          <strong>{bid.name}</strong>
                          <span>
                            {bid.rating}★ · {bid.reviews}
                          </span>
                        </div>
                        <div className="bid-meta">
                          <span className="bid-price">{bid.amount}</span>
                          <span>{bid.eta}</span>
                        </div>
                        <div className="bid-tags">
                          {toArray(bid.badges).map((badge) => (
                            <span key={badge}>{badge}</span>
                          ))}
                        </div>
                      </div>
                    ))
                  : bidEntries.map((win) => (
                      <div key={win.id} className="bid-pill">
                        <div className="bid-title">
                          <strong>{win.job}</strong>
                          <span>{win.rating}</span>
                        </div>
                        <div className="bid-meta">
                          <span className="bid-price">{win.payout}</span>
                          <span>{win.time}</span>
                        </div>
                        <div className="bid-tags">
                          <span>+ {activeCard?.wins ?? 0} wins lifetime</span>
                        </div>
                      </div>
                    ))}
              </div>
            </div>

            <p className="deck-hint">{deckHint}</p>

            {swipeDirection && (
              <div className={`swipe-indicator ${swipeDirection}`}>
                {swipeLabels[swipeDirection]}
              </div>
            )}
          </article>

          <div className="action-row">
            {actionButtons.map((action) => (
              <button
                key={action.id}
                type="button"
                className={`action-btn action-${action.id}`}
                onClick={() => handleAction(action.id)}
                disabled={Boolean(swipeDirection)}
              >
                <span className="action-emoji">{action.emoji}</span>
                <div>
                  <strong>{action.label}</strong>
                  <span>{action.detail}</span>
                </div>
              </button>
            ))}
          </div>
        </section>
        )}
        {(!isMobile || mobileView === 'ops') && (
        <aside className="sidebar">
          <div className="streak-card">
            <div className="streak-top">
              <span>Match streak</span>
              <span>{streak >= 3 ? 'Combo unlocked' : `+${Math.max(3 - streak, 0)} for boost`}</span>
            </div>
            <strong className="streak-value">{streak}</strong>
            <div className="combo-meter">
              <div style={{ width: `${(Math.min(streak, 5) / 5) * 100}%` }} />
            </div>
            <p>Keep swiping right to surface at the top of the live feed.</p>
          </div>

          <div className="auth-card">
            <div className="auth-head">
              <div>
                <span className="label">Pro studio</span>
                <strong>{session ? 'Welcome back' : 'Create your business login'}</strong>
              </div>
              {session && (
                <span className="auth-email">{session.user?.email}</span>
              )}
            </div>
            {authDisabled ? (
              <p className="muted">Connect Supabase credentials to unlock account login.</p>
            ) : session ? (
              <>
                <p className="muted">
                  Signed in as {userPersona ?? '—'}.{' '}
                  {isProPersona
                    ? 'Head to the Ops Suite to update your availability and bids.'
                    : 'You are in homeowner mode — swipe jobs + invite pros.'}
                </p>
                <button type="button" className="auth-cta" onClick={handleSignOut}>
                  Sign out
                </button>
              </>
            ) : (
              <form className="auth-form" onSubmit={handleAuthSubmit}>
                {isSignUpView && (
                  <div className="persona-selector">
                    <span>This choice can’t be changed later.</span>
                    <div className="persona-options">
                      <button
                        type="button"
                        className={`persona-btn ${personaChoice === 'homeowner' ? 'active' : ''}`}
                        onClick={() => setPersonaChoice('homeowner')}
                      >
                        <strong>Homeowner / requester</strong>
                        <span>Swipe jobs, post projects, invite pros.</span>
                      </button>
                      <button
                        type="button"
                        className={`persona-btn ${personaChoice === 'pro' ? 'active' : ''}`}
                        onClick={() => setPersonaChoice('pro')}
                      >
                        <strong>Business / service pro</strong>
                        <span>Bid on jobs, manage Ops Suite tools.</span>
                      </button>
                    </div>
                  </div>
                )}
                <label>
                  <span>Email</span>
                  <input
                    type="email"
                    value={authCredentials.email}
                    onChange={(event) => handleCredentialChange('email', event.target.value)}
                    required
                  />
                </label>
                <label>
                  <span>Password</span>
                  <input
                    type="password"
                    value={authCredentials.password}
                    onChange={(event) => handleCredentialChange('password', event.target.value)}
                    required
                  />
                </label>
                {isSignUpView && personaChoice === 'pro' && (
                  <label>
                    <span>Business name</span>
                    <input
                      type="text"
                      value={authCredentials.business}
                      onChange={(event) => handleCredentialChange('business', event.target.value)}
                      required
                    />
                  </label>
                )}
                {authError && <p className="auth-error">{authError}</p>}
                {authSuccess && <p className="auth-success">{authSuccess}</p>}
                <button type="submit" className="auth-cta" disabled={authLoading}>
                  {authLoading ? 'Working…' : isSignUpView ? 'Create account' : 'Log in'}
                </button>
                <button
                  type="button"
                  className="auth-toggle"
                  onClick={() => {
                    setAuthView(isSignUpView ? 'signIn' : 'signUp')
                    setAuthError(null)
                    setAuthSuccess(null)
                    if (!isSignUpView) {
                      setPersonaChoice('pro')
                      setAuthCredentials((prev) => ({ ...prev, business: '' }))
                    }
                  }}
                >
                  {isSignUpView ? 'Already have an account? Log in' : 'Need an account? Sign up'}
                </button>
              </form>
            )}
          </div>

          <div className="scoreboard">
            {deckStats.map((metric) => (
              <div key={metric.label}>
                <span className="label">{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>

          <div className="platform-suite">
            <div className="platform-head">
              <div>
                <span className="label">jobs&bids services</span>
                <strong>Ops suite</strong>
              </div>
              <span className="platform-note">Included</span>
            </div>
            <div className="platform-grid">
              {platformTools.map((tool) => (
                <div key={tool.id} className="platform-card">
                  <span className="platform-status">{tool.status}</span>
                  <strong>{tool.title}</strong>
                  <span className="platform-tagline">{tool.tagline}</span>
                  <p>{tool.description}</p>
                  {tool.status === 'Beta' && (
                    <button
                      type="button"
                      className={`beta-btn ${betaOptIns[tool.id] ? 'joined' : ''}`}
                      onClick={() => handleBetaOptIn(tool.id)}
                    >
                      {betaOptIns[tool.id] ? 'Beta joined' : 'Join beta'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="messages-wrapper">{renderMessagingPanel('desktop')}</div>

          <div className="match-feed">
            <h4>Recent matches</h4>
            {recentMatches.length === 0 ? (
              <p className="muted">Swipe right to log your first match on this deck.</p>
            ) : (
              recentMatches.map((match) => (
                <div key={match.id} className="match-item">
                  <div>
                    <strong>{match.title}</strong>
                    <span>{match.subtitle}</span>
                  </div>
                  <div className="match-meta">
                    <span>{match.detail}</span>
                    <span>{match.time}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="queue-card">
            <span className="label">Next in deck</span>
            {nextCard ? (
              <>
                <strong>{nextCard.title}</strong>
                <p>
                  {isRequestDeck
                    ? nextCard.requester
                    : `${nextCard.owner} · ${nextCard.rating}★`}
                </p>
                <div className="tag-row compact">
                  {nextCardTags.slice(0, 2).map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <p className="muted">Queue cleared. More cards coming soon.</p>
            )}
          </div>
        </aside>
        )}

        {isMobile && mobileView === 'messages' && (
          <section className="messages-mobile">{renderMessagingPanel('mobile')}</section>
        )}
      </main>

      {isMobile && (
        <nav className="mobile-nav">
          <button
            type="button"
            className={mobileView === 'swipe' ? 'active' : ''}
            onClick={() => setMobileView('swipe')}
          >
            Swipe
          </button>
          <button
            type="button"
            className={mobileView === 'messages' ? 'active' : ''}
            onClick={() => setMobileView('messages')}
          >
            Messages
          </button>
          <button
            type="button"
            className={mobileView === 'ops' ? 'active' : ''}
            onClick={() => setMobileView('ops')}
          >
            Ops
          </button>
        </nav>
      )}

      {profileOnboarding && session && isProPersona && (
        <div className="onboarding-overlay">
          <div className="onboarding-card">
            <span className="label">Pro profile setup</span>
            <h2>Spin up your storefront</h2>
            <p>
              Choose how you want to start. Use a blank profile to keep everything empty or load our
              sample to see a fully built card you can edit later.
            </p>
            {profileError && <p className="auth-error">{profileError}</p>}
            <div className="onboarding-actions">
              <button
                type="button"
                className="auth-cta"
                onClick={() => handleCreateProProfile('sample')}
                disabled={profileLoading}
              >
                {profileLoading ? 'Working…' : 'Load sample profile'}
              </button>
              <button
                type="button"
                className="auth-secondary"
                onClick={() => handleCreateProProfile('blank')}
                disabled={profileLoading}
              >
                Start from scratch
              </button>
            </div>
            <p className="muted small">
              Nothing is pushed to Supabase until you choose. You can always edit or delete your
              profile later.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
