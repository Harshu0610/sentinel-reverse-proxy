import { useState } from 'react';

export default function RouteModal({ isOpen, onClose, onSave }) {
    const [form, setForm] = useState({ name: '', prefix: '', targetUrl: '' });

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl p-6 shadow-2xl">
                <h2 className="text-xl font-bold text-white mb-4">Register New Route</h2>
                <div className="space-y-4">
                    <input 
                        className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500"
                        placeholder="Friendly Name (e.g. Billing API)"
                        onChange={e => setForm({...form, name: e.target.value})}
                    />
                    <input 
                        className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-white"
                        placeholder="Path Prefix (e.g. billing)"
                        onChange={e => setForm({...form, prefix: e.target.value})}
                    />
                    <input 
                        className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-white"
                        placeholder="Target URL (e.g. http://10.0.0.5:3000)"
                        onChange={e => setForm({...form, targetUrl: e.target.value})}
                    />
                </div>
                <div className="flex justify-end gap-3 mt-6">
                    <button onClick={onClose} className="px-4 py-2 text-slate-400 hover:text-white">Cancel</button>
                    <button 
                        onClick={() => onSave(form)}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold transition-all"
                    >
                        Deploy Route
                    </button>
                </div>
            </div>
        </div>
    );
}