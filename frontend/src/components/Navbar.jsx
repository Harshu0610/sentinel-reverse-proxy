import React from 'react';
import { Activity, ShieldCheck, Server, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-8">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-blue-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
                            <ShieldCheck className="text-white" size={20} />
                        </div>
                        <span className="font-bold text-xl tracking-tight">Sentinel<span className="text-blue-500">Proxy</span></span>
                    </Link>
                    
                    <div className="hidden md:flex gap-6 text-sm font-medium text-slate-400">
                        <Link to="/" className="hover:text-white transition-colors">Dashboard</Link>
                        <Link to="/routes" className="hover:text-white transition-colors">Route Manager</Link>
                        <Link to="/analytics" className="hover:text-white transition-colors">Analytics</Link>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-xs font-mono text-emerald-500 uppercase tracking-widest">Gateway Active</span>
                    </div>
                    <button className="text-slate-400 hover:text-white transition-colors">
                        <LogOut size={20} />
                    </button>
                </div>
            </div>
        </nav>
    );
}