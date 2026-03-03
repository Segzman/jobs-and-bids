import { Flame, MessageSquare, LayoutDashboard, User } from 'lucide-react'

export function BottomNav({ activeTab, onTabChange, isPro }) {
    const tabs = [
        { id: 'feed', icon: Flame, label: 'Swipe' },
        { id: 'messages', icon: MessageSquare, label: 'Chat' },
        { id: 'ops', icon: LayoutDashboard, label: 'Ops', hidden: !isPro },
        { id: 'account', icon: User, label: 'Profile' },
    ].filter(tab => !tab.hidden)

    return (
        <div className="h-16 bg-white border-t border-slate-100 flex items-center justify-around px-2 pb-safe z-50 relative">
            {tabs.map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                return (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`flex flex-col items-center justify-center w-16 h-full transition-all duration-200 ${isActive ? 'text-blue-600 scale-110' : 'text-slate-400 hover:text-slate-600'
                            }`}
                    >
                        <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                        <span className="text-[10px] font-medium mt-1">{tab.label}</span>
                    </button>
                )
            })}
        </div>
    )
}
