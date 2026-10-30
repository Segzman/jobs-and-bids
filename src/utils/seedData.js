export const seedServicePros = [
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
        coverImage: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80',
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

export const seedReviews = [
    { id: 'rev-1', pro_id: 'pro-1', author_name: 'Sarah Jenkins', rating: 5, comment: 'Wired the whole patio in an afternoon. Photos of every checkpoint.' },
    { id: 'rev-2', pro_id: 'pro-1', author_name: 'Priya N., Mountain View', rating: 5, comment: 'EV paperwork handled start to finish. Panel looks spotless.' },
    { id: 'rev-3', pro_id: 'pro-1', author_name: 'Tom W.', rating: 4, comment: 'Great work, ran about an hour late.' },
    { id: 'rev-4', pro_id: 'pro-2', author_name: 'David Chen', rating: 5, comment: 'Move-out reset was spotless — got our deposit back in full.' },
    { id: 'rev-5', pro_id: 'pro-2', author_name: 'Ravi M.', rating: 5, comment: 'Same-day crew and photo receipts for the landlord.' },
    { id: 'rev-6', pro_id: 'pro-3', author_name: 'Elena R.', rating: 5, comment: 'Deck stairs rebuilt and left the site cleaner than they found it.' },
    { id: 'rev-7', pro_id: 'pro-3', author_name: 'Marcus T.', rating: 5, comment: 'Milestone photos made the re-tiling stress-free.' },
]

export const seedRequests = [
    {
        id: 'req-1',
        title: 'Backyard lighting install',
        requester: 'Sarah Jenkins',
        description: 'Need string lights installed across a 40x40 patio. Power source is available but needs a new outlet.',
        budget: '$500 - $800',
        timeframe: 'Next week',
        location: 'Palo Alto',
        tags: ['Electrical', 'Outdoor', 'Lighting'],
        highlights: ['Flexible timing', 'Materials provided'],
        bids: [
            {
                id: 'bid-1',
                pro: 'Sunset Electric Co.',
                amount: '$620',
                rating: '4.9★',
                eta: 'Free sample board · visit in 3 days',
                badges: ['Permit ready', 'EV rebate paperwork', 'Boot covers'],
            },
            {
                id: 'bid-2',
                pro: 'Baja Builds & Repair',
                amount: '$560',
                rating: '4.92★',
                eta: 'On-site Thursday 8 AM',
                badges: ['Licensed + bonded', 'Milestone photos'],
            },
        ],
        stats: [{ label: 'Watchers', value: '12' }, { label: 'Bids', value: '3' }]
    },
    {
        id: 'req-2',
        title: 'Master bath tile repair',
        requester: 'David Chen',
        description: 'Grout is cracking in the shower. Need a pro to regrout and seal. Approx 60 sq ft.',
        budget: '$300 - $500',
        timeframe: 'ASAP',
        location: 'Mountain View',
        tags: ['Tile', 'Plumbing', 'Repair'],
        highlights: ['Small job', 'Cash payment'],
        bids: [
            {
                id: 'bid-3',
                pro: 'Baja Builds & Repair',
                amount: '$385',
                rating: '4.92★',
                eta: 'Starts tomorrow, 1-day job',
                badges: ['Licensed + bonded', 'On-time streak'],
            },
        ],
        stats: [{ label: 'Watchers', value: '5' }, { label: 'Bids', value: '1' }]
    }
]
