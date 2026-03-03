import { AnimatePresence } from 'framer-motion'
import { SwipeCard } from './SwipeCard'
import { Controls } from './Controls'

export function SwipeDeck({
    cards,
    activeCard,
    nextCard,
    onSwipe,
    loading,
    isFinished
}) {
    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="w-16 h-16 bg-slate-200 rounded-full mb-4" />
                    <div className="h-4 w-32 bg-slate-200 rounded" />
                </div>
            </div>
        )
    }

    if (isFinished || !activeCard) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-4xl mb-6">
                    🎉
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">All caught up!</h2>
                <p className="text-slate-500 max-w-xs">
                    You've seen everyone in your area. Check back later for new matches.
                </p>
            </div>
        )
    }

    const handleControlAction = (action) => {
        if (action === 'like') onSwipe('right', activeCard)
        if (action === 'nope') onSwipe('left', activeCard)
        if (action === 'rewind') alert('Rewind feature coming soon!')
        if (action === 'super') alert('Super Like feature coming soon!')
        if (action === 'boost') alert('Boost feature coming soon!')
    }

    return (
        <div className="flex-1 flex flex-col h-full w-full relative overflow-hidden">
            <div className="flex-1 relative w-full px-4 py-6 flex items-center justify-center">
                <AnimatePresence>
                    {/* Next Card (Background) */}
                    {nextCard && (
                        <SwipeCard
                            key={nextCard.id}
                            data={nextCard}
                            isFront={false}
                        />
                    )}

                    {/* Active Card (Foreground) */}
                    <SwipeCard
                        key={activeCard.id}
                        data={activeCard}
                        onSwipe={(dir) => onSwipe(dir, activeCard)}
                        isFront={true}
                    />
                </AnimatePresence>
            </div>

            <div className="pb-6 px-4">
                <Controls onAction={handleControlAction} />
            </div>
        </div>
    )
}
