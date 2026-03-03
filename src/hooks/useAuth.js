import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useAuth() {
  const [session, setSession] = useState(null)
  const [userPersona, setUserPersona] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return
    }

    let mounted = true

    const loadSession = async () => {
      try {
        const { data } = await supabase.auth.getSession()
        if (mounted) {
          setSession(data.session)
          setUserPersona(data.session?.user?.user_metadata?.persona ?? null)
        }
      } catch (error) {
        console.error('Error loading session:', error)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadSession()

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      if (mounted) {
        setSession(newSession)
        setUserPersona(newSession?.user?.user_metadata?.persona ?? null)
        setLoading(false)
      }
    })

    return () => {
      mounted = false
      listener?.subscription?.unsubscribe?.()
    }
  }, [])

  const signOut = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
  }

  return {
    session,
    userPersona,
    loading,
    signOut,
    isAuthenticated: !!session,
    isPro: userPersona === 'pro',
    isHomeowner: userPersona === 'homeowner',
  }
}
