import { motion } from 'framer-motion'
import { TrendingUp, Clock, DollarSign, Calendar, ChevronRight } from 'lucide-react'

export function OpsDashboard() {
    const stats = [
        { label: 'Win Rate', value: '68%', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50' },
        { label: 'Avg Response', value: '12m', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
        { label: 'This Month', value: '$4.2k', icon: DollarSign, color: 'text-purple-500', bg: 'bg-purple-50' },
    ]

    const upcoming = [
        { id: 1, title: 'EV Charger Install', client: 'Marisol Vega', time: 'Tomorrow, 9:00 AM', tag: 'Confirmed' },
        { id: 2, title: 'Panel Upgrade', client: 'David Chen', time: 'Fri, 2:00 PM', tag: 'Pending' },
    ]

    return (
        <div className="h-full overflow-y-auto bg-slate-50">
            <div className="p-6 pb-24">
                <header className="mb-8">
                    <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                    <p className="text-slate-500">Welcome back, Sunset Electric</p>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                    {stats.map((stat) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center"
                        >
                            <div className={`w-10 h-10 rounded-full ${stat.bg} flex items-center justify-center mb-2`}>
                                <stat.icon size={20} className={stat.color} />
                            </div>
                            <span className="text-lg font-bold text-slate-900">{stat.value}</span>
                            <span className="text-xs text-slate-500">{stat.label}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Upcoming Jobs */}
                <section className="mb-8">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-bold text-slate-900">Upcoming Jobs</h2>
                        <button className="text-blue-600 text-sm font-medium">See all</button>
                    </div>
                    <div className="space-y-3">
                        {upcoming.map((job, i) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                                        <Calendar size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900">{job.title}</h3>
                                        <p className="text-sm text-slate-500">{job.time}</p>
                                    </div>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full font-medium ${job.tag === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                                    }`}>
                                    {job.tag}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Quick Actions */}
                <section>
                    <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h2>
                    <div className="space-y-2">
                        {['Update Availability', 'Edit Service Area', 'Manage Crew'].map((action, i) => (
                            <button
                                key={action}
                                className="w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between text-slate-700 font-medium hover:bg-slate-50 transition-colors"
                            >
                                {action}
                                <ChevronRight size={20} className="text-slate-400" />
                            </button>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}
