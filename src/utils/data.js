export const buildId = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 9)}`

// Mirror of the pro_rating_summary Supabase view for seeded data:
// avg rating + review count always come from reviews, never a default.
export const aggregateReviews = (rows = [], reviews = []) => {
    const byPro = new Map()
    reviews.forEach((review) => {
        const list = byPro.get(review.pro_id) ?? []
        list.push(Number(review.rating) || 0)
        byPro.set(review.pro_id, list)
    })
    return rows.map((row) => {
        const list = byPro.get(row.id) ?? byPro.get(row.pro_id)
        if (!list || list.length === 0) return row
        const avg = list.reduce((sum, val) => sum + val, 0) / list.length
        return {
            ...row,
            rating: Math.round(avg * 100) / 100,
            reviews: list.length,
        }
    })
}

export const toArray = (value, fallback = []) => {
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

export const toObjectArray = (value, fallback = []) =>
    toArray(value, fallback)
        .map((item, index) =>
            typeof item === 'object' && item !== null
                ? item
                : { label: String(item ?? `Item ${index + 1}`), value: '' },
        )
        .filter((entry) => entry.label || entry.value)

export const toWorkSamples = (value) =>
    toArray(value)
        .map((sample, index) => ({
            id: sample?.id ?? buildId(`sample-${index}`),
            title: sample?.title ?? `Project ${index + 1}`,
            description: sample?.description ?? 'Scope coming soon.',
            scope: sample?.scope ?? sample?.location ?? '',
            image: sample?.image ?? sample?.photo ?? '',
        }))
        .filter((sample) => sample.title || sample.description || sample.image)

export const toUpgradeList = (value, fallback = []) =>
    toArray(value, fallback).map((entry, index) =>
        typeof entry === 'object' && entry !== null
            ? entry
            : { label: String(entry ?? `Upgrade ${index + 1}`), detail: '' },
    )

export const normalizeRequestRow = (row = {}) => {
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

export const normalizeProRow = (row = {}) => {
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
