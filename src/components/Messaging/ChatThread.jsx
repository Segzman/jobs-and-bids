import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, FileText, DollarSign, X } from 'lucide-react'
import { InvoiceBuilder } from '../CRM/InvoiceBuilder'
import { InvoiceView } from '../CRM/InvoiceView'
import { supabase } from '../../lib/supabaseClient'

export function ChatThread({ thread, onBack, onSend, onLiveMessage, isPro }) {
    const [input, setInput] = useState('')
    const [showActions, setShowActions] = useState(false)
    const [showBuilder, setShowBuilder] = useState(null) // 'invoice' | 'estimate' | null
    const [viewInvoice, setViewInvoice] = useState(null)
    const scrollRef = useRef(null)

    // Live refs so the realtime callback never reads a closed-over prop
    const onLiveRef = useRef(onLiveMessage)
    onLiveRef.current = onLiveMessage
    const threadIdRef = useRef(thread?.id)
    threadIdRef.current = thread?.id

    // Supabase realtime: live message inserts for the open thread.
    // No-ops in seeded/offline mode (supabase client is null).
    useEffect(() => {
        if (!supabase || !thread?.id) return undefined

        const channel = supabase
            .channel(`chat-${thread.id}`)
            .on(
                'postgres_changes',
                { event: 'INSERT', schema: 'public', table: 'messages' },
                (payload) => onLiveRef.current(threadIdRef.current, payload.new)
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [supabase, thread?.id])

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [thread.messages])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!input.trim()) return
        onSend(input, 'text')
        setInput('')
    }

    const handleSendInvoice = (invoiceData) => {
        onSend(JSON.stringify(invoiceData), invoiceData.type)
        setShowBuilder(null)
        setShowActions(false)
    }

    const renderMessage = (msg) => {
        if (msg.type === 'invoice' || msg.type === 'estimate') {
            const data = typeof msg.text === 'string' ? JSON.parse(msg.text) : msg.text
            const isSelf = msg.from === 'self'

            return (
                <div
                    onClick={() => setViewInvoice(data)}
                    className={`max-w-[85%] p-4 rounded-2xl cursor-pointer transition-transform hover:scale-[1.02] ${isSelf
                            ? 'bg-blue-600 text-white rounded-tr-none'
                            : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none shadow-sm'
                        }`}
                >
                    <div className="flex items-center gap-3 mb-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isSelf ? 'bg-white/20' : 'bg-blue-50 text-blue-600'
                            }`}>
                            <FileText size={16} />
                        </div>
                        <div>
                            <p className="font-bold text-sm uppercase tracking-wide opacity-80">
                                {data.type === 'estimate' ? 'Estimate' : 'Invoice'}
                            </p>
                            <p className="font-bold text-lg">${data.total.toFixed(2)}</p>
                        </div>
                    </div>
                    <div className={`text-xs ${isSelf ? 'text-blue-100' : 'text-slate-500'}`}>
                        {data.items.length} items • {new Date(data.date).toLocaleDateString()}
                    </div>
                </div>
            )
        }

        return (
            <div
                className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${msg.from === 'self'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none shadow-sm'
                    }`}
            >
                {msg.text}
            </div>
        )
    }

    return (
        <div className="flex flex-col h-full bg-white relative">
            {/* Header */}
            <div className="h-16 flex items-center px-4 border-b border-slate-100 bg-white/95 backdrop-blur sticky top-0 z-10">
                <button
                    onClick={onBack}
                    className="mr-4 p-2 -ml-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50"
                >
                    ←
                </button>
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden mr-3">
                    {thread.avatar ? (
                        <img src={thread.avatar} alt={thread.name} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
                            {thread.name[0]}
                        </div>
                    )}
                </div>
                <div>
                    <h3 className="font-bold text-slate-900">{thread.name}</h3>
                    <span className="text-xs text-slate-500">{thread.job}</span>
                </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                {thread.messages.length === 0 ? (
                    <div className="text-center py-8 text-slate-400 text-sm">
                        This is the start of your conversation with {thread.name}.
                    </div>
                ) : (
                    thread.messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className={`flex ${msg.from === 'self' ? 'justify-end' : 'justify-start'}`}
                        >
                            {renderMessage(msg)}
                        </motion.div>
                    ))
                )}
            </div>

            {/* Actions Menu */}
            <AnimatePresence>
                {showActions && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute bottom-20 left-4 right-4 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-20"
                    >
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                onClick={() => setShowBuilder('estimate')}
                                className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-50 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                            >
                                <FileText size={24} className="mb-2" />
                                <span className="text-xs font-bold">Send Estimate</span>
                            </button>
                            <button
                                onClick={() => setShowBuilder('invoice')}
                                className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-50 hover:bg-green-50 hover:text-green-600 transition-colors"
                            >
                                <DollarSign size={24} className="mb-2" />
                                <span className="text-xs font-bold">Send Invoice</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-slate-100">
                <div className="flex gap-2">
                    {isPro && (
                        <button
                            type="button"
                            onClick={() => setShowActions(!showActions)}
                            className={`p-2 rounded-full transition-colors ${showActions ? 'bg-slate-100 text-slate-600' : 'text-slate-400 hover:bg-slate-50'
                                }`}
                        >
                            {showActions ? <X size={20} /> : <Plus size={20} />}
                        </button>
                    )}
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 px-4 py-2 bg-slate-100 rounded-full border-none focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="p-2 rounded-full bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                    >
                        <svg className="w-5 h-5 transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                    </button>
                </div>
            </form>

            {/* Modals */}
            <AnimatePresence>
                {showBuilder && (
                    <InvoiceBuilder
                        type={showBuilder}
                        client={{ id: thread.id, name: thread.name }}
                        onSave={handleSendInvoice}
                        onCancel={() => setShowBuilder(null)}
                    />
                )}
                {viewInvoice && (
                    <InvoiceView
                        invoice={viewInvoice}
                        onClose={() => setViewInvoice(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    )
}
