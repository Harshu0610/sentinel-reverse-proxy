import { useEffect, useState } from 'react';
import io from 'socket.io-client';

export default function LiveTerminal() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const socket = io('http://localhost:5000');
    socket.on('log', (data) => setLogs(prev => [data, ...prev].slice(0, 50)));
    return () => socket.disconnect();
  }, []);

  return (
    <div className="bg-slate-900 text-green-400 p-4 rounded-lg font-mono text-xs h-64 overflow-y-auto border border-slate-700">
      <div className="flex gap-2 mb-2 border-b border-slate-700 pb-1">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
        <span className="text-slate-500 ml-2">live_traffic.log</span>
      </div>
      {logs.map((log, i) => (
        <div key={i} className="mb-1">
          <span className="opacity-50">[{new Date().toLocaleTimeString()}]</span> {log.message}
        </div>
      ))}
    </div>
  );
}