import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Search, Activity } from 'lucide-react';
import { fetchRealtime, saveScan } from '../lib/api';
import StatsCards from './StatsCards';
import Charts from './Charts';
import MapView from './MapView';
import NetworkCard from './NetworkCard';

export default function Dashboard() {
  const [networks, setNetworks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastScan, setLastScan] = useState(null);

  const scanNetworks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRealtime();
      if (data.success) {
        setNetworks(data.networks);
        setStats(data.stats);
        setLastScan(new Date(data.timestamp));
        saveScan({ networks: data.networks, stats: data.stats }).catch(() => {});
      } else {
        setError('Scan failed');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    scanNetworks();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">SafeNet</h1>
                <p className="text-xs text-slate-400">Wi-Fi Threat Detector</p>
              </div>
            </div>
            <button
              onClick={scanNetworks}
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <><Activity className="h-4 w-4 animate-spin" /> Scanning...</>
              ) : (
                <><Search className="h-4 w-4" /> Scan Wi-Fi</>
              )}
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="container mx-auto px-4 pt-4">
          <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm">{error}</div>
        </div>
      )}

      <div className="container mx-auto px-4 py-6 space-y-6">
        {stats && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <StatsCards stats={stats} />
          </motion.div>
        )}

        <Charts networks={networks} stats={stats} />

        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-1">Network Locations</h2>
          <p className="text-sm text-slate-400 mb-4">Approximate location of detected networks</p>
          <MapView networks={networks} />
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-white">Detected Networks</h2>
              <p className="text-sm text-slate-400">
                {lastScan ? `Last scan: ${lastScan.toLocaleTimeString()}` : ''}
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {networks.map((network, idx) => (
              <NetworkCard key={network.bssid + idx} network={network} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
