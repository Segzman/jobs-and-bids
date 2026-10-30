import { motion, useMotionValue, useTransform, useAnimation } from 'framer-motion'
import { useState } from 'react'

export function SwipeCard({ data, onSwipe, isFront, isNext }) {
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const rotate = useTransform(x, [-200, 200], [-15, 15])
    const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0])
    const scale = useTransform(x, [-200, 0, 200], [0.9, 1, 0.9]) // Subtle shrink on drag

    // Stamp opacity
    const likeOpacity = useTransform(x, [20, 150], [0, 1])
    const nopeOpacity = useTransform(x, [-20, -150], [0, 1])

    const controls = useAnimation()
    const [exitX, setExitX] = useState(0)

    const handleDragEnd = async (event, info) => {
        const offset = info.offset.x
        const velocity = info.velocity.x

        if (offset > 100 || velocity > 500) {
            setExitX(500)
            onSwipe('right')
        } else if (offset < -100 || velocity < -500) {
            setExitX(-500)
            onSwipe('left')
        } else {
            controls.start({ x: 0, y: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } })
        }
    }

    if (!data) return null

    // Styles for front vs back card
    const cardStyle = isFront ? {
        x, y, rotate, opacity, scale, zIndex: 10
    } : {
        scale: 0.95, y: 10, zIndex: 5, opacity: 0.5 // Dimmed background card
    }

    return (
        <motion.div
            style={cardStyle}
            drag={isFront ? 'x' : false}
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            onDragEnd={handleDragEnd}
            animate={controls}
            initial={isFront ? { scale: 1 } : { scale: 0.95, y: 10 }}
            exit={{ x: exitX, opacity: 0, transition: { duration: 0.2 } }}
            className="absolute top-0 left-0 right-0 mx-auto h-full w-full max-w-[90%] md:max-w-sm bg-white rounded-3xl shadow-xl overflow-hidden cursor-grab active:cursor-grabbing border border-slate-100 select-none"
        >
            {/* Stamps */}
            {isFront && (
                <>
                    <motion.div
                        style={{ opacity: likeOpacity }}
                        className="absolute top-8 left-8 z-20 border-4 border-green-500 text-green-500 rounded-lg px-4 py-2 text-3xl font-black uppercase -rotate-12 tracking-widest bg-white/20 backdrop-blur-sm"
                    >
                        LIKE
                    </motion.div>
                    <motion.div
                        style={{ opacity: nopeOpacity }}
                        className="absolute top-8 right-8 z-20 border-4 border-red-500 text-red-500 rounded-lg px-4 py-2 text-3xl font-black uppercase rotate-12 tracking-widest bg-white/20 backdrop-blur-sm"
                    >
                        NOPE
                    </motion.div>
                </>
            )}

            {/* Image / Header */}
            <div className="h-3/5 relative bg-slate-200">
                {data.coverImage ? (
                    <img src={data.coverImage} alt="Cover" className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
                        <span className="text-4xl">🏠</span>
                    </div>
                )}
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 pt-20 text-white">
                    <h2 className="text-3xl font-bold leading-tight">{data.title}</h2>
                    <p className="text-white/90 font-medium mt-1">{data.owner || data.requester}</p>
                </div>
            </div>

            {/* Body */}
            <div className="p-6 h-2/5 flex flex-col justify-between bg-white">
                <div>
                    <div className="flex flex-wrap gap-2 mb-3">
                        {(data.tags || data.specialties || []).slice(0, 3).map(tag => (
                            <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wide">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <p className="text-slate-600 leading-relaxed line-clamp-3">
                        {data.description}
                    </p>
                    {(data.bids || []).length > 0 && (
                        <div className="mt-3 space-y-2">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Top bids</p>
                            {data.bids.slice(0, 2).map(bid => (
                                <div key={bid.id} className="flex flex-wrap items-center gap-2 bg-slate-50 rounded-xl px-3 py-2">
                                    <span className="text-sm font-bold text-slate-800">{bid.amount || 'Open bid'}</span>
                                    {bid.rating && <span className="text-xs text-slate-500">{bid.rating}</span>}
                                    {bid.eta && (
                                        <span className="text-xs font-medium text-blue-600 bg-blue-50 rounded-full px-2 py-0.5">
                                            {bid.eta}
                                        </span>
                                    )}
                                    {(bid.badges || []).map(badge => (
                                        <span key={badge} className="text-xs text-slate-500 bg-white border border-slate-100 rounded-full px-2 py-0.5">
                                            {badge}
                                        </span>
                                    ))}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex justify-between items-end border-t border-slate-100 pt-4 mt-2">
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            {data.budget ? 'Budget' : 'Rate'}
                        </span>
                        <div className="text-lg font-bold text-slate-800">
                            {data.budget || data.minBid}
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            {data.timeframe ? 'When' : 'Rating'}
                        </span>
                        <div className="text-lg font-bold text-slate-800">
                            {data.timeframe || `${data.rating}★`}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
