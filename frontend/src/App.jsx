import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:9500/api/routes';

function App() {
  const [routes, setRoutes] = useState([]);
  const [formData, setFormData] = useState({ prefix: '', targetUrl: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('OPERATIONAL');

  const fetchRoutes = async () => {
    try {
      const res = await axios.get(API_BASE);
      setRoutes(res.data);
      setStatus('OPERATIONAL');
    } catch (err) {
      setStatus('LOST COMM');
    }
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(API_BASE, formData);
      setFormData({ prefix: '', targetUrl: '' });
      fetchRoutes();
    } catch (err) {
      alert('DEPLOYMENT FAILED – PREFIX CONFLICT / CONTACT ENGINEER');
    } finally {
      setLoading(false);
    }
  };

  const deleteRoute = async (id) => {
    if (window.confirm('⚠️ CONFIRM DECOMMISSION OF ENDPOINT? THIS ACTION IS LOGGED.')) {
      await axios.delete(`${API_BASE}/${id}`);
      fetchRoutes();
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e3dac9] font-mono selection:bg-amber-700/70">
      {/* INDUSTRIAL HEADER – steel & rivets */}
      <nav className="sticky top-0 z-50 border-b border-amber-900/60 bg-[#111] shadow-[0_10px_30px_-10px_black]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* left – logo with rotating gear symbol */}
          <div className="flex items-center gap-4">
            <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-br from-amber-700 to-amber-900 rounded-md border border-amber-500/50 shadow-[0_0_12px_#b45309]">
              <span className="text-2xl font-black text-white drop-shadow-[0_2px_2px_black]">⛭</span>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full border border-black animate-pulse"></span>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-[0.3em] text-amber-400 uppercase drop-shadow-[0_2px_2px_black]">
                SENTINEL<span className="text-amber-700 ml-2 text-xs align-top">v3.0</span>
              </h1>
              <div className="flex items-center gap-1 text-[9px] text-amber-600/80 tracking-widest">
                <span className="w-2 h-2 bg-amber-600 rounded-full shadow-[0_0_6px_#f59e0b]"></span> HEAVY DUTY ROUTING{' '}
                <span className="w-2 h-2 bg-amber-600 rounded-full shadow-[0_0_6px_#f59e0b]"></span>
              </div>
            </div>
          </div>

          {/* right – status indicator + refresh */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2 bg-black/60 py-1.5 px-3 rounded-md border border-amber-900/70">
              <span
                className={`w-3 h-3 rounded-full ${
                  status === 'OPERATIONAL'
                    ? 'bg-green-500 shadow-[0_0_10px_#84cc16]'
                    : 'bg-red-600 shadow-[0_0_10px_#b91c1c]'
                }`}
              ></span>
              <span className="text-xs font-mono text-amber-300/90 tracking-wider">{status}</span>
            </div>
            <button
              onClick={fetchRoutes}
              className="group flex items-center gap-2 bg-[#1f2937] hover:bg-amber-900/70 border border-amber-700/50 px-4 py-2 rounded-md text-amber-300 text-sm font-bold tracking-wider shadow-[inset_0_-2px_0_#422006] transition-all duration-150 active:scale-95"
            >
              <span className="text-lg group-hover:rotate-45 transition-transform inline-block">⟳</span>
              REFRESH_LOGS
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* LEFT – CONFIGURATION PANEL */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-black/80 border border-amber-900/50 rounded-2xl p-6 border-l-4 border-l-amber-600 shadow-lg">
            <h2 className="text-sm font-black text-amber-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <span className="bg-amber-900/70 text-amber-300 px-2 py-0.5 rounded-sm text-xs border border-amber-700">01</span>
              <span className="tracking-widest">CONFIG TERMINAL</span>
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-[10px] uppercase font-mono text-amber-600/80 mb-1 block ml-1 tracking-widest">
                  TRAFFIC PREFIX
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-800 text-sm">/</span>
                  <input
                    className="w-full bg-black/80 border border-amber-900/70 pl-7 pr-3 py-3 rounded-md focus:ring-2 focus:ring-amber-700 outline-none text-amber-300 placeholder:text-amber-900/50 uppercase text-sm tracking-wider"
                    placeholder="e.g. CLOUD-API"
                    value={formData.prefix}
                    onChange={(e) => setFormData({ ...formData, prefix: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase font-mono text-amber-600/80 mb-1 block ml-1 tracking-widest">
                  DESTINATION TARGET
                </label>
                <input
                  className="w-full bg-black/80 border border-amber-900/70 p-3 rounded-md focus:ring-2 focus:ring-amber-700 outline-none text-amber-300 placeholder:text-amber-900/50 font-mono text-sm"
                  placeholder="https://service-v1.internal"
                  value={formData.targetUrl}
                  onChange={(e) => setFormData({ ...formData, targetUrl: e.target.value })}
                  required
                />
              </div>
              <button
                disabled={loading}
                className="w-full bg-gradient-to-b from-amber-700 to-amber-900 hover:from-amber-600 hover:to-amber-800 disabled:opacity-50 py-4 rounded-md font-black text-sm tracking-[0.2em] uppercase border border-amber-500/30 shadow-[0_8px_0_#422006,0_6px_20px_black] active:shadow-[0_3px_0_#422006] active:translate-y-1 transition-all"
              >
                {loading ? 'DEPLOY⏣⏣⏣' : 'INITIALIZE ROUTE'}
              </button>
            </form>
          </div>

          {/* SYSTEM METRICS – industrial gauge */}
          <div className="bg-black/80 border border-amber-900/50 rounded-2xl p-6 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 2px 2px, #fbbf24 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            ></div>
            <h3 className="text-amber-500 font-black text-xs uppercase tracking-[0.3em] mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-amber-600 rounded-full"></span>SYSTEM METRICS
            </h3>
            <p className="text-stone-400 text-xs leading-relaxed border-l-2 border-amber-700/50 pl-3 italic">
              ⚙️ DYNAMIC ROUTING ACTIVE · PROXY PORT <span className="text-amber-500 font-bold">9500</span> · MONGODB ATLAS
              CACHING · HIGH CONCURRENCY MODE
            </p>
            <div className="flex gap-3 mt-4 text-[10px] text-amber-700 border-t border-amber-900/50 pt-3">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-amber-600 rounded-full"></span> ROUTE TABLE SLOTS: 8
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-amber-600 rounded-full"></span> CORE TEMP: 52°C
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT – LIVE LOAD BALANCER TABLE */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between px-2 border-b border-amber-900/50 pb-2">
            <h2 className="text-sm font-black text-amber-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <span className="bg-amber-900/70 text-amber-300 px-2 py-0.5 rounded-sm text-xs border border-amber-700">02</span>
              LIVE BALANCER TABLE
            </h2>
            <span className="text-[10px] bg-black/80 text-amber-600 font-mono px-3 py-1.5 border border-amber-900/60 rounded-sm">
              ACTIVE SESSIONS: {routes.length}
            </span>
          </div>

          <div className="space-y-3">
            {routes.length === 0 ? (
              <div className="h-72 border-2 border-dashed border-amber-900/60 rounded-2xl flex flex-col items-center justify-center bg-black/40">
                <span className="text-6xl mb-2 opacity-40">⎔</span>
                <p className="text-sm font-mono tracking-[0.3em] text-amber-700 uppercase">No Active Tunnels</p>
                <p className="text-[10px] mt-2 text-stone-600">[ AWAITING CONFIGURATION INPUT ]</p>
              </div>
            ) : (
              routes.map((route) => (
                <div
                  key={route._id}
                  className="group bg-black/80 border border-amber-900/50 rounded-xl p-5 border-l-4 border-l-amber-600 hover:border-l-amber-400 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                    <div className="flex flex-col min-w-[150px]">
                      <span className="text-[9px] text-amber-600/80 font-bold uppercase tracking-widest mb-1">ENTRANCE</span>
                      <code className="text-amber-400 font-mono text-base bg-black/60 px-2 py-1 rounded border border-amber-900/50">
                        /{route.prefix}/*
                      </code>
                    </div>
                    <div className="hidden md:block w-[1px] h-10 bg-amber-900/60"></div>
                    <div className="flex flex-col">
                      <span className="text-[9px] text-amber-600/80 font-bold uppercase tracking-widest mb-1">FORWARDING TO</span>
                      <span className="text-stone-300 font-mono text-sm truncate max-w-[250px] bg-black/40 px-2 py-1 rounded border border-amber-900/30">
                        {route.targetUrl}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-4">
                    <div className="hidden lg:flex items-center gap-1 px-3 py-1 bg-amber-950/60 border border-amber-800 rounded-sm">
                      <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
                      <span className="text-[9px] text-amber-400 font-black tracking-widest">ROUTING</span>
                    </div>
                    <button
                      onClick={() => deleteRoute(route._id)}
                      className="p-2.5 bg-black/60 hover:bg-red-950/80 border border-red-900/50 rounded-md text-red-600 hover:text-red-400 transition-all group-hover:opacity-100 opacity-50"
                      title="TERMINATE ROUTE"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          {/* industrial floor mark */}
          <div className="flex justify-end mt-4 text-[8px] text-amber-800/70 tracking-[0.5em]">⏣⏣⏣ HEAVY MACHINERY v3.0 ⏣⏣⏣</div>
        </div>
      </main>
    </div>
  );
}

export default App;