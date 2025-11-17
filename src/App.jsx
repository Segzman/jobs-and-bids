import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'
import { supabase, hasSupabaseConfig } from './lib/supabaseClient.js'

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

function App() {
  const [activeDeck, setActiveDeck] = useState('requests')
  const [requestDeck, setRequestDeck] = useState([])
  const [prosDeck, setProsDeck] = useState([])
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
  const [messageThreads, setMessageThreads] = useState([])
  const [selectedThreadId, setSelectedThreadId] = useState(null)
  const [messageInput, setMessageInput] = useState('')
  const [betaOptIns, setBetaOptIns] = useState({})
  const [activeView, setActiveView] = useState('feed')
  const [isMobile, setIsMobile] = useState(false)
  const [homeownerProfile, setHomeownerProfile] = useState(null)
  const [homeownerForm, setHomeownerForm] = useState({
    displayName: '',
    neighborhood: '',
    notes: '',
  })
  const [proProfileForm, setProProfileForm] = useState({
    title: '',
    owner: '',
    description: '',
    availability: '',
    minBid: '',
    workflow: '',
  })
  const [accountSaving, setAccountSaving] = useState(false)
  const [accountMessage, setAccountMessage] = useState(null)
  const [accountError, setAccountError] = useState(null)
  const [showRequestPanel, setShowRequestPanel] = useState(false)
  const [requestForm, setRequestForm] = useState({
    title: '',
    description: '',
    budget: '',
  })
  const [requestToast, setRequestToast] = useState(null)

  const cards = activeDeck === 'requests' ? requestDeck : prosDeck
  const hasDeckData = cards.length > 0
  const deckLength = hasDeckData ? cards.length : 0
  const isRequestDeck = activeDeck === 'requests'
  const activeIndex = hasDeckData ? cardIndices[activeDeck] % deckLength : 0
  const activeCard = hasDeckData ? cards[activeIndex] : null
  const nextCard = hasDeckData ? cards[(activeIndex + 1) % deckLength] : null
  const deckInfo = deckConfig[activeDeck]
  const queueProgress = hasDeckData ? ((activeIndex + 1) / deckLength) * 100 : 0

  const isProPersona = userPersona === 'pro'
  const isHomeowner = userPersona === 'homeowner'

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
          setRequestDeck(
            Array.isArray(requestRows) ? requestRows.map((row) => normalizeRequestRow(row)) : [],
          )
          setProsDeck(Array.isArray(proRows) ? proRows.map((row) => normalizeProRow(row)) : [])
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
    if (isHomeowner && activeDeck !== 'pros') {
      setActiveDeck('pros')
    } else if (isProPersona && activeDeck !== 'requests') {
      setActiveDeck('requests')
    }
  }, [activeDeck, isHomeowner, isProPersona])

  useEffect(() => {
    setActiveView('feed')
  }, [isHomeowner, isProPersona])

  useEffect(() => {
    if (!isProPersona && activeView === 'ops') {
      setActiveView('feed')
    } else if (!isHomeowner && activeView === 'request') {
      setActiveView('feed')
    }
  }, [activeView, isHomeowner, isProPersona])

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

  useEffect(() => {
    if (!proProfile) {
      setProProfileForm({
        title: '',
        owner: '',
        description: '',
        availability: '',
        minBid: '',
        workflow: '',
      })
      return
    }

    setProProfileForm({
      title: proProfile.title ?? proProfile.business_name ?? '',
      owner: proProfile.owner ?? proProfile.point_of_contact ?? '',
      description: proProfile.description ?? '',
      availability: proProfile.availability ?? '',
      minBid: proProfile.min_bid ?? proProfile.minBid ?? '',
      workflow: toArray(proProfile.workflow_tools).join('\n'),
    })
  }, [proProfile])

  useEffect(() => {
    if (!supabase || !session || !isHomeowner) {
      setHomeownerProfile(null)
      setHomeownerForm({
        displayName: '',
        neighborhood: '',
        notes: '',
      })
      return
    }

    let ignore = false
    setAccountError(null)

    const loadHomeowner = async () => {
      try {
        const { data, error } = await supabase
          .from('homeowners')
          .select('*')
          .eq('auth_user', session.user.id)
          .maybeSingle()

        if (error && error.code !== 'PGRST116') {
          throw error
        }

        if (!ignore) {
          setHomeownerProfile(data ?? null)
          setHomeownerForm({
            displayName: data?.display_name ?? data?.name ?? '',
            neighborhood: data?.neighborhood ?? '',
            notes: data?.notes ?? '',
          })
        }
      } catch (error) {
        if (!ignore) {
          setAccountError(error?.message ?? 'Failed to load homeowner profile')
        }
      }
    }

    loadHomeowner()

    return () => {
      ignore = true
    }
  }, [isHomeowner, session, supabase])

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
        setAuthSuccess('Check your inbox to confirm your account.')
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: authCredentials.email,
          password: authCredentials.password,
        })
        if (error) throw error
        if (data?.user && personaChoice) {
          await supabase.auth.updateUser({
            data: {
              persona: personaChoice,
              business_name:
                personaChoice === 'pro' && authCredentials.business
                  ? authCredentials.business
                  : undefined,
            },
          })
        }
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

  useEffect(() => {
    if (messageThreads.length === 0) {
      setSelectedThreadId(null)
      return
    }

    if (!selectedThreadId) {
      setSelectedThreadId(messageThreads[0].id)
    }
  }, [messageThreads, selectedThreadId])

  const handleThreadSelect = (threadId) => {
    setSelectedThreadId(threadId)
    if (isMobile) {
      setActiveView('messages')
    }
  }

  const handleSendMessage = (event) => {
    event?.preventDefault?.()
    const trimmed = messageInput.trim()
    if (!trimmed || !selectedThread) return

    const outgoing = {
      id: buildId('msg'),
      from: 'self',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
    }

    setMessageThreads((prev) =>
      prev.map((thread) =>
        thread.id === selectedThread.id
          ? {
              ...thread,
              messages: [...thread.messages, outgoing],
              lastActive: outgoing.timestamp,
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

  const createThreadFromMatch = (cardSnapshot) => {
    if (!cardSnapshot?.id) return
    const threadId = `thread-${cardSnapshot.id}-${cardSnapshot.deck}`
    const matchName =
      cardSnapshot.deck === 'requests'
        ? cardSnapshot.requester ?? 'Neighbor'
        : cardSnapshot.owner ?? cardSnapshot.title
    const initialStatus = isProPersona ? 'Awaiting homeowner reply' : 'Waiting on pro'

    setMessageThreads((prev) => {
      if (prev.some((thread) => thread.id === threadId)) return prev
      return [
        {
          id: threadId,
          deck: cardSnapshot.deck,
          name: matchName,
          job: cardSnapshot.title,
          lastActive: 'Just now',
          status: initialStatus,
          messages: [],
        },
        ...prev,
      ]
    })
    setSelectedThreadId((prev) => prev ?? threadId)
  }

  const handleAction = (direction) => {
    if (swipeDirection || !activeCard) return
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
      const deckSize = cards.length
      if (deckSize) {
        setCardIndices((prev) => ({
          ...prev,
          [activeDeck]: (prev[activeDeck] + 1) % deckSize,
        }))
      }
      setSwipeDirection(null)

      if (liked) {
        createThreadFromMatch(cardSnapshot)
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

  const handleRequestFieldChange = (field, value) => {
    setRequestForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const dismissRequestPanel = () => {
    setShowRequestPanel(false)
  }

  const handleDraftRequest = (event) => {
    event?.preventDefault?.()
    if (!requestForm.title.trim() || !requestForm.description.trim()) {
      setRequestToast('Add a title and description to draft a request.')
      window.setTimeout(() => setRequestToast(null), 2600)
      return
    }

    setRequestToast('Request saved as draft — match a pro to publish.')
    setRequestForm({ title: '', description: '', budget: '' })
    dismissRequestPanel()
    window.setTimeout(() => setRequestToast(null), 3200)
  }

  const handleHomeownerSave = async (event) => {
    event?.preventDefault?.()
    if (!supabase || !session || !isHomeowner) return
    setAccountSaving(true)
    setAccountError(null)
    setAccountMessage(null)

    try {
      const payload = {
        auth_user: session.user.id,
        display_name: homeownerForm.displayName,
        neighborhood: homeownerForm.neighborhood,
        notes: homeownerForm.notes,
      }

      const { data, error } = await supabase
        .from('homeowners')
        .upsert([payload], { onConflict: 'auth_user' })
        .select()
        .maybeSingle()

      if (error) throw error
      setHomeownerProfile(data)
      setAccountMessage('Profile saved.')
    } catch (error) {
      setAccountError(error?.message ?? 'Unable to save profile')
    } finally {
      setAccountSaving(false)
    }
  }

  const handleProProfileSave = async (event) => {
    event?.preventDefault?.()
    if (!supabase || !session || !isProPersona) return
    setAccountSaving(true)
    setProfileError(null)
    setAccountError(null)
    setAccountMessage(null)

    const workflowList = proProfileForm.workflow
      .split('\n')
      .map((entry) => entry.trim())
      .filter(Boolean)

    const payload = {
      title: proProfileForm.title,
      owner: proProfileForm.owner,
      description: proProfileForm.description,
      availability: proProfileForm.availability,
      min_bid: proProfileForm.minBid,
      workflow_tools: workflowList,
    }

    try {
      const query = proProfile?.id
        ? supabase.from('service_pros').update(payload).eq('id', proProfile.id)
        : supabase.from('service_pros').insert([{ ...payload, auth_user: session.user.id }])

      const { data, error } = await query.select().maybeSingle()
      if (error) throw error
      setProProfile(data)
      setAccountMessage('Business profile updated.')
    } catch (error) {
      setAccountError(error?.message ?? 'Unable to save business profile')
    } finally {
      setAccountSaving(false)
    }
  }

  const handleHomeownerFieldChange = (field, value) => {
    setHomeownerForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleProFormChange = (field, value) => {
    setProProfileForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const deckStats = useMemo(
    () => [
      { label: 'Matches sent', value: matchesSent },
      { label: 'Shortlist', value: savedCount },
      { label: 'Deck size', value: deckLength },
    ],
    [matchesSent, savedCount, deckLength],
  )

  const selectedThread =
    messageThreads.find((thread) => thread.id === selectedThreadId) ?? messageThreads[0] ?? null
  const canSendMessage = Boolean(messageInput.trim() && selectedThread)
  const renderMessagingPanel = (variant = 'desktop') => (
    <div className={`messages-card ${variant}`}>
      <div className="messages-list">
        {messageThreads.length === 0 ? (
          <p className="muted">Match someone to chat.</p>
        ) : (
          messageThreads.map((thread) => (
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
          ))
        )}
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
              {selectedThread.messages.length === 0 ? (
                <p className="muted">No messages yet. Say hey!</p>
              ) : (
                selectedThread.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`chat-bubble ${message.from === 'self' ? 'self' : 'client'}`}
                  >
                    <p>{message.text}</p>
                    <span>{message.timestamp}</span>
                  </div>
                ))
              )}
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
          <p className="muted">Match someone to chat.</p>
        )}
      </div>
    </div>
  )

  const authDisabled = !supabase
  const isSignUpView = authView === 'signUp'
  const viewSubtitles = {
    feed: deckInfo.subtitle,
    messages: 'Chat with matches and keep bids moving.',
    ops: 'Ops suite tools, stats, and queue.',
    account: 'Manage your persona + profile.',
    request: 'Draft your service request.',
  }
  const headerSubtitle = session
    ? viewSubtitles[activeView] ?? deckInfo.subtitle
    : 'Sign in with Supabase to unlock the deck.'
  const deckPositionLabel = hasDeckData
    ? `${Math.min(activeIndex + 1, deckLength)}/${deckLength} in deck`
    : '0 cards loaded'
  const emptyDeckMessage = syncing
    ? 'Syncing Supabase deck…'
    : hasSupabaseConfig
      ? 'No live cards yet. Add rows in Supabase to start matching.'
      : 'Connect Supabase credentials to load jobs & pros.'
  const desktopTabs = !session
    ? []
    : [
        { id: 'feed', label: 'Feed' },
        { id: 'messages', label: 'Messages' },
        ...(isProPersona ? [{ id: 'ops', label: 'Ops' }] : []),
        { id: 'account', label: 'Account' },
      ]
  const mobileTabs = !session
    ? []
    : isHomeowner
      ? [
          { id: 'feed', label: 'Swipe', icon: '⚡' },
          { id: 'request', label: 'Request', icon: '+' },
          { id: 'messages', label: 'Messages', icon: '💬' },
          { id: 'account', label: 'Account', icon: '👤' },
        ]
      : [
          { id: 'feed', label: 'Swipe', icon: '⚡' },
          { id: 'messages', label: 'Messages', icon: '💬' },
          { id: 'ops', label: 'Ops', icon: '📊' },
          { id: 'account', label: 'Account', icon: '👤' },
        ]
  const showLanding = !session
  const showFab = session && !isMobile && isHomeowner && activeView === 'feed'

  const renderAuthLanding = () => (
    <section className="landing">
      <div className="landing-card">
        <div className="landing-copy">
          <span className="label">Persona gate</span>
          <h1>Log in to jobs&bids</h1>
          <p>Pick homeowner or service pro mode to unlock the live feed.</p>
        </div>
        {authDisabled ? (
          <p className="muted">
            Add VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY to enable Supabase auth.
          </p>
        ) : (
          <form className="auth-form" onSubmit={handleAuthSubmit}>
            <div className="persona-selector">
              <span>Choose your persona</span>
              <div className="persona-options">
                <button
                  type="button"
                  className={`persona-btn ${personaChoice === 'homeowner' ? 'active' : ''}`}
                  onClick={() => setPersonaChoice('homeowner')}
                >
                  <strong>Homeowner / requester</strong>
                  <span>Swipe service pros, draft requests.</span>
                </button>
                <button
                  type="button"
                  className={`persona-btn ${personaChoice === 'pro' ? 'active' : ''}`}
                  onClick={() => setPersonaChoice('pro')}
                >
                  <strong>Business / service pro</strong>
                  <span>Bid on homeowner jobs & manage ops.</span>
                </button>
              </div>
            </div>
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
            {personaChoice === 'pro' && (
              <label>
                <span>Business name</span>
                <input
                  type="text"
                  value={authCredentials.business}
                  onChange={(event) => handleCredentialChange('business', event.target.value)}
                  required={isSignUpView}
                />
              </label>
            )}
            {authError && <p className="auth-error">{authError}</p>}
            {authSuccess && <p className="auth-success">{authSuccess}</p>}
            <button type="submit" className="auth-cta" disabled={authLoading}>
              {authLoading ? 'Working…' : isSignUpView ? 'Create account' : 'Sign in'}
            </button>
            <button
              type="button"
              className="auth-secondary"
              onClick={() => setAuthView(isSignUpView ? 'signIn' : 'signUp')}
              disabled={authLoading}
            >
              {isSignUpView ? 'Already have an account? Log in' : 'Need an account? Sign up'}
            </button>
          </form>
        )}
      </div>
    </section>
  )

  const renderRequestPanel = (variant = 'desktop') => (
    <form className={`request-panel ${variant}`} onSubmit={handleDraftRequest}>
      <div className="panel-head">
        <div>
          <span className="label">Request service</span>
          <strong>Draft your project</strong>
        </div>
        {variant === 'desktop' && (
          <button type="button" className="ghost-close" onClick={dismissRequestPanel}>
            Close
          </button>
        )}
      </div>
      <label>
        <span>Title</span>
        <input
          type="text"
          value={requestForm.title}
          onChange={(event) => handleRequestFieldChange('title', event.target.value)}
          placeholder="ex. Backyard lighting install"
          required
        />
      </label>
      <label>
        <span>Description</span>
        <textarea
          value={requestForm.description}
          onChange={(event) => handleRequestFieldChange('description', event.target.value)}
          placeholder="Share scope, access notes, timing, and vibe."
          rows={4}
          required
        />
      </label>
      <label>
        <span>Budget (optional)</span>
        <input
          type="text"
          value={requestForm.budget}
          onChange={(event) => handleRequestFieldChange('budget', event.target.value)}
          placeholder="$500 - $750"
        />
      </label>
      <button type="submit" className="auth-cta">
        Save draft
      </button>
    </form>
  )

  const renderPlaceholderCard = (message) => (
    <article className="swipe-card placeholder-card">
      <div className="placeholder-pill-row">
        <span className="placeholder-pill" />
        <span className="placeholder-pill short" />
      </div>
      <div className="placeholder-line xlarge" />
      <div className="placeholder-line medium" />
      <div className="placeholder-tags">
        <span className="placeholder-pill tiny" />
        <span className="placeholder-pill tiny" />
        <span className="placeholder-pill tiny" />
      </div>
      <div className="placeholder-grid">
        <span className="placeholder-pill medium" />
        <span className="placeholder-pill medium" />
        <span className="placeholder-pill medium" />
      </div>
      <div className="placeholder-lines">
        <span className="placeholder-line" />
        <span className="placeholder-line short" />
      </div>
      <p className="placeholder-text">{message}</p>
    </article>
  )

  const renderFeedView = () => (
    <main className={`layout ${isMobile ? 'layout-mobile' : ''}`}>
      <section className="stage">
        <div className="progress-bar">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${queueProgress}%` }} />
          </div>
          <span className="progress-label">{deckPositionLabel}</span>
        </div>
        {hasDeckData ? (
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
                    <span className="label">Location</span>
                    <strong>{activeCard.location}</strong>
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
                  <div className="profile-owner">
                    <img src={activeCard.profileImage} alt={activeCard.owner} />
                    <div>
                      <strong>{activeCard.owner}</strong>
                      <span>{activeCard.title}</span>
                    </div>
                  </div>
                </div>
                <div className="profile-meta">
                  <div>
                    <span>Wins</span>
                    <strong>{activeCard.wins}</strong>
                  </div>
                  <div>
                    <span>Travel</span>
                    <strong>{activeCard.travel}</strong>
                  </div>
                  <div>
                    <span>Vibe</span>
                    <strong>{activeCard.vibe}</strong>
                  </div>
                </div>
                <div className="profile-grid">
                  <div>
                    <strong>Abilities</strong>
                    <ul>
                      {abilities.map((ability) => (
                        <li key={ability}>{ability}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <strong>Workflow tools</strong>
                    <ul>
                      {workflowTools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                {workSamples.length > 0 && (
                  <div className="work-samples">
                    <div className="work-head">
                      <strong>Work samples</strong>
                      <span>Recent drops</span>
                    </div>
                    <div className="work-grid">
                      {workSamples.map((sample) => (
                        <div key={sample.id} className="work-card">
                          {sample.image && <img src={sample.image} alt={sample.title} />}
                          <div>
                            <strong>{sample.title}</strong>
                            <span>{sample.description}</span>
                            <span className="label">{sample.scope}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {productivityUpgrades.length > 0 && (
                  <div className="upgrade-list">
                    <div>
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
                )}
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
        ) : (
          renderPlaceholderCard(emptyDeckMessage)
        )}
        <div className="action-row">
          {actionButtons.map((action) => (
            <button
              key={action.id}
              type="button"
              className={`action-btn action-${action.id}`}
              onClick={() => handleAction(action.id)}
              disabled={Boolean(swipeDirection) || !hasDeckData}
            >
              <span className="action-emoji">{action.emoji}</span>
              <div>
                <strong>{action.label}</strong>
                <span>{action.detail}</span>
              </div>
            </button>
          ))}
        </div>
        <p className="deck-hint">{hasDeckData ? deckHint : emptyDeckMessage}</p>
      </section>
      {!isMobile && (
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
        </aside>
      )}
    </main>
  )

  const renderOpsView = () => (
    <section className="ops-view">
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
                : `${nextCard.owner} · ${nextCard.rating ?? '—'}★`}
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
    </section>
  )

  const renderAccountView = () => {
    if (!session) return null
    return (
      <section className="account-view">
        <div className="account-card">
          <div className="account-head">
            <div>
              <span className="label">Account</span>
              <strong>{isHomeowner ? 'Homeowner profile' : 'Pro profile'}</strong>
            </div>
            <span className="auth-email">{session.user?.email}</span>
          </div>
          {accountError && <p className="auth-error">{accountError}</p>}
          {accountMessage && <p className="auth-success">{accountMessage}</p>}
          {isHomeowner ? (
            <form className="account-form" onSubmit={handleHomeownerSave}>
              <label>
                <span>Display name</span>
                <input
                  type="text"
                  value={homeownerForm.displayName}
                  onChange={(event) => handleHomeownerFieldChange('displayName', event.target.value)}
                />
              </label>
              <label>
                <span>Neighborhood</span>
                <input
                  type="text"
                  value={homeownerForm.neighborhood}
                  onChange={(event) => handleHomeownerFieldChange('neighborhood', event.target.value)}
                />
              </label>
              <label>
                <span>Notes</span>
                <textarea
                  rows={4}
                  value={homeownerForm.notes}
                  onChange={(event) => handleHomeownerFieldChange('notes', event.target.value)}
                />
              </label>
              <button type="submit" className="auth-cta" disabled={accountSaving}>
                {accountSaving ? 'Saving…' : 'Save profile'}
              </button>
            </form>
          ) : (
            <form className="account-form" onSubmit={handleProProfileSave}>
              <label>
                <span>Business name</span>
                <input
                  type="text"
                  value={proProfileForm.title}
                  onChange={(event) => handleProFormChange('title', event.target.value)}
                  required
                />
              </label>
              <label>
                <span>Point of contact</span>
                <input
                  type="text"
                  value={proProfileForm.owner}
                  onChange={(event) => handleProFormChange('owner', event.target.value)}
                />
              </label>
              <label>
                <span>Description</span>
                <textarea
                  rows={4}
                  value={proProfileForm.description}
                  onChange={(event) => handleProFormChange('description', event.target.value)}
                />
              </label>
              <label>
                <span>Availability</span>
                <input
                  type="text"
                  value={proProfileForm.availability}
                  onChange={(event) => handleProFormChange('availability', event.target.value)}
                />
              </label>
              <label>
                <span>Minimum bid</span>
                <input
                  type="text"
                  value={proProfileForm.minBid}
                  onChange={(event) => handleProFormChange('minBid', event.target.value)}
                />
              </label>
              <label>
                <span>Workflow notes</span>
                <textarea
                  rows={3}
                  value={proProfileForm.workflow}
                  onChange={(event) => handleProFormChange('workflow', event.target.value)}
                  placeholder="One tool per line"
                />
              </label>
              <button type="submit" className="auth-cta" disabled={accountSaving}>
                {accountSaving ? 'Saving…' : 'Update profile'}
              </button>
              {!proProfile && (
                <button
                  type="button"
                  className="auth-secondary"
                  onClick={() => handleCreateProProfile('sample')}
                  disabled={profileLoading}
                >
                  {profileLoading ? 'Loading sample…' : 'Load sample profile'}
                </button>
              )}
            </form>
          )}
          <button type="button" className="ghost-close" onClick={handleSignOut}>
            Sign out
          </button>
        </div>
      </section>
    )
  }

  return (
    <div className={`app-shell theme-${activeDeck}`}>
      <header className="app-header">
        <div className="branding">
          <div className="logo-mark">
            jobs<span>&</span>bids
          </div>
          <span className="beta-pill">beta</span>
          {session && (
            <span className="persona-pill">{isHomeowner ? 'Homeowner mode' : 'Pro mode'}</span>
          )}
        </div>
        <p className="deck-subtitle">{headerSubtitle}</p>
        {!isMobile && desktopTabs.length > 0 && (
          <div className="view-tabs">
            {desktopTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`tab ${activeView === tab.id ? 'active' : ''}`}
                onClick={() => setActiveView(tab.id)}
              >
                <span className="tab-label">{tab.label}</span>
              </button>
            ))}
          </div>
        )}
        <div className="sync-status">
          <span>
            {syncing
              ? 'Syncing Supabase…'
              : hasSupabaseConfig
                ? 'Supabase live data active'
                : 'Connect Supabase env vars to load decks'}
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

      {showLanding ? (
        renderAuthLanding()
      ) : (
        <>
          {activeView === 'feed' && renderFeedView()}
          {activeView === 'messages' && (
            <section className="messages-wrapper">
              {renderMessagingPanel(isMobile ? 'mobile' : 'desktop')}
            </section>
          )}
          {activeView === 'ops' && isProPersona && renderOpsView()}
          {activeView === 'account' && renderAccountView()}
          {isMobile && isHomeowner && activeView === 'request' && (
            <section className="request-mobile">{renderRequestPanel('mobile')}</section>
          )}
        </>
      )}

      {session && isMobile && mobileTabs.length > 0 && (
        <nav className="mobile-nav">
          {mobileTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={activeView === tab.id ? 'active' : ''}
              onClick={() => setActiveView(tab.id)}
              aria-label={tab.label}
            >
              <span className={`nav-circle ${activeView === tab.id ? 'active' : ''}`}>
                {tab.icon ?? tab.label.charAt(0)}
              </span>
              <span className="nav-label">{tab.label}</span>
            </button>
          ))}
        </nav>
      )}

      {showFab && (
        <button type="button" className="request-fab" onClick={() => setShowRequestPanel(true)}>
          +
        </button>
      )}

      {showRequestPanel && !isMobile && (
        <div className="request-overlay">{renderRequestPanel('desktop')}</div>
      )}

      {requestToast && <div className="request-toast">{requestToast}</div>}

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
