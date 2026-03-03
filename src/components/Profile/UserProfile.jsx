import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { motion } from 'framer-motion'
import { User, Mail, Phone, MapPin, Shield, LogOut, ChevronRight, Camera } from 'lucide-react'

export function UserProfile() {
    const { session, signOut, isPro } = useAuth()
    const [isEditing, setIsEditing] = useState(false)

    const user = {
        name: session?.user?.user_metadata?.full_name || session?.user?.user_metadata?.business_name || 'User',
        email: session?.user?.email || '',
        phone: session?.user?.phone || '',
        location: session?.user?.user_metadata?.location || '',
        avatar: session?.user?.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80'
    }

    return (
        <div className="h-full overflow-y-auto bg-slate-50">
            <div className="p-6 pb-24">
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-slate-900">Profile</h1>
                    <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="text-blue-600 font-medium text-sm"
                    >
                        {isEditing ? 'Done' : 'Edit'}
                    </button>
                </header>

                {/* Avatar Section */}
                <div className="flex flex-col items-center mb-8">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
                            <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
                        </div>
                        <button className="absolute bottom-0 right-0 p-2 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 transition-colors">
                            <Camera size={16} />
                        </button>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 mt-4">{user.name}</h2>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wide mt-2">
                        {isPro ? 'Service Pro' : 'Homeowner'}
                    </span>
                </div>

                {/* Info List */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-6">
                    <div className="p-4 border-b border-slate-50 flex items-center gap-4">
                        <Mail size={20} className="text-slate-400" />
                        <div className="flex-1">
                            <p className="text-xs text-slate-400 uppercase font-bold">Email</p>
                            {isEditing ? (
                                <input
                                    type="email"
                                    inputMode="email"
                                    defaultValue={user.email}
                                    className="w-full font-medium text-slate-900 border-b border-blue-200 focus:border-blue-500 outline-none"
                                />
                            ) : (
                                <p className="text-slate-900">{user.email || 'No email set'}</p>
                            )}
                        </div>
                    </div>
                    <div className="p-4 border-b border-slate-50 flex items-center gap-4">
                        <Phone size={20} className="text-slate-400" />
                        <div className="flex-1">
                            <p className="text-xs text-slate-400 uppercase font-bold">Phone</p>
                            {isEditing ? (
                                <input
                                    type="tel"
                                    inputMode="tel"
                                    defaultValue={user.phone}
                                    className="w-full font-medium text-slate-900 border-b border-blue-200 focus:border-blue-500 outline-none"
                                />
                            ) : (
                                <p className="text-slate-900">{user.phone || 'No phone set'}</p>
                            )}
                        </div>
                    </div>
                    <div className="p-4 flex items-center gap-4">
                        <MapPin size={20} className="text-slate-400" />
                        <div className="flex-1">
                            <p className="text-xs text-slate-400 uppercase font-bold">Location</p>
                            {isEditing ? (
                                <input
                                    type="text"
                                    defaultValue={user.location}
                                    className="w-full font-medium text-slate-900 border-b border-blue-200 focus:border-blue-500 outline-none"
                                />
                            ) : (
                                <p className="text-slate-900">{user.location || 'No location set'}</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Settings Links */}
                <div className="space-y-3">
                    <button className="w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between text-slate-700 font-medium hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-3">
                            <Shield size={20} className="text-slate-400" />
                            <span>Privacy & Security</span>
                        </div>
                        <ChevronRight size={20} className="text-slate-400" />
                    </button>

                    <button
                        onClick={signOut}
                        className="w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between text-red-600 font-medium hover:bg-red-50 transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <LogOut size={20} />
                            <span>Sign Out</span>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    )
}
