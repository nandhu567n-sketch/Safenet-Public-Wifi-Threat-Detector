import { motion } from 'framer-motion';

function riskBadgeColor(score) {
  if (score >= 70) return 'bg-red-500/20 text-red-400 border-red-500/50';
  if (score >= 50) return 'bg-orange-500/20 text-orange-400 border-orange-500/50';
  if (score >= 30) return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
  return 'bg-green-500/20 text-green-400 border-green-500/50';
}

function riskTextColor(score) {
  if (score >= 70) return 'text-red-500';
  if (score >= 50) return 'text-orange-500';
  if (score >= 30) return 'text-yellow-500';
  return 'text-green-500';
}

function riskBarColor(score) {
  if (score >= 70) return 'bg-red-500';
  if (score >= 50) return 'bg-orange-500';
  if (score >= 30) return 'bg-yellow-500';
  return 'bg-green-500';
}

export default function NetworkCard({ network, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 hover:border-slate-600 transition-colors"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="text-white font-medium">{network.ssid || 'Hidden Network'}</h3>
            <span className={`px-2 py-0.5 rounded text-xs font-medium border ${riskBadgeColor(network.risk_score)}`}>
              {network.risk_type}
            </span>
            {network.synthetic && (
              <span className="px-2 py-0.5 rounded text-xs border text-slate-400 border-slate-600">
                Synthetic
              </span>
            )}
          </div>
          <p className="text-sm text-slate-400 mb-2">{network.bssid} &middot; {network.vendor}</p>
          <p className="text-xs text-slate-500">{network.explanation}</p>
          {network.attck_technique_id && (
            <p className="text-xs text-slate-600 mt-1">
              MITRE ATT&CK: {network.attck_technique_id} &mdash; {network.attck_technique_name}
            </p>
          )}
        </div>
        <div className="text-right">
          <p className={`text-2xl font-bold ${riskTextColor(network.risk_score)}`}>{network.risk_score}</p>
          <p className="text-xs text-slate-400">Risk Score</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 text-sm mb-3">
        <div>
          <p className="text-slate-500">Signal</p>
          <p className="text-white font-medium">{network.signal} dBm</p>
        </div>
        <div>
          <p className="text-slate-500">Encryption</p>
          <p className="text-white font-medium">{network.encryption}</p>
        </div>
        <div>
          <p className="text-slate-500">Channel</p>
          <p className="text-white font-medium">{network.channel}</p>
        </div>
        <div>
          <p className="text-slate-500">Frequency</p>
          <p className="text-white font-medium">{network.frequency}</p>
        </div>
      </div>

      <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${riskBarColor(network.risk_score)}`}
          style={{ width: `${network.risk_score}%` }}
        />
      </div>
    </motion.div>
  );
}
