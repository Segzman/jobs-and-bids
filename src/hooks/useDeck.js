import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'
import { normalizeRequestRow, normalizeProRow, aggregateReviews, buildId } from '../utils/data'

import { seedServicePros, seedRequests, seedReviews } from '../utils/seedData'

export function useDeck(type) { // type: 'requests' | 'pros'
    const [cards, setCards] = useState([])
    const [activeIndex, setActiveIndex] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [history, setHistory] = useState([]) // Keep track of swipes for undo/stats

    const activeCard = cards[activeIndex]
    const nextCard = cards[activeIndex + 1]
    const isFinished = activeIndex >= cards.length

    const fetchDeck = useCallback(async () => {
        setLoading(true)
        try {
            let data = []
            let fetchError = null

            if (supabase) {
                const table = type === 'requests' ? 'job_requests' : 'service_pros'
                const result = await supabase.from(table).select('*')
                data = result.data
                fetchError = result.error

                // Aggregated rating/review counts — every number shown comes
                // from the `pro_rating_summary` view, not a static default.
                if (type === 'pros' && data && !fetchError) {
                    const summary = await supabase
                        .from('pro_rating_summary')
                        .select('pro_id, avg_rating, review_count')
                    if (!summary.error && summary.data) {
                        const byPro = Object.fromEntries(summary.data.map(row => [row.pro_id, row]))
                        data = data.map(row => {
                            const agg = byPro[row.id]
                            if (!agg) return row
                            return {
                                ...row,
                                rating: Math.round(Number(agg.avg_rating) * 100) / 100,
                                reviews: Number(agg.review_count),
                            }
                        })
                    }
                }
            }

            // Fallback to seed data if no Supabase or empty data
            if (!data || data.length === 0 || fetchError) {
                console.log('Using seed data for deck:', type)
                data = type === 'requests' ? seedRequests : seedServicePros
                if (type === 'pros') data = aggregateReviews(data, seedReviews)
            }

            const normalized = data.map(row =>
                type === 'requests' ? normalizeRequestRow(row) : normalizeProRow(row)
            )

            setCards(normalized)
        } catch (err) {
            setError(err.message)
            // Final fallback
            const fallbackData = type === 'requests' ? seedRequests : seedServicePros
            setCards(fallbackData.map(row => type === 'requests' ? normalizeRequestRow(row) : normalizeProRow(row)))
        } finally {
            setLoading(false)
        }
    }, [type])

    useEffect(() => {
        fetchDeck()
    }, [fetchDeck])

    // Supabase realtime: a new job_request or service_pro insert refreshes
    // the deck live. Skeleton is inert in seeded/offline mode.
    useEffect(() => {
        if (!supabase) return undefined

        const table = type === 'requests' ? 'job_requests' : 'service_pros'
        const channel = supabase
            .channel(`deck-${type}`)
            .on(
                'postgres_changes',
                { event: 'INSERT', schema: 'public', table },
                () => fetchDeck()
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [supabase, type, fetchDeck])

    const swipe = useCallback(async (direction, card) => {
        // Optimistic update
        setActiveIndex(prev => prev + 1)
        setHistory(prev => [...prev, { card, direction, timestamp: Date.now() }])

        if (!supabase) return

        try {
            // Persist swipe
            await supabase.from('swipe_events').insert([{
                session_id: localStorage.getItem('jobs_and_bids_session') || 'anon',
                deck: type,
                action: direction,
                card_id: card.id,
                card_title: card.title,
                created_at: new Date().toISOString()
            }])
        } catch (err) {
            console.error('Failed to persist swipe:', err)
        }
    }, [type])

    return {
        cards,
        activeCard,
        nextCard,
        activeIndex,
        isFinished,
        loading,
        error,
        swipe
    }
}
