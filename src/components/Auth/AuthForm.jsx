import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { motion } from 'framer-motion'

export function AuthForm({ onSuccess }) {
    const [view, setView] = useState('signIn') // 'signIn' | 'signUp'
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [successMsg, setSuccessMsg] = useState(null)
    const [persona, setPersona] = useState('pro') // 'pro' | 'homeowner'
    const [creds, setCreds] = useState({
        email: '',
        password: '',
        business: '',
    })

    const isSignUp = view === 'signUp'

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!supabase) return
        setLoading(true)
        setError(null)
        setSuccessMsg(null)

        try {
            if (isSignUp) {
                if (persona === 'pro' && !creds.business) {
                    throw new Error('Business name required for pro accounts.')
                }
                const { error: signUpError } = await supabase.auth.signUp({
                    email: creds.email,
                    password: creds.password,
                    options: {
                        data: {
                            business_name: persona === 'pro' ? creds.business : undefined,
                            persona,
                        },
                    },
                })
                if (signUpError) throw signUpError
                setSuccessMsg('Check your inbox to confirm your account.')
            } else {
                const { data, error: signInError } = await supabase.auth.signInWithPassword({
                    email: creds.email,
                    password: creds.password,
                })
                if (signInError) throw signInError

                // Update persona if missing or changed (optional logic from original app)
                if (data?.user) {
                    // We could update metadata here if needed, but usually sign-in just reads it.
                    // The original app had logic to update persona on sign-in if set.
                    // For now, we'll assume the user keeps their persona.
                }
                if (onSuccess) onSuccess()
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (field, value) => {
        setCreds((prev) => ({ ...prev, [field]: value }))
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md p-8 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 mx-4"
        >
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-slate-800">
                    {isSignUp ? 'Create Account' : 'Welcome Back'}
                </h2>
                <p className="text-slate-500 text-sm mt-2">
                    {isSignUp ? 'Join the network' : 'Login to continue'}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                {isSignUp && (
                    <div className="grid grid-cols-2 gap-3 mb-6">
                        <button
                            type="button"
                            onClick={() => setPersona('homeowner')}
                            className={`p-3 rounded-xl text-sm font-medium transition-all ${persona === 'homeowner'
                                ? 'bg-blue-600 text-white shadow-lg scale-105'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            🏠 Homeowner
                        </button>
                        <button
                            type="button"
                            onClick={() => setPersona('pro')}
                            className={`p-3 rounded-xl text-sm font-medium transition-all ${persona === 'pro'
                                ? 'bg-blue-600 text-white shadow-lg scale-105'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            🛠️ Service Pro
                        </button>
                    </div>
                )}

                <div className="space-y-3">
                    <input
                        type="email"
                        inputMode="email"
                        placeholder="Email address"
                        value={creds.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={creds.password}
                        onChange={(e) => handleChange('password', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        required
                    />
                    {isSignUp && persona === 'pro' && (
                        <input
                            type="text"
                            autoCapitalize="words"
                            placeholder="Business Name"
                            value={creds.business}
                            onChange={(e) => handleChange('business', e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                            required
                        />
                    )}
                </div>

                {error && (
                    <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm text-center">
                        {error}
                    </div>
                )}

                {successMsg && (
                    <div className="p-3 rounded-lg bg-green-50 text-green-600 text-sm text-center">
                        {successMsg}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-blue-600 text-white font-bold shadow-lg shadow-blue-200 hover:shadow-xl hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? 'Working...' : isSignUp ? 'Create Account' : 'Sign In'}
                </button>

                <div className="text-center mt-6">
                    <button
                        type="button"
                        onClick={() => setView(isSignUp ? 'signIn' : 'signUp')}
                        className="text-sm text-slate-500 hover:text-blue-600 font-medium transition-colors"
                    >
                        {isSignUp ? 'Already have an account? Log in' : 'New here? Create account'}
                    </button>
                </div>

                {!supabase && (
                    <div className="mt-6 border-t border-slate-100 pt-5 text-center space-y-3">
                        <p className="text-xs text-slate-400">No Supabase configured: explore with seed data</p>
                        <div className="flex gap-3">
                            {[['homeowner', 'Demo as Homeowner'], ['pro', 'Demo as Pro']].map(([p, label]) => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => {
                                        localStorage.setItem('jb-demo-persona', p)
                                        window.dispatchEvent(new Event('jb-demo'))
                                    }}
                                    className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:border-blue-300 hover:text-blue-600 transition-colors"
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </form>
        </motion.div>
    )
}
