export default function StatsGrid({ stats }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((item, idx) => (
                <div key={idx} className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                    <p className="text-slate-400 text-sm font-medium">{item.label}</p>
                    <h3 className="text-2xl font-bold text-white mt-2">{item.value}</h3>
                    <span className={`text-xs ${item.trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {item.change} from last hour
                    </span>
                </div>
            ))}
        </div>
    );
}