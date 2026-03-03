import { motion } from 'framer-motion'
import { Calendar, Clock, CheckCircle, AlertCircle, ChevronRight, FileText, DollarSign } from 'lucide-react'

export function JobManager({ jobs = [], invoices = [] }) {
    console.log('JobManager rendering with:', { jobs, invoices })
    // Use props instead of hardcoded data
    const activeJobs = jobs.length > 0 ? jobs : [
        { id: 1, client: 'Marisol Vega', title: 'EV Charger Install', status: 'In Progress', date: 'Oct 24', amount: '$1,200', nextStep: 'Final Inspection' },
        { id: 2, client: 'David Chen', title: 'Panel Upgrade', status: 'Scheduled', date: 'Oct 28', amount: '$3,500', nextStep: 'Material Pickup' },
        { id: 3, client: 'Sarah Jones', title: 'Outlet Repair', status: 'Pending', date: 'Nov 02', amount: '$250', nextStep: 'Send Estimate' },
    ]

    const recentInvoices = invoices.length > 0 ? invoices : [
        { id: 101, client: 'Marisol Vega', amount: '$600.00', status: 'Paid', date: 'Oct 15' },
        { id: 102, client: 'Kai Romero', amount: '$1,200.00', status: 'Overdue', date: 'Oct 01' },
    ]

    return (
        <div className="h-full overflow-y-auto bg-slate-50 p-4 pb-24">
            <header className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Job Manager</h1>
                <p className="text-slate-500">Track your active projects</p>
            </header>

            {/* Active Jobs */}
            <section className="mb-8">
                <h2 className="text-sm font-bold text-slate-400 uppercase mb-3 ml-1">Active Projects</h2>
                <div className="space-y-3">
                    {activeJobs.map((job, i) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h3 className="font-bold text-slate-900">{job.title}</h3>
                                    <p className="text-sm text-slate-500">{job.client}</p>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${job.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                                    job.status === 'Scheduled' ? 'bg-green-100 text-green-700' :
                                        'bg-amber-100 text-amber-700'
                                    }`}>
                                    {job.status}
                                </span>
                            </div>

                            <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                                <div className="flex items-center gap-1">
                                    <Calendar size={14} />
                                    <span>{job.date}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <DollarSign size={14} />
                                    <span>{job.amount}</span>
                                </div>
                            </div>

                            <div className="pt-3 border-t border-slate-50 flex justify-between items-center">
                                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                    <AlertCircle size={14} className="text-blue-500" />
                                    Next: {job.nextStep}
                                </div>
                                <ChevronRight size={16} className="text-slate-300" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Recent Invoices */}
            <section>
                <div className="flex justify-between items-center mb-3 ml-1">
                    <h2 className="text-sm font-bold text-slate-400 uppercase">Recent Invoices</h2>
                    <button className="text-blue-600 text-xs font-bold">View All</button>
                </div>
                <div className="space-y-3">
                    {recentInvoices.map((inv, i) => (
                        <div key={inv.id} className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${inv.status === 'Paid' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                                    }`}>
                                    <FileText size={18} />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900">{inv.client}</p>
                                    <p className="text-xs text-slate-500">{inv.date}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-slate-900">{inv.amount}</p>
                                <span className={`text-xs font-bold ${inv.status === 'Paid' ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {inv.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
