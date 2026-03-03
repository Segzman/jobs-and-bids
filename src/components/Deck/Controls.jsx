import { motion } from 'framer-motion'

const buttons = [
    { id: 'rewind', icon: '↺', color: 'text-yellow-500', bg: 'bg-white', size: 'small' },
    { id: 'nope', icon: '✕', color: 'text-red-500', bg: 'bg-white', size: 'large' },
    { id: 'super', icon: '★', color: 'text-blue-500', bg: 'bg-white', size: 'small' },
    { id: 'like', icon: '♥', color: 'text-green-500', bg: 'bg-white', size: 'large' },
    { id: 'boost', icon: '⚡', color: 'text-purple-500', bg: 'bg-white', size: 'small' },
]

export function Controls({ onAction }) {
    return (
        <div className="flex items-center justify-center gap-4 py-4 w-full max-w-sm mx-auto">
            {buttons.map((btn) => (
                <motion.button
                    key={btn.id}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onAction(btn.id)}
                    className={`
            flex items-center justify-center rounded-full shadow-lg border border-slate-100
            ${btn.size === 'large' ? 'w-16 h-16 text-3xl' : 'w-12 h-12 text-xl'}
            ${btn.color} ${btn.bg}
          `}
                >
                    {btn.icon}
                </motion.button>
            ))}
        </div>
    )
}
