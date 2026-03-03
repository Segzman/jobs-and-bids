import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'
import { normalizeRequestRow, normalizeProRow, buildId } from '../utils/data'

import { seedServicePros, seedRequests } from '../utils/seedData'

export function useDeck(type) { // type: 'requests' | 'pros'
    const [cards, setCards] = useState([])
    const [activeIndex, setActiveIndex] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [history, setHistory] = useState([]) // Keep track of swipes for undo/stats

    const activeCard = cards[activeIndex]
    const nextCard = cards[activeIndex + 1]
    const isFinished = activeIndex >= cards.length

    useEffect(() => {
        const fetchDeck = async () => {
            setLoading(true)
            try {
                let data = []
                let fetchError = null

                if (supabase) {
                    const table = type === 'requests' ? 'job_requests' : 'service_pros'
                    const result = await supabase.from(table).select('*')
                    data = result.data
                    fetchError = result.error
                }

                // Fallback to seed data if no Supabase or empty data
                if (!data || data.length === 0 || fetchError) {
                    console.log('Using seed data for deck:', type)
                    data = type === 'requests' ? seedRequests : seedServicePros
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
        }

        fetchDeck()
    }, [type])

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
