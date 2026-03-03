import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Trash2, Calendar, DollarSign, FileText, X } from 'lucide-react'

export function InvoiceBuilder({ client, onSave, onCancel, type = 'invoice' }) {
    const [items, setItems] = useState([{ id: 1, description: '', price: '' }])
    const [dueDate, setDueDate] = useState('')

    const addItem = () => {
        setItems([...items, { id: Date.now(), description: '', price: '' }])
    }

    const removeItem = (id) => {
        setItems(items.filter(i => i.id !== id))
    }

    const updateItem = (id, field, value) => {
        setItems(items.map(i => i.id === id ? { ...i, [field]: value } : i))
    }

    const total = items.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0)

    const handleSubmit = (e) => {
        e.preventDefault()
        onSave({
            items,
            total,
            dueDate,
            type,
            clientId: client.id,
            status: 'sent',
            date: new Date().toISOString()
        })
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            className="fixed inset-0 bg-white z-50 flex flex-col"
        >
            <div className="h-16 border-b border-slate-100 flex items-center justify-between px-4 bg-white">
                <button onClick={onCancel} className="p-2 -ml-2 text-slate-400 hover:text-slate-600">
                    <X size={24} />
                </button>
                <h2 className="font-bold text-slate-900">New {type === 'invoice' ? 'Invoice' : 'Estimate'}</h2>
                <button
                    onClick={handleSubmit}
                    className="text-blue-600 font-bold text-sm"
                >
                    Send
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 bg-slate-50">
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 mb-4">
                    <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-50">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                            <span className="font-bold text-slate-500">{client.name[0]}</span>
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 uppercase font-bold">Bill To</p>
                            <p className="font-bold text-slate-900">{client.name}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                            <Calendar size={20} />
                        </div>
                        <div className="flex-1">
                            <label className="text-xs text-slate-400 uppercase font-bold block mb-1">
                                {type === 'invoice' ? 'Due Date' : 'Valid Until'}
                            </label>
                            <input
                                type="date"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                                className="w-full text-sm font-medium text-slate-900 outline-none bg-transparent"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-3 mb-24">
                    <h3 className="text-sm font-bold text-slate-400 uppercase ml-2">Line Items</h3>
                    {items.map((item, index) => (
                        <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100"
                        >
                            <div className="flex gap-3 mb-3">
                                <input
                                    type="text"
                                    placeholder="Description (e.g. Labor, Materials)"
                                    value={item.description}
                                    onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                                    className="flex-1 text-sm font-medium outline-none placeholder:text-slate-300"
                                    autoFocus={index === items.length - 1}
                                />
                                <button onClick={() => removeItem(item.id)} className="text-slate-300 hover:text-red-500">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                            <div className="flex items-center gap-2">
                                <DollarSign size={16} className="text-slate-400" />
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    value={item.price}
                                    onChange={(e) => updateItem(item.id, 'price', e.target.value)}
                                    className="flex-1 text-lg font-bold text-slate-900 outline-none placeholder:text-slate-200"
                                />
                            </div>
                        </motion.div>
                    ))}

                    <button
                        onClick={addItem}
                        className="w-full py-3 rounded-xl border-2 border-dashed border-slate-200 text-slate-400 font-medium flex items-center justify-center gap-2 hover:border-blue-300 hover:text-blue-500 transition-colors"
                    >
                        <Plus size={20} />
                        Add Item
                    </button>
                </div>
            </div>

            <div className="bg-white border-t border-slate-100 p-4 pb-safe">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-slate-500 font-medium">Total Amount</span>
                    <span className="text-2xl font-bold text-slate-900">${total.toFixed(2)}</span>
                </div>
            </div>
        </motion.div>
    )
}
