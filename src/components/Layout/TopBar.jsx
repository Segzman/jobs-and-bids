export function TopBar({ activeTab, onTabChange }) {
    return (
        <div className="h-14 flex items-center justify-between px-4 bg-white border-b border-slate-100 sticky top-0 z-50">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500" />

            <div className="flex gap-6">
                <button
                    onClick={() => onTabChange('feed')}
                    className={`text-lg font-bold transition-colors ${activeTab === 'feed' ? 'text-blue-600' : 'text-slate-300'}`}
                >
                    Discover
                </button>
                <button
                    onClick={() => onTabChange('messages')}
                    className={`text-lg font-bold transition-colors ${activeTab === 'messages' ? 'text-blue-600' : 'text-slate-300'}`}
                >
                    Matches
                </button>
            </div>

            <div className="w-8 h-8 flex items-center justify-center text-slate-400">
                ⚙️
            </div>
        </div>
    )
}
