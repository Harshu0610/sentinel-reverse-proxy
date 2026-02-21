import React, { useState, useEffect } from 'react';
import StatsGrid from '../components/StatsGrid';
import LiveTerminal from '../components/LiveTerminal';
import api from '../api/axios.instance';

export default function Dashboard() {
    const [routes, setRoutes] = useState([]);
    const stats = [
        { label: 'Active Routes', value: routes.length, trend: 'up', change: '+2' },
        { label: 'Total Requests', value: '1.2k', trend: 'up', change: '12%' },
        { label: 'Avg Latency', value: '45ms', trend: 'down', change: '-5ms' }
    ];

    useEffect(() => {
        api.get('/routes').then(res => setRoutes(res.data));
    }, []);

    return (
        <div className="min-h-screen bg-slate-950 text-white p-8">
            <header className="mb-10 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                        Proxy Mission Control
                    </h1>
                    <p className="text-slate-400">Enterprise Reverse Proxy Gateway</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded-lg font-semibold transition-all shadow-lg shadow-blue-900/20">
                    + New Route
                </button>
            </header>

            <StatsGrid stats={stats} />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
                    <h2 className="text-xl font-semibold mb-4">Active Traffic</h2>
                    <LiveTerminal />
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                    <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                    <div className="space-y-4">
                        <button className="w-full py-3 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors">Flush Redis Cache</button>
                        <button className="w-full py-3 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors">Download Logs</button>
                    </div>
                </div>
            </div>
        </div>
    );
}