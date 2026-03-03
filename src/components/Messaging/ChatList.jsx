import { motion } from 'framer-motion'

export function ChatList({ threads, onSelect }) {
    if (!threads || threads.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 p-8 text-center">
                <span className="text-4xl mb-4">📭</span>
                <p className="text-lg font-medium text-slate-600">No matches yet</p>
                <p className="text-sm">Swipe right to start a conversation.</p>
            </div>
        )
    }

    return (
        <div className="h-full overflow-y-auto">
            <h2 className="text-xl font-bold p-4 sticky top-0 bg-white/95 backdrop-blur z-10 border-b border-slate-100">
                Messages
            </h2>
            <div className="divide-y divide-slate-50">
                {threads.map((thread, i) => (
                    <motion.button
                        key={thread.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => onSelect(thread.id)}
                        className="w-full p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors text-left"
                    >
                        <div className="relative">
                            <div className="w-14 h-14 rounded-full bg-slate-200 overflow-hidden">
                                {thread.avatar ? (
                                    <img src={thread.avatar} alt={thread.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 text-xl">
                                        {thread.name[0]}
                                    </div>
                                )}
                            </div>
                            {thread.unread && (
                                <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white" />
                            )}
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="font-bold text-slate-900 truncate">{thread.name}</h3>
                                <span className="text-xs text-slate-400 whitespace-nowrap ml-2">{thread.lastActive}</span>
                            </div>
                            <p className={`text-sm truncate ${thread.unread ? 'text-slate-900 font-medium' : 'text-slate-500'}`}>
                                {thread.lastMessage || 'New match! Say hello 👋'}
                            </p>
                        </div>
                    </motion.button>
                ))}
            </div>
        </div>
    )
}
