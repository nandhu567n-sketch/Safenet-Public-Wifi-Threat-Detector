import { Wifi, AlertTriangle, WifiOff, Lock, Unlock } from 'lucide-react';

const cards = [
  { key: 'total', label: 'Total Networks', icon: Wifi, color: 'text-blue-400', valueColor: 'text-white' },
  { key: 'critical', label: 'Critical', icon: AlertTriangle, color: 'text-red-400', valueColor: 'text-red-500' },
  { key: 'high', label: 'High Risk', icon: WifiOff, color: 'text-orange-400', valueColor: 'text-orange-500' },
  { key: 'medium', label: 'Medium Risk', icon: Lock, color: 'text-yellow-400', valueColor: 'text-yellow-500' },
  { key: 'openNetworks', label: 'Open Networks', icon: Unlock, color: 'text-purple-400', valueColor: 'text-purple-500' },
];

export default function StatsCards({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map(({ key, label, icon: Icon, color, valueColor }) => (
        <div key={key} className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">{label}</p>
              <p className={`text-3xl font-bold ${valueColor}`}>{stats[key] ?? 0}</p>
            </div>
            <Icon className={`w-8 h-8 ${color}`} />
          </div>
        </div>
      ))}
    </div>
  );
}
