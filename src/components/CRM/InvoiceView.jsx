import { motion } from 'framer-motion'
import { CheckCircle, Clock, FileText, X } from 'lucide-react'

export function InvoiceView({ invoice, onClose }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <FileText size={20} className="text-blue-600" />
                            <span className="font-bold text-slate-900 uppercase tracking-wide text-sm">
                                {invoice.type === 'estimate' ? 'Estimate' : 'Invoice'}
                            </span>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900">${invoice.total.toFixed(2)}</h2>
                    </div>
                    <button onClick={onClose} className="p-2 bg-white rounded-full shadow-sm text-slate-400 hover:text-slate-600">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-slate-400 uppercase font-bold mb-1">Status</p>
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${invoice.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                }`}>
                                {invoice.status === 'paid' ? <CheckCircle size={12} /> : <Clock size={12} />}
                                {invoice.status.toUpperCase()}
                            </span>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-slate-400 uppercase font-bold mb-1">Date</p>
                            <p className="font-medium text-slate-900">
                                {new Date(invoice.date).toLocaleDateString()}
                            </p>
                        </div>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400 uppercase font-bold mb-3">Items</p>
                        <div className="space-y-3">
                            {invoice.items.map((item, i) => (
                                <div key={i} className="flex justify-between items-start py-2 border-b border-slate-50 last:border-0">
                                    <span className="text-slate-700 font-medium">{item.description}</span>
                                    <span className="text-slate-900 font-bold">${parseFloat(item.price).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all">
                        {invoice.type === 'estimate' ? 'Accept Estimate' : 'Pay Invoice'}
                    </button>
                </div>
            </div>
        </motion.div>
    )
}
